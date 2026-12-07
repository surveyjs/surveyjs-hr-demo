import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // survey-react-ui is a file: link and keeps React 17 in its own node_modules.
    // Creator's prebundle would otherwise use that copy and crash under React 19.
    dedupe: ["react", "react-dom"]
  },
  envPrefix: ["VITE_", "SURVEYJS_"],
  server: {
    host: true,
    port: Number(process.env.PORT) || 5173,
    strictPort: true,
    allowedHosts: ["hr.demos.surveyjs.io"]
  }
});
