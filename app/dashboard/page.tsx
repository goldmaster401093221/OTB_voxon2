import StatsRow from '@/components/ui/Stats'
import { Panel } from '@/components/ui/Panel'

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-6 grid lg:grid-cols-3 gap-6">
      <Panel title="Live View" right="/api/video/example">
        <video className="w-full aspect-video bg-black rounded-md border border-line" src="/api/video/example" autoPlay muted controls playsInline loop />
      </Panel>
      <aside className="card p-4 space-y-4 lg:row-span-1">
        <h3 className="font-semibold">Controls</h3>
        <div className="grid grid-cols-2 gap-2">
          <button className="btn">Play</button>
          <button className="btn">Pause</button>
          <button className="btn">Snapshot</button>
          <button className="btn">Reset</button>
        </div>
        <div>
          <label className="text-sm">Overlay</label>
          <div className="mt-2 flex gap-2">
            <button className="btn">None</button>
            <button className="btn">Edges</button>
            <button className="btn">Segmentation</button>
          </div>
        </div>
        <StatsRow />
      </aside>
    </main>
  )
}


