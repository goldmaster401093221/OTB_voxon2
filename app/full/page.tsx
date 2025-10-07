export default function FullscreenStream() {
  return (
    <main className="w-screen h-[calc(100vh-0px)]">
      <div className="fixed inset-0 bg-black">
        <img
          className="w-full h-full object-contain"
          src="/api/stream/holographic"
          alt="Fullscreen Holographic AI Stream"
          style={{ imageRendering: 'auto' }}
        />
        <a
          href="/"
          className="absolute top-3 left-3 text-xs px-3 py-1 rounded bg-white/10 text-white border border-white/20 hover:bg-white/20"
        >
          ← Back
        </a>
      </div>
    </main>
  )
}


