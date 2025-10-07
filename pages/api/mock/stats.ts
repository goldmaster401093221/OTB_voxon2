import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // Generate mock streaming statistics
  const mockStats = {
    fps: (25 + Math.random() * 10).toFixed(1),
    latency: Math.floor(50 + Math.random() * 100),
    resolution: '1920x1080',
    bitrate: (2.5 + Math.random() * 1.5).toFixed(1),
    connected: true,
    uptime: Math.floor(Date.now() / 1000) % 3600, // Mock uptime in seconds
    timestamp: Date.now()
  }

  res.status(200).json(mockStats)
}
