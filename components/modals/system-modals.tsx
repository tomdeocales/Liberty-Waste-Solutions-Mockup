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
import { AlertTriangle, CheckCircle2, Clock, FileText, Fuel, MapPin, Package, Route, Sparkles } from "lucide-react"

interface ContainerDetailsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  data?: {
    id?: string
    size: string
    fillLevel: number
    contaminationRisk?: string
    lastServiced?: string
    notes?: string
  }
  onRequestSwap?: () => void
}

export function ContainerDetailsModal({ open, onOpenChange, data, onRequestSwap }: ContainerDetailsModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Container Details
          </DialogTitle>
          <DialogDescription>Live container health and service readiness</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="rounded-lg border bg-secondary/30 p-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Size</p>
                <p className="font-semibold text-lg">{data?.size || "30yd"}</p>
              </div>
              <Badge variant="outline" className="text-xs">
                ID {data?.id || "CNT-XXXX"}
              </Badge>
            </div>
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                <span>Fill Level</span>
                <span>{data?.fillLevel ?? 0}%</span>
              </div>
              <div className="h-2 rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{ width: `${Math.min(data?.fillLevel ?? 0, 100)}%` }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border bg-muted/40 p-3">
              <p className="text-xs text-muted-foreground">Last Serviced</p>
              <p className="font-medium">{data?.lastServiced || "Today, 8:10 AM"}</p>
            </div>
            <div className="rounded-lg border bg-muted/40 p-3">
              <p className="text-xs text-muted-foreground">Contamination Risk</p>
              <p className="font-medium text-amber-700">{data?.contaminationRisk || "Low — visual check passed"}</p>
            </div>
          </div>

          {data?.notes && (
            <div className="rounded-lg border bg-muted/40 p-3 text-sm text-muted-foreground">{data.notes}</div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={onRequestSwap}>
            Request Swap
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

interface MaintenanceWarningModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  issue?: string
  impact?: string
  eta?: string
  onConfirm?: () => void
}

export function MaintenanceWarningModal({
  open,
  onOpenChange,
  issue,
  impact,
  eta,
  onConfirm,
}: MaintenanceWarningModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-destructive">
            <AlertTriangle className="h-5 w-5" />
            Maintenance Warning
          </DialogTitle>
          <DialogDescription>Detected issue may impact route performance</DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
            {issue || "Hydraulic pressure variance detected on truck 201."}
          </div>
          <div className="rounded-lg border bg-muted/40 p-3 text-sm">
            <p className="flex items-center gap-2 text-muted-foreground">
              <Clock className="h-4 w-4" />
              ETA Impact
            </p>
            <p className="font-medium mt-1">{eta || "+12 min forecasted delay"}</p>
          </div>
          <div className="rounded-lg border bg-muted/40 p-3 text-sm">
            <p className="flex items-center gap-2 text-muted-foreground">
              <AlertTriangle className="h-4 w-4" />
              Impact Summary
            </p>
            <p className="font-medium mt-1">{impact || "Recommend reassigning two stops to nearest available truck."}</p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Dismiss
          </Button>
          <Button variant="destructive" onClick={onConfirm}>
            Reassign Affected Stops
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

interface DeleteConfirmationModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  onConfirm?: () => void
}

export function DeleteConfirmationModal({
  open,
  onOpenChange,
  title,
  description,
  onConfirm,
}: DeleteConfirmationModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-destructive">{title || "Delete item?"}</DialogTitle>
          <DialogDescription>{description || "This action cannot be undone."}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={onConfirm}>
            Confirm Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

interface CustomerNoteModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  customerName?: string
  note: string
  onNoteChange: (val: string) => void
  onSave: () => void
}

export function CustomerNoteModal({
  open,
  onOpenChange,
  customerName,
  note,
  onNoteChange,
  onSave,
}: CustomerNoteModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Customer Note</DialogTitle>
          <DialogDescription>Notes sync across dispatch and billing.</DialogDescription>
        </DialogHeader>
        <textarea
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
          className="h-28 w-full rounded-md border bg-secondary/40 p-3 text-sm outline-none focus:ring-2 focus:ring-accent"
          placeholder="Add site access codes, contact details, service preferences..."
        />
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={onSave}>Save Note</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

interface RouteImpactModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  requestId?: string
  customer?: string
  bestDriver?: string
  etaChange?: string
  distanceChange?: string
  fuelChange?: string
  reasoning?: string
  onConfirm?: () => void
  onCancel?: () => void
}

export function RouteImpactModal({
  open,
  onOpenChange,
  requestId,
  customer,
  bestDriver,
  etaChange,
  distanceChange,
  fuelChange,
  reasoning,
  onConfirm,
  onCancel,
}: RouteImpactModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Route className="h-5 w-5 text-accent" />
            Add to Route — {customer || "Service Request"}
          </DialogTitle>
          <DialogDescription>
            Best-fit driver based on proximity, capacity, and shift time remaining. Request {requestId || "pending"}.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div className="rounded-lg border bg-secondary/40 p-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Recommended Driver</span>
              <Badge className="bg-primary/10 text-primary">{bestDriver || "201 — Mike Johnson"}</Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Evaluated proximity, remaining shift, and current load to minimize detour.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg border bg-muted/40 p-3 text-center">
              <Clock className="mx-auto h-4 w-4 text-muted-foreground" />
              <p className="font-semibold mt-1">{etaChange || "+9 min ETA"}</p>
              <p className="text-xs text-muted-foreground">ETA Impact</p>
            </div>
            <div className="rounded-lg border bg-muted/40 p-3 text-center">
              <Fuel className="mx-auto h-4 w-4 text-muted-foreground" />
              <p className="font-semibold mt-1">{fuelChange || "+$6 fuel"}</p>
              <p className="text-xs text-muted-foreground">Fuel Impact</p>
            </div>
            <div className="rounded-lg border bg-muted/40 p-3 text-center">
              <MapPin className="mx-auto h-4 w-4 text-muted-foreground" />
              <p className="font-semibold mt-1">{distanceChange || "+3.1 mi"}</p>
              <p className="text-xs text-muted-foreground">Distance</p>
            </div>
          </div>

          <div className="rounded-lg border bg-accent/5 border-accent/30 p-3 text-sm">
            <p className="text-xs font-medium text-muted-foreground">AI Reasoning</p>
            <p className="mt-1">{reasoning || "Driver 201 is 2.1mi away, has 4h20m left on shift, and capacity at 65%."}</p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onCancel || (() => onOpenChange(false))}>
            Cancel
          </Button>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={onConfirm}>
            Add to Route
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

interface PdfPreviewModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  summary?: string
  onDownload?: () => void
}

export function PdfPreviewModal({ open, onOpenChange, title, summary, onDownload }: PdfPreviewModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {title || "PDF Preview"}
          </DialogTitle>
          <DialogDescription>{summary || "Quick preview before sending or downloading."}</DialogDescription>
        </DialogHeader>

        <div className="rounded-lg border bg-white p-4 text-sm text-muted-foreground">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-foreground font-semibold">Liberty Waste Solutions</p>
              <p>Driver Manifest Summary</p>
            </div>
            <div className="text-right">
              <p>Date: {new Date().toLocaleDateString()}</p>
              <p>Generated: {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>
            </div>
          </div>
          <Separator className="my-3" />
          <ul className="space-y-2">
            <li>• Route ETA: 3h 25m | Total Distance: 41.8 mi | Fuel Est: $47.20</li>
            <li>• Highest priority: Summit Apartments — overflow risk</li>
            <li>• Maintenance note: Truck 201 hydraulic variance — monitor</li>
            <li>• Attachments: Map preview, safety checklist</li>
          </ul>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={onDownload}>Download PDF</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

interface SendToDriverModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  driverName?: string
  eta?: string
  onSend?: () => void
}

export function SendToDriverModal({
  open,
  onOpenChange,
  driverName,
  eta,
  onSend,
}: SendToDriverModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            Send to Driver
          </DialogTitle>
          <DialogDescription>Push updated manifest and alerts to the driver app.</DialogDescription>
        </DialogHeader>

        <div className="rounded-lg border bg-secondary/40 p-3 text-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Driver</span>
            <span className="font-medium">{driverName || "Mike Johnson (201)"}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">ETA to next stop</span>
            <span className="font-medium">{eta || "9:12 AM"}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <CheckCircle2 className="h-3 w-3 text-accent" />
            Manifest, alerts, and traffic advisories included
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={onSend}>
            Send
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
