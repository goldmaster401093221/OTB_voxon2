export default function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-md ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-panel/20 via-panel/60 to-panel/20 animate-pulse" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/20 to-transparent animate-shimmer" />
      <div className="relative h-full w-full bg-panel/40" />
    </div>
  )
}


