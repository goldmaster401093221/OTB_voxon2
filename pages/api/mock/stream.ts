import type { NextApiRequest, NextApiResponse } from 'next'

export const config = {
  api: {
    responseLimit: false,
    bodyParser: false,
  },
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Mock MJPEG stream with example frames
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('Connection', 'keep-alive')
  res.setHeader('Content-Type', 'multipart/x-mixed-replace; boundary=frame')

  const boundary = '--frame\r\n'
  
  // Generate a simple colored rectangle as mock video frame
  const generateMockFrame = (color: string) => {
    const canvas = `
      <svg width="640" height="480" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="${color}"/>
        <text x="50%" y="40%" text-anchor="middle" fill="white" font-size="24" font-family="Arial">
          Mock HoloLens Stream
        </text>
        <text x="50%" y="60%" text-anchor="middle" fill="white" font-size="16" font-family="Arial">
          ${new Date().toLocaleTimeString()}
        </text>
        <circle cx="320" cy="300" r="50" fill="rgba(255,255,255,0.3)" stroke="white" stroke-width="2"/>
      </svg>
    `
    return Buffer.from(canvas)
  }

  const colors = ['#1e40af', '#dc2626', '#059669', '#7c2d12', '#4338ca']
  let frameIndex = 0

  const sendFrame = () => {
    const color = colors[frameIndex % colors.length]
    const mockFrame = generateMockFrame(color)
    
    const frame = Buffer.concat([
      Buffer.from(boundary),
      Buffer.from('Content-Type: image/svg+xml\r\n'),
      Buffer.from(`Content-Length: ${mockFrame.length}\r\n\r\n`),
      mockFrame,
      Buffer.from('\r\n')
    ])
    
    res.write(frame)
    frameIndex++
  }

  // Send frames at 10 FPS
  const interval = setInterval(sendFrame, 100)
  
  // Clean up on client disconnect
  req.on('close', () => {
    clearInterval(interval)
  })

  req.on('error', () => {
    clearInterval(interval)
  })
}
