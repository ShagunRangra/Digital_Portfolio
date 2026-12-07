import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import contact from './api/contact.js'

// Runs api/contact.js during `npm run dev`. On Vercel it runs as a serverless function.
const localApi = {
  name: 'local-api',
  configureServer(server) {
    server.middlewares.use('/api/contact', (req, res) => {
      let raw = ''
      req.on('data', (chunk) => (raw += chunk))
      req.on('end', () => {
        req.body = raw
        res.status = (code) => ((res.statusCode = code), res)
        res.json = (obj) => {
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(obj))
        }
        contact(req, res)
      })
    })
  },
}

export default defineConfig(({ mode }) => {
  // Server-only variables: these are not exposed to browser code.
  const env = loadEnv(mode, process.cwd(), ['RESEND_', 'CONTACT_', 'SITE_', 'VERCEL_'])
  Object.assign(process.env, env)

  // Social previews need absolute URLs. Vercel provides the production domain at
  // build time; set SITE_URL to override it (for example a custom domain).
  const siteUrl =
    env.SITE_URL ||
    (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : '')

  return {
    plugins: [
      react(),
      localApi,
      {
        name: 'site-url',
        transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl.replace(/\/$/, '')),
      },
    ],
  }
})
