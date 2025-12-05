"use client"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"
import { useEffect, useState } from "react"

interface KpiCardProps {
  title: string
  value: string | number
  change?: string
  changeType?: "positive" | "negative" | "neutral"
  icon: LucideIcon
  iconBgColor?: string
}

export function KpiCard({
  title,
  value,
  change,
  changeType = "neutral",
  icon: Icon,
  iconBgColor = "bg-accent/10",
}: KpiCardProps) {
  const [displayValue, setDisplayValue] = useState<string | number>("")
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    // Animate numeric values
    const numericMatch = String(value).match(/^[$]?([\d,]+\.?\d*)(.*)$/)
    if (numericMatch) {
      const prefix = String(value).startsWith("$") ? "$" : ""
      const targetNum = Number.parseFloat(numericMatch[1].replace(/,/g, ""))
      const suffix = numericMatch[2] || ""
      const duration = 600
      const steps = 20
      const stepDuration = duration / steps
      let currentStep = 0

      const interval = setInterval(() => {
        currentStep++
        const progress = currentStep / steps
        const easeOut = 1 - Math.pow(1 - progress, 3)
        const currentValue = targetNum * easeOut

        if (targetNum >= 100) {
          setDisplayValue(`${prefix}${Math.round(currentValue).toLocaleString()}${suffix}`)
        } else if (targetNum >= 1) {
          setDisplayValue(`${prefix}${currentValue.toFixed(1)}${suffix}`)
        } else {
          setDisplayValue(`${prefix}${currentValue.toFixed(2)}${suffix}`)
        }

        if (currentStep >= steps) {
          clearInterval(interval)
          setDisplayValue(value)
        }
      }, stepDuration)

      return () => clearInterval(interval)
    } else {
      setDisplayValue(value)
    }
  }, [value])

  return (
    <Card
      className={cn(
        "border-0 shadow-sm card-hover cursor-default transition-all duration-300",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2",
      )}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold text-foreground tabular-nums">{displayValue}</p>
            {change && (
              <p
                className={cn(
                  "text-xs font-medium transition-colors",
                  changeType === "positive" && "text-accent",
                  changeType === "negative" && "text-destructive",
                  changeType === "neutral" && "text-muted-foreground",
                )}
              >
                {change}
              </p>
            )}
          </div>
          <div className={cn("rounded-lg p-2.5 transition-transform hover:scale-110", iconBgColor)}>
            <Icon className="h-5 w-5 text-accent" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
