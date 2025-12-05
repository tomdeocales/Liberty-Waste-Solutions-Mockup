"use client"

import { CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface SuccessAnimationProps {
  message?: string
  className?: string
}

export function SuccessAnimation({ message = "Success!", className }: SuccessAnimationProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-3 py-8", className)}>
      <div className="success-check">
        <CheckCircle2 className="h-16 w-16 text-accent" />
      </div>
      <p className="text-lg font-semibold text-foreground count-up">{message}</p>
    </div>
  )
}
