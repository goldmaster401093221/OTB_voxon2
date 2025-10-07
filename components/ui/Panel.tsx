export function Panel({ title, right, children }: { title: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="card p-4">
      <div className="flex items-center justify-between pb-3 border-b border-line">
        <h3 className="font-semibold">{title}</h3>
        <div className="text-xs text-text/60">{right}</div>
      </div>
      <div className="mt-3">{children}</div>
    </section>
  )
}


