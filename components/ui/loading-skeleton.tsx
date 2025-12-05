import { cn } from "@/lib/utils"

interface LoadingSkeletonProps {
  className?: string
  variant?: "card" | "text" | "avatar" | "chart"
}

export function LoadingSkeleton({ className, variant = "text" }: LoadingSkeletonProps) {
  if (variant === "card") {
    return (
      <div className={cn("rounded-lg border bg-card p-5 shimmer", className)}>
        <div className="flex items-start justify-between">
          <div className="space-y-3">
            <div className="h-4 w-24 rounded bg-muted" />
            <div className="h-8 w-16 rounded bg-muted" />
            <div className="h-3 w-32 rounded bg-muted" />
          </div>
          <div className="h-10 w-10 rounded-lg bg-muted" />
        </div>
      </div>
    )
  }

  if (variant === "avatar") {
    return <div className={cn("h-10 w-10 rounded-full bg-muted shimmer", className)} />
  }

  if (variant === "chart") {
    return (
      <div className={cn("rounded-lg border bg-card p-4 shimmer", className)}>
        <div className="mb-4 h-5 w-32 rounded bg-muted" />
        <div className="flex h-48 items-end gap-2">
          {[40, 65, 45, 80, 55, 70, 50].map((height, i) => (
            <div key={i} className="flex-1 rounded-t bg-muted" style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
    )
  }

  return <div className={cn("h-4 rounded bg-muted shimmer", className)} />
}
