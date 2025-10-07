import type { NextApiRequest, NextApiResponse } from 'next'
import https from 'https'

export const config = {
  api: {
    responseLimit: false,
    bodyParser: false,
  },
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Check if we should use simulation mode
  const useSimulation = process.env.USE_SIMULATION === 'true' || !process.env.HL_HOST
  
  if (useSimulation) {
    // Redirect to holographic simulation
    return res.redirect(307, '/api/stream/holographic')
  }

  const host = process.env.HL_HOST || ''
  const port = process.env.HL_PORT || '50223' // Device Portal default MRC streaming port
  const user = process.env.DP_USER || 'user'
  const pass = process.env.DP_PASSWORD || 'pass'

  // Live PV MRC stream path (same as used in Python client)
  const path = `/api/holographic/stream/live.mp4` // alias: /api/holographic/stream/${port}.mp4

  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('Connection', 'keep-alive')
  res.setHeader('Content-Type', 'multipart/x-mixed-replace; boundary=frame')

  // Self-signed certs: allow only if explicitly configured
  const rejectUnauthorized = (process.env.TLS_INSECURE ?? '').toLowerCase() !== 'true'
  const agent = new https.Agent({ rejectUnauthorized })

  const auth = Buffer.from(`${user}:${pass}`).toString('base64')
  const request = https.request({
    host,
    port: 443,
    path,
    method: 'GET',
    headers: {
      Authorization: `Basic ${auth}`,
    },
    agent,
  }, (upstream) => {
    if (upstream.statusCode && upstream.statusCode >= 400) {
      res.status(upstream.statusCode).end()
      upstream.resume()
      return
    }

    // Re-chunk as MJPEG boundary
    upstream.on('data', (chunk: Buffer) => {
      // naive pass-through: expects upstream to be already multipart MJPEG; if MP4, a decoder is required.
      res.write(chunk)
    })

    upstream.on('end', () => {
      res.end()
    })
  })

  request.on('error', (err) => {
    if (!res.headersSent) res.status(502)
    res.end(`Upstream error: ${err.message}`)
  })

  request.end()
}


