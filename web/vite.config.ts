import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    // 5173 is Tedmarks's port, so hrCollector uses 5100 (its server is on 4100).
    // strictPort makes Vite stop with an error instead of quietly moving to another port.
    port: 5100,
    strictPort: true,
    // Bind to 0.0.0.0 (not just localhost) so another device on the same
    // network can load the dev server.
    host: true
  }
});
