import {
  PORTFOLIO_AGENT_SYSTEM_PROMPT,
  PORTFOLIO_NAVIGATION_TOOLS,
} from "../src/lib/portfolioAgentPrompt.js";

const DEFAULT_LIVE_MODEL = "models/gemini-2.5-flash-native-audio-preview-12-2025";

type TokenRequest = {
  method?: string;
};

type TokenResponse = {
  status: (code: number) => TokenResponse;
  json: (body: unknown) => void;
};

/**
 * Mints a single-use ephemeral auth token from Gemini's v1beta auth_tokens endpoint
 * so the browser can connect to the Live API without exposing GEMINI_API_KEY.
 */
export async function createGeminiEphemeralToken(
  apiKey: string,
  model = process.env.GEMINI_LIVE_MODEL || DEFAULT_LIVE_MODEL,
): Promise<{ token: string; model: string }> {
  const now = Date.now();
  const expireTime = new Date(now + 30 * 60 * 1000).toISOString();
  const newSessionExpireTime = new Date(now + 60 * 1000).toISOString();

  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/auth_tokens",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        uses: 1,
        expireTime,
        newSessionExpireTime,
        bidiGenerateContentSetup: {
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
            parts: [{ text: PORTFOLIO_AGENT_SYSTEM_PROMPT }],
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          tools: PORTFOLIO_NAVIGATION_TOOLS,
        },
      }),
    },
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini auth_tokens failed (${response.status}): ${errorText}`);
  }

  const data = (await response.json()) as { name?: string };
  if (!data.name) {
    throw new Error("Gemini auth_tokens response did not include a token name.");
  }

  return { token: data.name, model };
}

export default async function handler(req: TokenRequest, res: TokenResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: "GEMINI_API_KEY is not configured on the server." });
    return;
  }

  try {
    const payload = await createGeminiEphemeralToken(apiKey);
    res.status(200).json(payload);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create Gemini token";
    res.status(500).json({ error: message });
  }
}
