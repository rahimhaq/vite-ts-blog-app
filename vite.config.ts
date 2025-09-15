// vite.config.ts
import path from "path" // <-- Tambahkan import ini di atas
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react()],
  resolve: { // <-- Tambahkan blok ini
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})