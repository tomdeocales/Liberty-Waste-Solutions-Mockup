"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Check, Route, Clock, Fuel, Sparkles, ArrowRight } from "lucide-react"
import type { OptimizationResult } from "@/lib/mock-data"

interface OptimizationModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  isOptimizing: boolean
  result: OptimizationResult | null
  onApply: () => void
  onCancel: () => void
}

export function OptimizationModal({
  open,
  onOpenChange,
  isOptimizing,
  result,
  onApply,
  onCancel,
}: OptimizationModalProps) {
  const [progress, setProgress] = useState(0)
  const [stage, setStage] = useState("")

  useEffect(() => {
    if (isOptimizing) {
      setProgress(0)
      const stages = [
        "Analyzing traffic patterns...",
        "Evaluating load constraints...",
        "Calculating optimal sequence...",
        "Verifying time windows...",
        "Finalizing route...",
      ]
      let currentStage = 0

      const interval = setInterval(() => {
        setProgress((prev) => {
          const next = prev + 5
          if (next >= (currentStage + 1) * 20 && currentStage < stages.length - 1) {
            currentStage++
            setStage(stages[currentStage])
          }
          return Math.min(next, 100)
        })
      }, 100)

      setStage(stages[0])

      return () => clearInterval(interval)
    }
  }, [isOptimizing])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            {isOptimizing ? "Optimizing Route" : "Optimization Results"}
          </DialogTitle>
          <DialogDescription>
            {isOptimizing
              ? "AI is analyzing your route for improvements"
              : result?.improved
                ? "We found a more efficient route for you"
                : "Your current route is already optimal"}
          </DialogDescription>
        </DialogHeader>

        {isOptimizing ? (
          <div className="space-y-4 py-4">
            <Progress value={progress} className="h-2" />
            <p className="text-center text-sm text-muted-foreground animate-pulse">{stage}</p>
          </div>
        ) : result ? (
          <div className="space-y-4 py-4">
            {result.improved ? (
              <>
                {/* Metrics comparison */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-lg border bg-secondary/30 p-3 text-center">
                    <Route className="mx-auto h-5 w-5 text-muted-foreground" />
                    <div className="mt-2 flex items-center justify-center gap-1">
                      <span className="text-sm text-muted-foreground line-through">{result.originalDistance} mi</span>
                      <ArrowRight className="h-3 w-3" />
                      <span className="font-bold text-accent">{result.newDistance} mi</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Distance</p>
                  </div>
                  <div className="rounded-lg border bg-secondary/30 p-3 text-center">
                    <Clock className="mx-auto h-5 w-5 text-muted-foreground" />
                    <div className="mt-2 flex items-center justify-center gap-1">
                      <span className="text-sm text-muted-foreground line-through">{result.originalDuration}</span>
                      <ArrowRight className="h-3 w-3" />
                      <span className="font-bold text-accent">{result.newDuration}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Duration</p>
                  </div>
                  <div className="rounded-lg border bg-secondary/30 p-3 text-center">
                    <Fuel className="mx-auto h-5 w-5 text-muted-foreground" />
                    <div className="mt-2 flex items-center justify-center gap-1">
                      <span className="text-sm text-muted-foreground line-through">${result.originalFuel}</span>
                      <ArrowRight className="h-3 w-3" />
                      <span className="font-bold text-accent">${result.newFuel}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Fuel Cost</p>
                  </div>
                </div>

                {/* Savings badge */}
                <div className="flex justify-center">
                  <Badge className="bg-accent/10 text-accent px-4 py-1.5 text-sm">
                    {result.savingsPercent}% efficiency improvement
                  </Badge>
                </div>

                {/* Changes list */}
                <div className="rounded-lg border bg-muted/50 p-3">
                  <h4 className="text-sm font-medium mb-2">Changes Made</h4>
                  <ul className="space-y-1.5">
                    {result.changes.map((change, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                        {change}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* AI reasoning */}
                <div className="rounded-lg border border-accent/20 bg-accent/5 p-3">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">AI Analysis: </span>
                    {result.reasoning}
                  </p>
                </div>
              </>
            ) : (
              <div className="text-center py-4">
                <div className="mx-auto w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3">
                  <Check className="h-6 w-6 text-accent" />
                </div>
                <p className="text-sm text-muted-foreground">{result.reasoning}</p>
              </div>
            )}
          </div>
        ) : null}

        <DialogFooter>
          {!isOptimizing && (
            <>
              <Button variant="outline" onClick={onCancel}>
                Keep Current
              </Button>
              {result?.improved && (
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={onApply}>
                  Apply Changes
                </Button>
              )}
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
