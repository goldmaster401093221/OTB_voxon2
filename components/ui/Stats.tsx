type StatProps = { label: string; value: string; hint?: string }

export function StatCard({ label, value, hint }: StatProps) {
  return (
    <div className="card p-4">
      <div className="text-xs text-text/60">{label}</div>
      <div className="text-2xl font-semibold mt-1">{value}</div>
      {hint && <div className="text-xs text-text/50 mt-1">{hint}</div>}
    </div>
  )
}

'use client'
import { useEffect, useState } from 'react'

export default function StatsRow() {
  const [stats, setStats] = useState({
    fps: '--',
    latency: '-- ms',
    resolution: '--',
    bitrate: '-- Mbps'
  })

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/mock/stats')
        const data = await response.json()
        setStats({
          fps: data.fps,
          latency: `${data.latency} ms`,
          resolution: data.resolution,
          bitrate: `${data.bitrate} Mbps`
        })
      } catch (error) {
        console.error('Failed to fetch stats:', error)
      }
    }

    fetchStats()
    const interval = setInterval(fetchStats, 2000) // Update every 2 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <StatCard label="FPS" value={stats.fps} hint="Frames per second" />
      <StatCard label="Latency" value={stats.latency} hint="Camera to player" />
      <StatCard label="Resolution" value={stats.resolution} />
      <StatCard label="Bitrate" value={stats.bitrate} />
    </div>
  )
}


