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
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  MapPin,
  Clock,
  Phone,
  User,
  Package,
  AlertTriangle,
  Navigation,
  Truck,
  Timer,
  FileText,
  Edit,
} from "lucide-react"
import type { StopData } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

interface StopDetailModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  stop: StopData | null
  onEditInstructions: () => void
  onNavigate: () => void
  onViewContainer?: () => void
  onMaintenanceWarning?: () => void
}

const priorityStyles = {
  low: "bg-muted text-muted-foreground",
  medium: "bg-amber-100 text-amber-700",
  high: "bg-destructive/10 text-destructive",
  critical: "bg-destructive text-destructive-foreground",
}

const statusStyles = {
  pending: "bg-muted text-muted-foreground",
  "in-progress": "bg-primary/10 text-primary",
  completed: "bg-accent/10 text-accent",
  skipped: "bg-destructive/10 text-destructive",
}

export function StopDetailModal({
  open,
  onOpenChange,
  stop,
  onEditInstructions,
  onNavigate,
  onViewContainer,
  onMaintenanceWarning,
}: StopDetailModalProps) {
  if (!stop) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-lg">{stop.name}</DialogTitle>
              <DialogDescription className="flex items-center gap-1 mt-1">
                <MapPin className="h-3 w-3" />
                {stop.address}
              </DialogDescription>
            </div>
            <div className="flex gap-2">
              <Badge className={priorityStyles[stop.priority]}>{stop.priority} priority</Badge>
              <Badge className={statusStyles[stop.status]}>{stop.status}</Badge>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Mini map placeholder */}
          <div className="relative h-32 rounded-lg bg-secondary overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-8 w-8 mx-auto text-accent" />
                <p className="text-xs text-muted-foreground mt-1">Location Preview</p>
              </div>
            </div>
            <div className="absolute bottom-2 right-2">
              <Button size="sm" variant="secondary" className="h-7 text-xs" onClick={onNavigate}>
                <Navigation className="h-3 w-3 mr-1" />
                Navigate
              </Button>
            </div>
          </div>

          {/* Container specs */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border bg-secondary/30 p-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Package className="h-4 w-4" />
                Container
              </div>
              <p className="font-bold text-lg mt-1">{stop.containerSize}</p>
              {stop.containerFillLevel && (
                <div className="mt-2">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Fill Level</span>
                    <span>{stop.containerFillLevel}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-secondary">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        stop.containerFillLevel > 80 ? "bg-destructive" : "bg-accent",
                      )}
                      style={{ width: `${stop.containerFillLevel}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
            <div className="rounded-lg border bg-secondary/30 p-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                Service Window
              </div>
              <p className="font-medium mt-1">{stop.serviceWindow || "Any time"}</p>
              <p className="text-xs text-muted-foreground mt-1">ETA: {stop.eta}</p>
            </div>
          </div>

          {/* Travel info */}
          <div className="flex items-center justify-between rounded-lg border p-3">
            <div className="text-center">
              <Truck className="h-4 w-4 mx-auto text-muted-foreground" />
              <p className="text-sm font-medium mt-1">{stop.distanceFromPrev}</p>
              <p className="text-xs text-muted-foreground">from prev</p>
            </div>
            <Separator orientation="vertical" className="h-10" />
            <div className="text-center">
              <Navigation className="h-4 w-4 mx-auto text-muted-foreground" />
              <p className="text-sm font-medium mt-1">{stop.travelTime}</p>
              <p className="text-xs text-muted-foreground">travel</p>
            </div>
            <Separator orientation="vertical" className="h-10" />
            <div className="text-center">
              <Timer className="h-4 w-4 mx-auto text-muted-foreground" />
              <p className="text-sm font-medium mt-1">{stop.unloadTime}</p>
              <p className="text-xs text-muted-foreground">unload</p>
            </div>
          </div>

          {/* Contact info */}
          <div className="rounded-lg border p-3">
            <h4 className="text-sm font-medium mb-2">Contact</h4>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                {stop.contactPerson || "N/A"}
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                {stop.phone || "N/A"}
              </div>
            </div>
          </div>

          {/* Notes and warnings */}
          {(stop.notes || stop.trafficNotes || stop.environmentalNotes) && (
            <div className="space-y-2">
              {stop.trafficNotes && (
                <div className="flex items-start gap-2 rounded-lg bg-amber-50 border border-amber-200 p-3 text-sm">
                  <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                  <span className="text-amber-800">{stop.trafficNotes}</span>
                </div>
              )}
              {stop.environmentalNotes && (
                <div className="flex items-start gap-2 rounded-lg bg-blue-50 border border-blue-200 p-3 text-sm">
                  <FileText className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <span className="text-blue-800">{stop.environmentalNotes}</span>
                </div>
              )}
              {stop.notes && (
                <div className="flex items-start gap-2 rounded-lg bg-muted p-3 text-sm">
                  <FileText className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                  <span>{stop.notes}</span>
                </div>
              )}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onEditInstructions}>
            <Edit className="mr-2 h-4 w-4" />
            Edit Instructions
          </Button>
          <Button variant="ghost" onClick={onViewContainer}>
            <Package className="mr-2 h-4 w-4" />
            Container Details
          </Button>
          <Button variant="ghost" onClick={onMaintenanceWarning}>
            <AlertTriangle className="mr-2 h-4 w-4" />
            Maintenance
          </Button>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
