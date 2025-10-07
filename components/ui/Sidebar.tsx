import Link from 'next/link'

export default function Sidebar() {
  return (
    <aside className="hidden md:block w-60 shrink-0 h-[calc(100vh-56px)] border-r border-line sticky top-14">
      <nav className="p-4 space-y-1 text-sm">
        <Link className="block px-3 py-2 rounded-md hover:bg-panel border border-transparent hover:border-line" href="/">Home</Link>
        <Link className="block px-3 py-2 rounded-md hover:bg-panel border border-transparent hover:border-line" href="/dashboard">Dashboard</Link>
        <Link className="block px-3 py-2 rounded-md hover:bg-panel border border-transparent hover:border-line" href="/settings">Settings</Link>
      </nav>
      <div className="p-4 text-xs text-text/60">v1.0.0</div>
    </aside>
  )
}



