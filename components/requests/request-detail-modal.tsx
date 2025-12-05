"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { DeleteConfirmationModal } from "@/components/modals/system-modals"
import {
  MapPin,
  Package,
  Clock,
  Plus,
  Phone,
  User,
  AlertTriangle,
  Navigation,
  ImageIcon,
  FileText,
  Star,
  Fuel,
  Timer,
  CheckCircle2,
  X,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { trucksData } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

interface ServiceRequest {
  id: string
  customer: string
  containerSize: string
  priority: "High" | "Medium" | "Low" | "Critical"
  status: "Pending" | "Assigned" | "In Progress" | "New" | "Completed"
  requestedAt: string
  address: string
  notes: string
  attachments: string[]
  contactPerson?: string
  contactPhone?: string
  requiredByTime?: string
  gpsAccuracy?: string
  priorityReason?: string
}

interface RequestDetailModalProps {
  request: ServiceRequest | null
  open: boolean
  onClose: () => void
  onStatusChange?: (id: string, newStatus: string) => void
  onDelete?: (id: string) => void
}

const priorityColors = {
  Critical: "bg-destructive text-destructive-foreground",
  High: "bg-destructive/10 text-destructive border-destructive/20",
  Medium: "bg-amber-100 text-amber-700 border-amber-200",
  Low: "bg-muted text-muted-foreground border-muted",
}

export function RequestDetailModal({ request, open, onClose, onStatusChange, onDelete }: RequestDetailModalProps) {
  const { toast } = useToast()
  const [showTruckSelection, setShowTruckSelection] = useState(false)
  const [selectedTruck, setSelectedTruck] = useState<string | null>(null)
  const [isAssigning, setIsAssigning] = useState(false)
  const [previewAttachment, setPreviewAttachment] = useState<string | null>(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  if (!request) return null

  const handleAddToRoute = () => {
    setShowTruckSelection(true)
  }

  const handleConfirmAdd = () => {
    if (!selectedTruck) return

    setIsAssigning(true)
    const truck = trucksData.find((t) => t.id === selectedTruck)

    // Simulate assignment delay
    setTimeout(() => {
      setIsAssigning(false)
      setShowTruckSelection(false)
      setSelectedTruck(null)

      toast({
        title: "Stop Added to Route",
        description: `${request.customer} has been added to Truck ${selectedTruck}'s route. ETA updated.`,
      })

      onStatusChange?.(request.id, "Assigned")
      onClose()
    }, 1500)
  }

  const availableTrucks = trucksData.filter((t) => t.status !== "Maintenance")

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-lg">Service Request {request.id}</DialogTitle>
              <p className="text-sm text-muted-foreground mt-1">Submitted {request.requestedAt}</p>
            </div>
            <div className="flex gap-2">
              <Badge className={priorityColors[request.priority as keyof typeof priorityColors]}>
                {request.priority} Priority
              </Badge>
              <Badge
                variant="outline"
                className={cn(
                  request.status === "Pending" || request.status === "New"
                    ? "bg-amber-100 text-amber-700"
                    : request.status === "Assigned"
                      ? "bg-primary/10 text-primary"
                      : "bg-accent/10 text-accent",
                )}
              >
                {request.status}
              </Badge>
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className="flex-1 pr-4">
          {!showTruckSelection ? (
            <div className="space-y-4 py-2">
              {/* Customer Info Card */}
              <div className="rounded-lg border bg-secondary/30 p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{request.customer}</h3>
                    <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {request.address}
                    </div>
                    {request.requiredByTime && (
                      <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        Service window: {request.requiredByTime}
                      </div>
                    )}
                    {request.gpsAccuracy && (
                      <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                        <Navigation className="h-3 w-3" />
                        GPS Accuracy: {request.gpsAccuracy}
                      </div>
                    )}
                  </div>
                  <Button variant="outline" size="sm">
                    <Navigation className="h-4 w-4 mr-1" />
                    Directions
                  </Button>
                </div>
              </div>

              {/* Map Preview */}
              <div className="relative h-40 rounded-lg bg-secondary overflow-hidden">
                <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="reqGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="oklch(0.85 0.005 240)" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#reqGrid)" />
                  <line x1="20%" y1="50%" x2="80%" y2="50%" stroke="oklch(0.75 0.005 240)" strokeWidth="3" />
                  <line x1="50%" y1="20%" x2="50%" y2="80%" stroke="oklch(0.75 0.005 240)" strokeWidth="3" />
                </svg>
                <div className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive shadow-lg animate-pulse">
                    <MapPin className="h-5 w-5 text-destructive-foreground" />
                  </div>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-lg border p-3 text-center">
                  <Package className="h-4 w-4 mx-auto text-muted-foreground" />
                  <p className="mt-1 font-bold">{request.containerSize}</p>
                  <p className="text-xs text-muted-foreground">Container</p>
                </div>
                <div className="rounded-lg border p-3 text-center">
                  <Clock className="h-4 w-4 mx-auto text-muted-foreground" />
                  <p className="mt-1 font-bold text-sm">{request.requiredByTime || "Flexible"}</p>
                  <p className="text-xs text-muted-foreground">Required By</p>
                </div>
                <div className="rounded-lg border p-3 text-center">
                  <Timer className="h-4 w-4 mx-auto text-muted-foreground" />
                  <p className="mt-1 font-bold">~15 min</p>
                  <p className="text-xs text-muted-foreground">Est. Service</p>
                </div>
              </div>

              {/* Contact Info */}
              {(request.contactPerson || request.contactPhone) && (
                <div className="rounded-lg border p-3">
                  <h4 className="text-sm font-medium mb-2">Contact Information</h4>
                  <div className="flex items-center gap-4 text-sm">
                    {request.contactPerson && (
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        {request.contactPerson}
                      </div>
                    )}
                    {request.contactPhone && (
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        {request.contactPhone}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Priority Reason */}
              {request.priorityReason && (
                <div className="flex items-start gap-2 rounded-lg bg-amber-50 border border-amber-200 p-3 text-sm">
                  <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-amber-900">Priority Reason: </span>
                    <span className="text-amber-800">{request.priorityReason}</span>
                  </div>
                </div>
              )}

              {/* Notes */}
              <div>
                <h4 className="mb-2 text-sm font-medium">Notes & Instructions</h4>
                <div className="rounded-lg border bg-muted/30 p-3 text-sm">{request.notes}</div>
              </div>

              {/* Attachments */}
              {request.attachments.length > 0 && (
                <div>
                  <h4 className="mb-2 text-sm font-medium">Attachments ({request.attachments.length})</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {request.attachments.map((attachment, i) => (
                      <button
                        key={i}
                        onClick={() => setPreviewAttachment(attachment)}
                        className="flex items-center gap-2 rounded-lg border p-2 text-left hover:bg-muted/50 transition-colors"
                      >
                        {attachment.endsWith(".jpg") || attachment.endsWith(".png") ? (
                          <div className="h-10 w-10 rounded bg-secondary flex items-center justify-center">
                            <ImageIcon className="h-5 w-5 text-muted-foreground" />
                          </div>
                        ) : (
                          <div className="h-10 w-10 rounded bg-secondary flex items-center justify-center">
                            <FileText className="h-5 w-5 text-muted-foreground" />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{attachment}</p>
                          <p className="text-xs text-muted-foreground">Click to preview</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4 py-2">
              <p className="text-sm text-muted-foreground">
                Select the best truck to add this stop. AI recommends based on proximity, capacity, and shift time
                remaining.
              </p>

              {/* Route Impact Preview */}
              <div className="rounded-lg border border-accent/20 bg-accent/5 p-3">
                <h4 className="text-sm font-medium mb-2">Route Impact Preview</h4>
                <div className="grid grid-cols-3 gap-2 text-center text-sm">
                  <div>
                    <p className="font-bold text-accent">+3.1 mi</p>
                    <p className="text-xs text-muted-foreground">Distance</p>
                  </div>
                  <div>
                    <p className="font-bold text-accent">+9 min</p>
                    <p className="text-xs text-muted-foreground">ETA</p>
                  </div>
                  <div>
                    <p className="font-bold text-accent">+$6.10</p>
                    <p className="text-xs text-muted-foreground">Fuel Cost</p>
                  </div>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  AI factored in detour around Elm St closure, driver shift hours remaining, and current load to keep
                  within service window.
                </p>
              </div>

              {/* Truck Selection */}
              <div className="space-y-2">
                {availableTrucks.map((truck, index) => (
                  <button
                    key={truck.id}
                    onClick={() => setSelectedTruck(truck.id)}
                    className={cn(
                      "w-full rounded-lg border p-3 text-left transition-all",
                      selectedTruck === truck.id
                        ? "border-accent bg-accent/5 ring-1 ring-accent"
                        : "border-border hover:border-accent/50",
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "flex h-10 w-10 items-center justify-center rounded-lg font-bold",
                            selectedTruck === truck.id
                              ? "bg-accent text-accent-foreground"
                              : "bg-primary text-primary-foreground",
                          )}
                        >
                          {truck.id}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{truck.driver}</p>
                            {index === 0 && <Badge className="bg-accent/10 text-accent text-xs">AI Recommended</Badge>}
                          </div>
                          <div className="flex items-center gap-2 mt-0.5 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {truck.shiftHoursRemaining} left
                            </span>
                            <span className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                              {truck.rating}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className={cn(
                          truck.status === "Idle" && "bg-muted",
                          truck.status === "Active" && "bg-accent/10 text-accent",
                          truck.status === "En Route" && "bg-primary/10 text-primary",
                        )}
                      >
                        {truck.status}
                      </Badge>
                    </div>
                    <div className="mt-2 flex items-center gap-4 text-xs">
                      <span>
                        <span className="text-muted-foreground">Capacity: </span>
                        {truck.capacity}
                      </span>
                      <span className="flex items-center gap-1">
                        <Fuel className="h-3 w-3 text-muted-foreground" />
                        {truck.fuelLevel}%
                      </span>
                      <span>
                        <span className="text-muted-foreground">Load: </span>
                        {truck.load}%
                      </span>
                      <span>
                        <span className="text-muted-foreground">Location: </span>
                        {truck.currentLocation}
                      </span>
                    </div>
                  </button>
                  ))}
              </div>

              <div className="rounded-lg border bg-muted/40 p-3 text-xs text-muted-foreground">
                Recommended: {selectedTruck || availableTrucks[0]?.id} (closest, 4h20m shift left, load 65%). Adds 9
                minutes ETA and keeps fuel within threshold.
              </div>
            </div>
          )}
        </ScrollArea>

        <Separator className="my-2" />

        <DialogFooter className="gap-2">
          {!showTruckSelection ? (
            <>
              <Button variant="ghost" className="text-destructive" onClick={() => setShowDeleteModal(true)}>
                <X className="mr-2 h-4 w-4" />
                Delete
              </Button>
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleAddToRoute}>
                <Plus className="mr-2 h-4 w-4" />
                Add to Route
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => setShowTruckSelection(false)}>
                Back
              </Button>
              <Button
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={handleConfirmAdd}
                disabled={!selectedTruck || isAssigning}
              >
                {isAssigning ? (
                  <>
                    <span className="animate-spin mr-2">●</span>
                    Assigning...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="mr-2 h-4 w-4" />
                    Confirm Assignment
                  </>
                )}
              </Button>
            </>
          )}
        </DialogFooter>

        {/* Attachment Preview Modal */}
        {previewAttachment && (
          <Dialog open={!!previewAttachment} onOpenChange={() => setPreviewAttachment(null)}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="flex items-center justify-between">
                  {previewAttachment}
                  <Button variant="ghost" size="icon" onClick={() => setPreviewAttachment(null)}>
                    <X className="h-4 w-4" />
                  </Button>
                </DialogTitle>
              </DialogHeader>
              <div className="aspect-video rounded-lg bg-secondary flex items-center justify-center">
                {previewAttachment.endsWith(".jpg") || previewAttachment.endsWith(".png") ? (
                  <div className="text-center">
                    <ImageIcon className="h-12 w-12 mx-auto text-muted-foreground" />
                    <p className="mt-2 text-sm text-muted-foreground">Image Preview</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <FileText className="h-12 w-12 mx-auto text-muted-foreground" />
                    <p className="mt-2 text-sm text-muted-foreground">Document Preview</p>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        )}
      </DialogContent>

      <DeleteConfirmationModal
        open={showDeleteModal}
        onOpenChange={setShowDeleteModal}
        title="Delete service request?"
        description="This will remove the request from the queue."
        onConfirm={() => {
          onDelete?.(request.id)
          toast({
            title: "Request Deleted",
            description: `${request.customer} removed from dispatch queue.`,
          })
          setShowDeleteModal(false)
          onClose()
        }}
      />
    </Dialog>
  )
}
