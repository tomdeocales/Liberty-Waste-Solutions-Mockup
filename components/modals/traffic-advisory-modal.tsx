"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Clock, Route, ArrowRight } from "lucide-react"

interface TrafficAdvisoryModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onReroute: () => void
  onDismiss: () => void
}

export function TrafficAdvisoryModal({ open, onOpenChange, onReroute, onDismiss }: TrafficAdvisoryModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-amber-600">
            <AlertTriangle className="h-5 w-5" />
            Traffic Advisory
          </DialogTitle>
          <DialogDescription>A traffic incident is affecting your current route</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* Incident details */}
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" />
              <div>
                <p className="font-medium text-amber-900">Road Closure on Elm St</p>
                <p className="text-sm text-amber-700 mt-1">
                  Construction work between Industrial Ave and Commerce St. Expected to last until 3:00 PM.
                </p>
              </div>
            </div>
          </div>

          {/* Impact */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border bg-secondary/30 p-3 text-center">
              <Clock className="h-4 w-4 mx-auto text-destructive" />
              <p className="font-bold text-destructive mt-1">+18 min</p>
              <p className="text-xs text-muted-foreground">Delay if unchanged</p>
            </div>
            <div className="rounded-lg border bg-secondary/30 p-3 text-center">
              <Route className="h-4 w-4 mx-auto text-accent" />
              <p className="font-bold text-accent mt-1">+2.1 mi</p>
              <p className="text-xs text-muted-foreground">Alternate route</p>
            </div>
          </div>

          {/* Recommendation */}
          <div className="rounded-lg border border-accent/20 bg-accent/5 p-3">
            <p className="text-sm">
              <span className="font-medium">AI Recommendation: </span>
              Take Oak St bypass. Adds 2.1 miles but saves 12 minutes overall.
            </p>
          </div>

          {/* Route comparison */}
          <div className="flex items-center justify-between text-sm">
            <div className="text-center">
              <p className="text-muted-foreground">Current Route</p>
              <p className="font-medium">42 mi / 3.5 hrs</p>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground" />
            <div className="text-center">
              <p className="text-muted-foreground">Alternate Route</p>
              <p className="font-medium text-accent">44.1 mi / 3.2 hrs</p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onDismiss}>
            Dismiss
          </Button>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={onReroute}>
            Apply Reroute
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
