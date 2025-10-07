'use client'
import { useState } from 'react'

export default function Tabs({ tabs }: { tabs: { key: string; label: string; content: React.ReactNode }[] }) {
  const [active, setActive] = useState(tabs[0]?.key)
  const current = tabs.find(t => t.key === active) || tabs[0]
  return (
    <div className="space-y-3">
      <div className="flex gap-2 border-b border-line">
        {tabs.map(t => (
          <button key={t.key} className={`px-3 py-2 text-sm border-b-2 ${active === t.key ? 'border-accent text-accent' : 'border-transparent text-text/70'}`} onClick={() => setActive(t.key)}>
            {t.label}
          </button>
        ))}
      </div>
      <div>{current?.content}</div>
    </div>
  )
}


