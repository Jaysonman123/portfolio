import { Readable } from 'node:stream'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

/** Runs api/chat.js during `npm run dev`. On the live site, Vercel runs it. */
const localChatApi = {
  name: 'local-chat-api',
  configureServer(server) {
    const { OPENROUTER_API_KEY, CHAT_MODEL } = loadEnv(server.config.mode, server.config.root, '')
    Object.assign(process.env, OPENROUTER_API_KEY && { OPENROUTER_API_KEY }, CHAT_MODEL && { CHAT_MODEL })

    server.middlewares.use('/api/chat', async (req, res) => {
      if (req.method !== 'POST') return res.writeHead(405).end()
      try {
        const chunks = []
        for await (const chunk of req) chunks.push(chunk)
        const { POST } = await server.ssrLoadModule('/api/chat.js')
        const response = await POST(new Request('http://localhost/api/chat', { method: 'POST', body: Buffer.concat(chunks) }))
        res.writeHead(response.status, Object.fromEntries(response.headers))
        Readable.fromWeb(response.body).on('error', () => res.destroy()).pipe(res)
      } catch (error) {
        console.error(error)
        res.writeHead(500).end()
      }
    })
  },
}

export default defineConfig({
  plugins: [react(), localChatApi],
})
