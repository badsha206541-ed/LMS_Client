import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api": import.meta.env.VITE_API_URL,
    },
    port: Number(import.meta.env.VITE_APP_PORT) || 3000,
  },
});
