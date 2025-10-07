import Link from 'next/link'
import Skeleton from '@/components/ui/Skeleton'
import Toast from '@/components/ui/Toast'
import { Panel } from '@/components/ui/Panel'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
            <h1 className="font-semibold">Voxon2</h1>
            <span className="text-xs text-text/60">AI Holography Streaming</span>
          </div>
          <nav className="flex items-center gap-2">
            <Link className="btn" href="/settings">Settings</Link>
            <a className="btn-primary btn" href="/dashboard">Open Dashboard</a>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-6 grid xl:grid-cols-3 gap-6 flex-1">
        <div className="xl:col-span-3">
          <Panel title="Holographic AI Stream" right={<a className="underline text-xs" href="/full">Open Fullscreen</a>}>
            <div className="w-full aspect-video bg-black rounded-md border border-line overflow-hidden">
              <img 
                className="w-full h-full object-cover" 
                src="/api/stream/holographic" 
                alt="Live Holographic AI Stream"
                style={{ imageRendering: 'auto' }}
              />
            </div>
          </Panel>
        </div>
        <div className="xl:col-span-2 grid lg:grid-cols-2 gap-6">
          <Panel title="AI Controls">
            <div className="flex flex-wrap gap-2">
              <button className="btn">Object Detection</button>
              <button className="btn">Scene Analysis</button>
              <button className="btn">Hologram Overlay</button>
              <button className="btn">AI Processing</button>
              <button className="btn">Real-time ML</button>
            </div>
          </Panel>
          <Panel title="AI Processing" right={<span>Live</span>}>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Objects Detected:</span>
                <span className="text-accent">{3 + Math.floor(Math.random() * 2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Processing Time:</span>
                <span className="text-accent">{(15 + Math.random() * 10).toFixed(1)}ms</span>
              </div>
              <div className="flex justify-between">
                <span>Confidence:</span>
                <span className="text-accent">{(85 + Math.random() * 10).toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span>Scene Type:</span>
                <span className="text-accent">Industrial</span>
              </div>
            </div>
          </Panel>
          <Panel title="AI Logs" right={<span>Latest</span>}>
            <div className="text-xs h-32 overflow-auto space-y-1">
              <div className="text-green-400">[{new Date().toLocaleTimeString()}] AI model loaded</div>
              <div className="text-blue-400">[{new Date(Date.now() - 3000).toLocaleTimeString()}] Object detection active</div>
              <div className="text-purple-400">[{new Date(Date.now() - 8000).toLocaleTimeString()}] Hologram overlay enabled</div>
              <div className="text-yellow-400">[{new Date(Date.now() - 12000).toLocaleTimeString()}] Scene analysis running</div>
              <div className="text-text/70">[{new Date(Date.now() - 18000).toLocaleTimeString()}] AI processing ready</div>
            </div>
          </Panel>
          <Panel title="Holographic System" right={<span>Simulation</span>}>
            <ul className="text-sm space-y-1">
              <li>Mode: <span className="text-text/70">AI Simulation</span></li>
              <li>Stream: <span className="text-text/70">Holographic</span></li>
              <li>AI Engine: <span className="text-text/70">Active</span></li>
              <li>FPS: <span className="text-text/70">30</span></li>
            </ul>
          </Panel>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-6 pb-6 w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="relative">
            <Skeleton className="h-24" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
            </div>
          </div>
          <div className="relative">
            <Skeleton className="h-24" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" style={{ animationDelay: '0.2s' }} />
            </div>
          </div>
          <div className="relative">
            <Skeleton className="h-24" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
          <div className="relative">
            <Skeleton className="h-24" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" style={{ animationDelay: '0.6s' }} />
            </div>
          </div>
        </div>
      </div>
      <Toast message="Welcome to Voxon2" />
    </main>
  )
}


