import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,  // frontend runs here
    proxy: {
      "/api": "http://localhost:5004", // backend API
    },
  },
});
