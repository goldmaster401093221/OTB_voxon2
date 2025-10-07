'use client'
import { useEffect, useState } from 'react'

export default function Toast({ message, duration = 2500 }: { message: string; duration?: number }) {
  const [open, setOpen] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setOpen(false), duration)
    return () => clearTimeout(t)
  }, [duration])
  if (!open) return null
  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="px-4 py-2 rounded-md bg-panel border border-line shadow-xl">
        <span className="text-sm">{message}</span>
      </div>
    </div>
  )
}


