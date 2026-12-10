import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// Local-only dev port and API proxy come from .env (gitignored):
// VITE_DEV_HOST, VITE_DEV_PORT, VITE_DEV_API_PROXY.
// With those unset, dev uses Vite's normal localhost port.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const port = Number(env.VITE_DEV_PORT)
  const server = {}

  if (env.VITE_DEV_HOST === 'true') {
    server.host = true
    server.allowedHosts = true
  }
  if (Number.isFinite(port) && port > 0) {
    server.port = port
    server.strictPort = true
  }
  if (env.VITE_DEV_API_PROXY) {
    server.proxy = {
      '/api': {
        target: env.VITE_DEV_API_PROXY,
        changeOrigin: true,
      },
    }
  }

  return {
    plugins: [react(), tailwindcss()],
    ...(Object.keys(server).length ? { server } : {}),

    preview: {
      host: true,
      port: 5014, // or 5014 depending on app
      allowedHosts: [
        'mybooki.jarviscalling.ai'
      ]
    }
  }
})
