export default function Header() {
  return (
    <header className="h-14 border-b border-line backdrop-blur sticky top-0 z-40">
      <div className="h-full mx-auto max-w-7xl px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
          <span className="font-semibold">Voxon2</span>
          <span className="text-xs text-text/60">AI Holography Live</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="px-2 py-1 rounded-md border border-line bg-panel/60">Status: <span className="text-accent">Online</span></span>
        </div>
      </div>
    </header>
  )
}


