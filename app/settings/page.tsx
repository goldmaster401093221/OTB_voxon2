export default function SettingsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      <div className="card p-6 space-y-4">
        <h2 className="text-lg font-semibold">Connection Settings</h2>
        <p className="text-sm text-text/70">Configure Device Portal connection in <code>.env.local</code>.</p>
        <ul className="text-sm list-disc pl-5 space-y-1 text-text/80">
          <li>HL_HOST (e.g., 192.168.1.7)</li>
          <li>DP_USER</li>
          <li>DP_PASSWORD</li>
          <li>DECODED_FORMAT (bgr24|rgb24|bgra|rgba|gray8)</li>
        </ul>
      </div>
    </main>
  )
}


