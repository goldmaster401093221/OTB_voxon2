import type { NextApiRequest, NextApiResponse } from 'next'
import fs from 'fs'
import path from 'path'

export const config = {
  api: {
    responseLimit: false,
    bodyParser: false,
  },
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // Path to your video file (place example.mp4 in the public folder)
  const videoPath = path.join(process.cwd(), 'public', 'example.mp4')
  
  // Check if file exists
  if (!fs.existsSync(videoPath)) {
    res.status(404).json({ error: 'Video file not found. Please place example.mp4 in the public folder.' })
    return
  }

  const stat = fs.statSync(videoPath)
  const fileSize = stat.size
  const range = req.headers.range

  if (range) {
    // Handle range requests for video seeking
    const parts = range.replace(/bytes=/, "").split("-")
    const start = parseInt(parts[0], 10)
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1
    const chunksize = (end - start) + 1
    const file = fs.createReadStream(videoPath, { start, end })
    
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunksize,
      'Content-Type': 'video/mp4',
    })
    
    file.pipe(res)
  } else {
    // Send entire file
    res.writeHead(200, {
      'Content-Length': fileSize,
      'Content-Type': 'video/mp4',
      'Accept-Ranges': 'bytes',
    })
    
    fs.createReadStream(videoPath).pipe(res)
  }
}
