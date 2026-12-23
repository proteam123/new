import { useCallback, useEffect, useRef, useState } from "react";
import {
  buildPortfolioAgentSystemPrompt,
  PORTFOLIO_NAVIGATION_TOOLS,
} from "@/lib/portfolioAgentPrompt";
import {
  getPortfolioSection,
  isPortfolioDataSection,
  searchPortfolioContent,
} from "@/lib/portfolioKnowledgeBase";
import {
  detectPortfolioSectionFromText,
  focusPortfolioSection,
  isPortfolioSection,
  isStopIntentText,
  type PortfolioSection,
} from "@/lib/portfolioNavigation";

export type VoiceAgentState = "idle" | "connecting" | "listening" | "speaking" | "error";

type GeminiLiveServerMessage = {
  setupComplete?: Record<string, unknown>;
  toolCall?: {
    functionCalls?: Array<{
      id?: string;
      name?: string;
      args?: Record<string, unknown>;
    }>;
  };
  serverContent?: {
    interrupted?: boolean;
    turnComplete?: boolean;
    inputTranscription?: {
      text?: string;
    };
    outputTranscription?: {
      text?: string;
    };
    modelTurn?: {
      parts?: Array<{
        inlineData?: {
          mimeType?: string;
          data?: string;
        };
      }>;
    };
  };
};

const INPUT_SAMPLE_RATE = 16000;
const OUTPUT_SAMPLE_RATE = 24000;
const DEFAULT_LIVE_MODEL = "models/gemini-3.8-live";
const SILENCE_TIMEOUT_MS = 6000;
const SPEECH_RMS_THRESHOLD = 0.03;

