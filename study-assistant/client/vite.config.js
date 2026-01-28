import {defineConfig} from "vite"
import react from "@vitejs/plugin-react"


export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true,
        secure: false,
        // This ensures Vite doesn't get confused about the /api prefix
        rewrite: (path) => path.replace(/^\/api/, '/api') 
      },
    },
  },
})