import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": "http://localhost:4005" } },
  build: { chunkSizeWarningLimit: 900, rollupOptions: { output: { manualChunks: { three: ["three", "@react-three/fiber"] } } } },
});
