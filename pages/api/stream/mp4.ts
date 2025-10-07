import type { NextApiRequest, NextApiResponse } from 'next'
import https from 'https'

export const config = {
  api: {
    responseLimit: false,
    bodyParser: false,
  },
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const host = process.env.HL_HOST || ''
  const user = process.env.DP_USER || 'user'
  const pass = process.env.DP_PASSWORD || 'pass'

  // Device Portal MRC stream: MP4 container
  const path = `/api/holographic/stream/live.mp4`

  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('Connection', 'keep-alive')
  res.setHeader('Content-Type', 'video/mp4')

  const rejectUnauthorized = (process.env.TLS_INSECURE ?? '').toLowerCase() !== 'true'
  const agent = new https.Agent({ rejectUnauthorized })

  const auth = Buffer.from(`${user}:${pass}`).toString('base64')
  const request = https.request({
    host,
    port: 443,
    path,
    method: 'GET',
    headers: { Authorization: `Basic ${auth}` },
    agent,
  }, (upstream) => {
    if (upstream.statusCode && upstream.statusCode >= 400) {
      res.status(upstream.statusCode).end()
      upstream.resume()
      return
    }
    upstream.pipe(res)
  })

  request.on('error', (err) => {
    if (!res.headersSent) res.status(502)
    res.end(`Upstream error: ${err.message}`)
  })

  request.end()
}


