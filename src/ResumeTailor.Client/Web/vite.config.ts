import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import fs from "node:fs";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const isAzure = mode === "azure";

  return {
    plugins: [react(), tailwindcss()],
    server: {
      host: "0.0.0.0",
      port: 5173,
      https:
        command === "serve"
          ? {
              key: fs.readFileSync(
                path.resolve(__dirname, "certs/dev-key.pem"),
              ),
              cert: fs.readFileSync(
                path.resolve(__dirname, "certs/dev-cert.pem"),
              ),
            }
          : undefined,
      proxy: {
        "/api": {
          target: env.API_PROXY_TARGET || "https://localhost:7139",
          changeOrigin: true,
          secure: isAzure,
        },
      },
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
        "@shared": path.resolve(__dirname, "../Shared"),
      },
    },
  };
});