function int16ToBase64(pcm16: Int16Array): string {
  const bytes = new Uint8Array(pcm16.buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToFloat32(base64: string): Float32Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const pcm16 = new Int16Array(bytes.buffer);
  const float32 = new Float32Array(pcm16.length);
  for (let i = 0; i < pcm16.length; i += 1) {
    float32[i] = pcm16[i] / (pcm16[i] < 0 ? 0x8000 : 0x7fff);
  }
  return float32;
}

function computeRms(samples: Float32Array): number {
  let sum = 0;
  for (let i = 0; i < samples.length; i += 1) {
    sum += samples[i] * samples[i];
  }
  return Math.min(1, Math.sqrt(sum / Math.max(1, samples.length)) * 3.5);
}

async function resolveLiveEndpoint(): Promise<{ url: string; model: string }> {
  const tokenResponse = await fetch("/api/gemini-token", { method: "POST" });
  if (tokenResponse.ok) {
    const data = (await tokenResponse.json()) as { token: string; model?: string };
    return {
      url: `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=${encodeURIComponent(data.token)}`,
      model: data.model || DEFAULT_LIVE_MODEL,
    };
  }

  const errorPayload = await tokenResponse.json().catch(() => ({}));
  const message =
    typeof errorPayload?.error === "string"
      ? errorPayload.error
      : `Voice token request failed (HTTP ${tokenResponse.status}). Check the Vercel function logs.`;
  throw new Error(message);
}

export function useGeminiVoiceAgent() {
  const [agentState, setAgentState] = useState<VoiceAgentState>("idle");
  const [audioLevel, setAudioLevel] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const nextPlaybackTimeRef = useRef(0);
  const stateRef = useRef<VoiceAgentState>("idle");
  const lastSpeechTimeRef = useRef<number>(Date.now());
  const silenceTimerRef = useRef<number | null>(null);
  const pendingQuestionRef = useRef<string | null>(null);
  const inputTranscriptBufferRef = useRef<string>("");
  const lastNavigatedSectionRef = useRef<{ section: PortfolioSection; at: number } | null>(null);
  const pendingAutoStopRef = useRef(false);
  const autoStopFallbackTimerRef = useRef<number | null>(null);

  const navigateOnce = useCallback((section: PortfolioSection) => {
    const now = Date.now();
    const recent = lastNavigatedSectionRef.current;
    if (recent && recent.section === section && now - recent.at < 2500) {
      return true;
    }
    lastNavigatedSectionRef.current = { section, at: now };
    return focusPortfolioSection(section);
  }, []);

  const updateState = useCallback((next: VoiceAgentState) => {
    stateRef.current = next;
    if (next === "listening") {
      lastSpeechTimeRef.current = Date.now();
    }
    setAgentState(next);
  }, []);

  const clearPlaybackQueue = useCallback(() => {
    for (const source of activeSourcesRef.current) {
      try {
        source.stop();
      } catch {
        // Source may already be stopped
      }
    }
    activeSourcesRef.current.clear();
    if (outputAudioContextRef.current) {
      nextPlaybackTimeRef.current = outputAudioContextRef.current.currentTime;
    } else {
      nextPlaybackTimeRef.current = 0;
    }
  }, []);

  const cleanup = useCallback(() => {
    clearPlaybackQueue();

    if (silenceTimerRef.current !== null) {
      window.clearInterval(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }

    if (autoStopFallbackTimerRef.current !== null) {
      window.clearTimeout(autoStopFallbackTimerRef.current);
      autoStopFallbackTimerRef.current = null;
    }

    pendingAutoStopRef.current = false;

    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }

    if (mediaStreamRef.current) {
      for (const track of mediaStreamRef.current.getTracks()) {
        track.stop();
      }
      mediaStreamRef.current = null;
    }

    if (inputAudioContextRef.current) {
      void inputAudioContextRef.current.close();
      inputAudioContextRef.current = null;
    }

    if (outputAudioContextRef.current) {
      void outputAudioContextRef.current.close();
      outputAudioContextRef.current = null;
    }

    if (wsRef.current) {
      const socket = wsRef.current;
      wsRef.current = null;
      if (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING) {
        socket.close();
      }
    }

    setAudioLevel(0);
  }, [clearPlaybackQueue]);

  const stopSession = useCallback(() => {
    pendingQuestionRef.current = null;
    cleanup();
    setErrorMessage(null);
    updateState("idle");
  }, [cleanup, updateState]);

  const sendTextQuestion = useCallback((socket: WebSocket, question: string) => {
    if (socket.readyState !== WebSocket.OPEN) return;
    lastSpeechTimeRef.current = Date.now();
    socket.send(JSON.stringify({ realtimeInput: { text: question } }));
  }, []);

  const scheduleAudioChunk = useCallback(
    (base64Pcm: string) => {
      const outputCtx = outputAudioContextRef.current;
      if (!outputCtx) return;

      if (outputCtx.state === "suspended") {
        void outputCtx.resume();
      }

      const float32 = base64ToFloat32(base64Pcm);
      setAudioLevel(computeRms(float32));
      updateState("speaking");

      const audioBuffer = outputCtx.createBuffer(1, float32.length, OUTPUT_SAMPLE_RATE);
      audioBuffer.copyToChannel(float32, 0);

      const source = outputCtx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(outputCtx.destination);

      const startAt = Math.max(outputCtx.currentTime, nextPlaybackTimeRef.current);
      nextPlaybackTimeRef.current = startAt + audioBuffer.duration;

      activeSourcesRef.current.add(source);
      source.onended = () => {
        activeSourcesRef.current.delete(source);
        if (activeSourcesRef.current.size === 0 && stateRef.current === "speaking") {
          setAudioLevel(0);
          if (pendingAutoStopRef.current) {
            setStatusNotice("Voice session ended.");
            stopSession();
            return;
          }
          updateState("listening");
        }
      };

      source.start(startAt);
    },
    [stopSession, updateState],
  );

  const startMicrophone = useCallback(
    async (socket: WebSocket) => {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          sampleRate: INPUT_SAMPLE_RATE,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      mediaStreamRef.current = stream;

      const inputCtx = new AudioContext({ sampleRate: INPUT_SAMPLE_RATE });
      inputAudioContextRef.current = inputCtx;

      const source = inputCtx.createMediaStreamSource(stream);
      const processor = inputCtx.createScriptProcessor(2048, 1, 1);
      processorRef.current = processor;

      const silentGain = inputCtx.createGain();
      silentGain.gain.value = 0;

      processor.onaudioprocess = (event) => {
        if (socket.readyState !== WebSocket.OPEN) return;

        const inputData = event.inputBuffer.getChannelData(0);
        if (stateRef.current === "listening") {
          const rms = computeRms(inputData);
          setAudioLevel(rms);
          if (rms >= SPEECH_RMS_THRESHOLD) {
            lastSpeechTimeRef.current = Date.now();
          }
        }

        const pcm16 = new Int16Array(inputData.length);
        for (let i = 0; i < inputData.length; i += 1) {
          const clamped = Math.max(-1, Math.min(1, inputData[i]));
          pcm16[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
        }

        socket.send(
          JSON.stringify({
            realtimeInput: {
              audio: {
                mimeType: `audio/pcm;rate=${INPUT_SAMPLE_RATE}`,
                data: int16ToBase64(pcm16),
              },
            },
          }),
        );
      };

      source.connect(processor);
      processor.connect(silentGain);
      silentGain.connect(inputCtx.destination);
    },
    [],
  );

  const startSession = useCallback(async () => {
    if (stateRef.current !== "idle" && stateRef.current !== "error") return;

    if (!navigator.mediaDevices?.getUserMedia) {
      setErrorMessage("Your browser does not support microphone access.");
      updateState("error");
      return;
    }

    setErrorMessage(null);
    setStatusNotice(null);
    updateState("connecting");

    try {
      const { url, model } = await resolveLiveEndpoint();
      const outputCtx = new AudioContext({ sampleRate: OUTPUT_SAMPLE_RATE });
      outputAudioContextRef.current = outputCtx;
      nextPlaybackTimeRef.current = outputCtx.currentTime;

      const socket = new WebSocket(url);
      wsRef.current = socket;

      silenceTimerRef.current = window.setInterval(() => {
        if (
          stateRef.current === "listening" &&
          Date.now() - lastSpeechTimeRef.current >= SILENCE_TIMEOUT_MS
        ) {
          setStatusNotice("Voice session stopped after 6 seconds of silence.");
          stopSession();
        }
      }, 250);

      socket.onopen = () => {
        const liveSystemPrompt = buildPortfolioAgentSystemPrompt();
        socket.send(
          JSON.stringify({
            setup: {
              model,
              generationConfig: {
                responseModalities: ["AUDIO"],
                temperature: 0,
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: {
                      voiceName: "Puck",
                    },
                  },
                },
              },
              systemInstruction: {
                parts: [{ text: liveSystemPrompt }],
              },
              inputAudioTranscription: {},
              outputAudioTranscription: {},
              tools: PORTFOLIO_NAVIGATION_TOOLS,
            },
          }),
        );
      };

      socket.onmessage = async (event) => {
        const rawText = event.data instanceof Blob ? await event.data.text() : String(event.data);
        const payload = JSON.parse(rawText) as GeminiLiveServerMessage;

        if (payload.setupComplete) {
          try {
            await startMicrophone(socket);
            updateState("listening");
            if (pendingQuestionRef.current) {
              const queued = pendingQuestionRef.current;
              pendingQuestionRef.current = null;
              sendTextQuestion(socket, queued);
            }
          } catch (micError) {
            const msg =
              micError instanceof Error ? micError.message : "Microphone permission denied.";
            setErrorMessage(msg);
            cleanup();
            updateState("error");
          }
          return;
        }

        if (payload.toolCall?.functionCalls?.length) {
          lastSpeechTimeRef.current = Date.now();
          const functionResponses = payload.toolCall.functionCalls.map((call) => {
            if (call.name === "search_portfolio_content") {
              const query = typeof call.args?.query === "string" ? call.args.query : "";
              const result = query.trim()
                ? searchPortfolioContent(query)
                : {
                    matched: false,
                    query,
                    results: [],
                    note: "Empty search query provided.",
                  };
              return {
                id: call.id,
                name: call.name,
                response: result,
              };
            }

            if (call.name === "get_portfolio_section") {
              const section = call.args?.section;
              const result = isPortfolioDataSection(section)
                ? getPortfolioSection(section)
                : {
                    found: false,
                    section,
                    content: "",
                    note: "Unknown portfolio section requested.",
                  };
              return {
                id: call.id,
                name: call.name,
                response: result,
              };
            }

            if (call.name === "navigate_to_section") {
              const section = call.args?.section;
              const highlighted = isPortfolioSection(section)
                ? navigateOnce(section)
                : false;
              return {
                id: call.id,
                name: call.name,
                response: {
                  result: highlighted ? "scrolled_and_highlighted" : "section_not_found",
                  section,
                },
              };
            }

            if (call.name === "end_voice_session") {
              pendingAutoStopRef.current = true;
              if (autoStopFallbackTimerRef.current === null) {
                autoStopFallbackTimerRef.current = window.setTimeout(() => {
                  if (pendingAutoStopRef.current && stateRef.current !== "speaking") {
                    setStatusNotice("Voice session ended.");
                    stopSession();
                  }
                }, 1500);
              }
              return {
                id: call.id,
                name: call.name,
                response: { result: "session_ending" },
              };
            }

            return {
              id: call.id,
              name: call.name,
              response: { result: "unsupported_tool" },
            };
          });

          if (socket.readyState === WebSocket.OPEN) {
            socket.send(
              JSON.stringify({
                toolResponse: { functionResponses },
              }),
            );
          }
        }

        const inputChunk = payload.serverContent?.inputTranscription?.text;
        if (inputChunk) {
          lastSpeechTimeRef.current = Date.now();
          inputTranscriptBufferRef.current = `${inputTranscriptBufferRef.current} ${inputChunk}`.trim();
          if (isStopIntentText(inputTranscriptBufferRef.current)) {
            pendingAutoStopRef.current = true;
            if (autoStopFallbackTimerRef.current === null) {
              autoStopFallbackTimerRef.current = window.setTimeout(() => {
                if (pendingAutoStopRef.current && stateRef.current !== "speaking") {
                  setStatusNotice("Voice session ended.");
                  stopSession();
                }
              }, 1800);
            }
          } else {
            const detected = detectPortfolioSectionFromText(inputTranscriptBufferRef.current);
            if (detected) {
              navigateOnce(detected);
            }
          }
        }

        if (payload.serverContent?.turnComplete) {
          inputTranscriptBufferRef.current = "";
        }

        if (payload.serverContent?.interrupted) {
          clearPlaybackQueue();
          if (stateRef.current === "speaking") {
            updateState("listening");
          }
        }

        const parts = payload.serverContent?.modelTurn?.parts;
        if (parts) {
          for (const part of parts) {
            if (part.inlineData?.mimeType?.startsWith("audio/pcm") && part.inlineData.data) {
              scheduleAudioChunk(part.inlineData.data);
            }
          }
        }
      };

      socket.onerror = () => {
        setErrorMessage("Could not connect to Gemini Live voice service.");
        cleanup();
        updateState("error");
      };

      socket.onclose = (event) => {
        if (stateRef.current !== "idle" && stateRef.current !== "error") {
          const reason = event.reason ? ` (${event.reason})` : "";
          if (event.code !== 1000 && event.code !== 1005) {
            setErrorMessage(`Voice session closed unexpectedly [${event.code}]${reason}`);
            cleanup();
            updateState("error");
            return;
          }
          cleanup();
          updateState("idle");
        }
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to start voice session.";
      setErrorMessage(message);
      cleanup();
      updateState("error");
    }
  }, [cleanup, clearPlaybackQueue, scheduleAudioChunk, sendTextQuestion, startMicrophone, updateState]);

  const askQuestion = useCallback(
    (question: string) => {
      const detected = detectPortfolioSectionFromText(question);
      if (detected) {
        navigateOnce(detected);
      }

      if (stateRef.current === "idle" || stateRef.current === "error") {
        pendingQuestionRef.current = question;
        void startSession();
        return;
      }

      const socket = wsRef.current;
      if (socket && socket.readyState === WebSocket.OPEN) {
        clearPlaybackQueue();
        updateState("listening");
        sendTextQuestion(socket, question);
      } else {
        pendingQuestionRef.current = question;
      }
    },
    [clearPlaybackQueue, navigateOnce, sendTextQuestion, startSession, updateState],
  );

  const toggleSession = useCallback(() => {
    if (stateRef.current === "idle" || stateRef.current === "error") {
      void startSession();
    } else {
      stopSession();
    }
  }, [startSession, stopSession]);

  useEffect(() => cleanup, [cleanup]);

  return {
    agentState,
    audioLevel,
    errorMessage,
    statusNotice,
    startSession,
    stopSession,
    toggleSession,
    askQuestion,
  };
}
