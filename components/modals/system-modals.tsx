"use client"

import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { MapPin, Truck, FileText, Clock, AlertTriangle } from "lucide-react"

interface BaseModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

interface ConfirmableModalProps extends BaseModalProps {
  title: string
  description: string
  primaryLabel?: string
  secondaryLabel?: string
  onConfirm?: () => void
}

export function CustomerNoteModal({
  open,
  onOpenChange,
  customerName,
  note,
  onNoteChange,
  onSave,
}: BaseModalProps & {
  customerName: string
  note: string
  onNoteChange: (val: string) => void
  onSave: () => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[94vw] sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add note for {customerName}</DialogTitle>
          <DialogDescription>Capture field feedback, service constraints, or customer preferences.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <Badge variant="outline">Avg fill: 78%</Badge>
            <Badge variant="outline">Prefers before 11 AM</Badge>
            <Badge variant="secondary">Site Manager: John Alvarez</Badge>
          </div>
          <Textarea
            value={note}
            onChange={(e) => onNoteChange(e.target.value)}
            rows={5}
            placeholder="Include access notes, gate codes, or recent issues observed on-site."
          />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={onSave}>
            Save note
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function GenericModal({ open, onOpenChange, title, description, primaryLabel = "Confirm", secondaryLabel = "Dismiss", onConfirm }: ConfirmableModalProps) {
  const { toast } = useToast()

  const handleConfirm = () => {
    onConfirm?.()
    toast({
      title,
      description: `${primaryLabel} action recorded.`,
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="space-y-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            <span>ETA impact: -6 min</span>
          </div>
          <div className="flex items-center gap-2">
            <Truck className="h-4 w-4 text-accent" />
            <span>Fuel delta: -$14</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-amber-600" />
            <span>Route sequence auto-adjusted to avoid traffic cluster.</span>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {secondaryLabel}
          </Button>
          <Button onClick={handleConfirm}>{primaryLabel}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// The modals below share the same lightweight, realistic content layer.
export function ReOptimizeRoutesModal(props: BaseModalProps) {
  return (
    <GenericModal
      {...props}
      title="Re-Optimize Routes"
      description="AI will analyze traffic, load constraints, and service windows to find a more efficient sequence."
      primaryLabel="Apply changes"
    />
  )
}

export function AssignToDriverModal(props: BaseModalProps) {
  return (
    <GenericModal
      {...props}
      title="Assign to Driver"
      description="Confirm the best-fit driver based on proximity, capacity, and shift hours remaining."
      primaryLabel="Assign driver"
    />
  )
}

export function DownloadPdfPreviewModal(props: BaseModalProps) {
  return (
    <GenericModal
      {...props}
      title="Download PDF Preview"
      description="Generate a manifest PDF with stop details, instructions, and compliance notes."
      primaryLabel="Download"
    />
  )
}

export function SendToDriverModal(props: BaseModalProps) {
  return (
    <GenericModal
      {...props}
      title="Send to Driver"
      description="Push the updated manifest to the driver app and request acknowledgement."
      primaryLabel="Send now"
    />
  )
}

export function AddServiceRequestModal(props: BaseModalProps) {
  return (
    <GenericModal
      {...props}
      title="Add Service Request to Route"
      description="The new stop will be inserted and the route re-sequenced to honor capacity and time windows."
      primaryLabel="Add request"
    />
  )
}

export function EditStopInstructionsModal(props: BaseModalProps) {
  return (
    <GenericModal
      {...props}
      title="Edit Stop Instructions"
      description="Update site notes, gate codes, and handling instructions. Drivers will be notified of changes."
      primaryLabel="Save instructions"
    />
  )
}

export function ContainerDetailsModal(props: BaseModalProps) {
  return (
    <GenericModal
      {...props}
      title="Container Details"
      description="View container size, last service time, contamination risk, and photos."
      primaryLabel="Acknowledge"
    />
  )
}

export function TrafficWarningModal(props: BaseModalProps) {
  return (
    <GenericModal
      {...props}
      title="Traffic Advisory"
      description="Detected congestion on the next leg. AI suggests a bypass with a small ETA improvement."
      primaryLabel="Apply bypass"
    />
  )
}

export function MaintenanceWarningModal(props: BaseModalProps) {
  return (
    <GenericModal
      {...props}
      title="Maintenance Warning"
      description="Telematics flagged hydraulic variance on Truck 334. Reassign heavy lifts if possible."
      primaryLabel="Create work order"
    />
  )
}

export function ResolveAlertModal(props: BaseModalProps) {
  const { toast } = useToast()
  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      <DialogContent className="w-[90vw] sm:w-full max-w-md sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Resolve Alert</DialogTitle>
          <DialogDescription>Mark the alert as resolved and capture notes for the audit log.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            <span>Recorded resolution time and user</span>
          </div>
          <div className="flex items-center gap-2">
            <Truck className="h-4 w-4 text-accent" />
            <span>Impact cleared for affected routes</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-amber-600" />
            <span>Alert history remains in audit log</span>
          </div>
          <Textarea placeholder="Add resolution notes (optional)" rows={3} />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => props.onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              toast({
                title: "Alert resolved",
                description: "Resolution recorded with notes.",
              })
              props.onOpenChange(false)
            }}
          >
            Mark resolved
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function DeleteConfirmationModal(props: BaseModalProps) {
  const { toast } = useToast()
  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      <DialogContent className="max-w-[94vw] sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Delete item?</DialogTitle>
          <DialogDescription>This action cannot be undone. A record will be kept in the audit log.</DialogDescription>
        </DialogHeader>
        <div className="rounded-md border border-dashed p-3 text-sm text-muted-foreground">
          <p>Impact summary</p>
          <ul className="mt-2 space-y-1 text-xs leading-tight">
            <li className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-destructive" />
              Remove stop from manifest
            </li>
            <li className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              Re-optimization recommended after deletion
            </li>
          </ul>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => props.onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              toast({ title: "Item removed", description: "The stop was deleted and routes will update shortly." })
              props.onOpenChange(false)
            }}
          >
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
