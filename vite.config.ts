import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import path from "path";
import { createGeminiEphemeralToken } from "./api/gemini-token";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [
      react(),
      tailwindcss(),
      tsconfigPaths(),
      {
        name: "gemini-token-dev-middleware",
        configureServer(server) {
          server.middlewares.use("/api/gemini-token", async (req, res, next) => {
            if (req.method !== "POST") {
              next();
              return;
            }

            const apiKey = env.GEMINI_API_KEY || process.env.GEMINI_API_KEY;
            res.setHeader("Content-Type", "application/json");

            if (!apiKey) {
              res.statusCode = 500;
              res.end(
                JSON.stringify({
                  error: "GEMINI_API_KEY is missing. Add it to .env.local to use the Gemini voice agent.",
                }),
              );
              return;
            }

            try {
              const payload = await createGeminiEphemeralToken(
                apiKey,
                env.GEMINI_LIVE_MODEL || process.env.GEMINI_LIVE_MODEL,
              );
              res.statusCode = 200;
              res.end(JSON.stringify(payload));
            } catch (error) {
              res.statusCode = 500;
              res.end(
                JSON.stringify({
                  error: error instanceof Error ? error.message : "Failed to create Gemini token",
                }),
              );
            }
          });
        },
      },
    ],
    server: {
      port: 5176,
      strictPort: true,
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
