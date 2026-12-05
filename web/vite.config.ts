import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Dev server forwards /api and /socket.io to the deployed API (same as the mobile app).
// Use `npm run dev:local` to target a backend running on this machine instead.
const apiTarget = process.env.VITE_DEV_API_PROXY_TARGET || "https://digital-ajo.onrender.com";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api": { target: apiTarget, changeOrigin: true },
      "/socket.io": { target: apiTarget, ws: true, changeOrigin: true },
    },
  },
});
