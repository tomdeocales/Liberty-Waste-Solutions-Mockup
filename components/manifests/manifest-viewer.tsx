"use client"

import { useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { SendToDriverModal } from "@/components/modals/system-modals"
import {
  CheckCircle2,
  Clock,
  Download,
  Send,
  Truck,
  MapPin,
  Package,
  AlertCircle,
  FileText,
  Edit,
  SkipForward,
  Phone,
  Navigation,
  Timer,
  Fuel,
  Star,
  User,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

interface ManifestStop {
  id: string
  containerNum: string
  customer: string
  address: string
  instructions: string
  eta: string
  status: "completed" | "in-progress" | "pending" | "skipped"
  completedAt?: string
  contactPerson?: string
  phone?: string
  travelTime?: string
  unloadTime?: string
  skipReason?: string
}

const manifestData: Record<string, ManifestStop[]> = {
  "201": [
    {
      id: "1",
      containerNum: "CNT-4521",
      customer: "Metro Build Co.",
      address: "1234 Industrial Ave, Suite 100",
      instructions: "Construction debris — enter through back gate. Contact Tom at ext 204.",
      eta: "8:30 AM",
      status: "completed",
      completedAt: "8:28 AM",
      contactPerson: "Tom Wilson",
      phone: "(555) 123-4567",
      travelTime: "12 min",
      unloadTime: "8 min",
    },
    {
      id: "2",
      containerNum: "CNT-3892",
      customer: "Summit Apartments",
      address: "567 Summit Dr, Building A",
      instructions: "Overflow issue — may need extra time. Steep driveway.",
      eta: "9:15 AM",
      status: "completed",
      completedAt: "9:22 AM",
      contactPerson: "Lisa Chen",
      phone: "(555) 234-5678",
      travelTime: "8 min",
      unloadTime: "10 min",
    },
    {
      id: "3",
      containerNum: "CNT-5103",
      customer: "Liberty Hardware Supply",
      address: "890 Commerce St",
      instructions: "Scheduled weekly pickup — loading dock 3. Narrow alley access.",
      eta: "10:00 AM",
      status: "in-progress",
      contactPerson: "Bob Martinez",
      phone: "(555) 345-6789",
      travelTime: "10 min",
      unloadTime: "4 min",
    },
    {
      id: "4",
      containerNum: "CNT-2847",
      customer: "GreenWorks Landscaping",
      address: "234 Garden Way",
      instructions: "Heavy load expected — use caution. Muddy after rain.",
      eta: "10:45 AM",
      status: "pending",
      contactPerson: "Dave Green",
      phone: "(555) 456-7890",
      travelTime: "9 min",
      unloadTime: "12 min",
    },
    {
      id: "5",
      containerNum: "CNT-6291",
      customer: "East River Mall",
      address: "111 Mall Blvd, Service Area",
      instructions: "On-demand: container swap required. Loading dock C only.",
      eta: "11:30 AM",
      status: "pending",
      contactPerson: "Susan Park",
      phone: "(555) 567-8901",
      travelTime: "11 min",
      unloadTime: "15 min",
    },
  ],
  "334": [
    {
      id: "1",
      containerNum: "CNT-7834",
      customer: "Riverside Medical",
      address: "500 Health Way",
      instructions: "Medical waste — follow protocol",
      eta: "8:00 AM",
      status: "completed",
      completedAt: "8:05 AM",
      travelTime: "15 min",
      unloadTime: "6 min",
    },
    {
      id: "2",
      containerNum: "CNT-9012",
      customer: "Tech Park Campus",
      address: "1000 Innovation Dr",
      instructions: "Multiple containers — bay 2",
      eta: "9:00 AM",
      status: "completed",
      completedAt: "9:15 AM",
      travelTime: "12 min",
      unloadTime: "8 min",
    },
    {
      id: "3",
      containerNum: "CNT-1456",
      customer: "Downtown Office Tower",
      address: "200 Main St",
      instructions: "Basement access required — coordinate with security",
      eta: "10:00 AM",
      status: "in-progress",
      travelTime: "18 min",
      unloadTime: "10 min",
    },
  ],
  "182": [],
  "447": [
    {
      id: "1",
      containerNum: "CNT-3345",
      customer: "Sunset Restaurant Group",
      address: "45 Dining Row",
      instructions: "Food waste — morning pickup only",
      eta: "7:30 AM",
      status: "completed",
      completedAt: "7:35 AM",
      travelTime: "8 min",
      unloadTime: "5 min",
    },
    {
      id: "2",
      containerNum: "CNT-8821",
      customer: "Central High School",
      address: "800 Education Blvd",
      instructions: "After school hours preferred",
      eta: "8:30 AM",
      status: "skipped",
      skipReason: "Customer unavailable at scheduled time",
      travelTime: "12 min",
      unloadTime: "6 min",
    },
    {
      id: "3",
      containerNum: "CNT-4490",
      customer: "Northside Factory",
      address: "1500 Industrial Park Rd",
      instructions: "Check for hazardous materials",
      eta: "9:30 AM",
      status: "in-progress",
      travelTime: "20 min",
      unloadTime: "15 min",
    },
    {
      id: "4",
      containerNum: "CNT-2201",
      customer: "Community Center",
      address: "300 Civic Plaza",
      instructions: "Event cleanup — extra capacity",
      eta: "10:30 AM",
      status: "pending",
      travelTime: "10 min",
      unloadTime: "8 min",
    },
  ],
}

const trucksInfo = [
  { id: "201", driver: "Mike Johnson", capacity: "12 tons", rating: 4.8, fuelLevel: 72 },
  { id: "334", driver: "Sarah Lewis", capacity: "10 tons", rating: 4.6, fuelLevel: 58 },
  { id: "182", driver: "Alex Bruno", capacity: "14 tons", rating: 4.9, fuelLevel: 95 },
  { id: "447", driver: "John Matthews", capacity: "12 tons", rating: 4.5, fuelLevel: 64 },
]

export function ManifestViewer() {
  const { toast } = useToast()
  const [selectedTruck, setSelectedTruck] = useState("201")
  const [pdfModalOpen, setPdfModalOpen] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [skipModalOpen, setSkipModalOpen] = useState(false)
  const [selectedStopForAction, setSelectedStopForAction] = useState<ManifestStop | null>(null)
  const [editInstructions, setEditInstructions] = useState("")
  const [skipReason, setSkipReason] = useState("")
  const [stops, setStops] = useState(manifestData)
  const [isSending, setIsSending] = useState(false)
  const [sendModalOpen, setSendModalOpen] = useState(false)
  const [recentlyCompletedId, setRecentlyCompletedId] = useState<string | null>(null)

  const currentStops = stops[selectedTruck] || []
  const truckInfo = trucksInfo.find((t) => t.id === selectedTruck)

  const completedCount = currentStops.filter((s) => s.status === "completed").length
  const totalCount = currentStops.length

  const handleDownload = () => {
    setPdfModalOpen(true)
  }

  const handleSendToDriver = () => {
    setSendModalOpen(true)
  }

  const confirmSendToDriver = () => {
    setIsSending(true)
    setTimeout(() => {
      setIsSending(false)
      setSendModalOpen(false)
      toast({
        title: "Manifest Sent",
        description: `${truckInfo?.driver} received the updated manifest on their mobile device.`,
      })
    }, 1500)
  }

  const handleMarkComplete = useCallback(
    (stopId: string) => {
      const now = new Date()
      const timeString = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })

      setStops((prev) => ({
        ...prev,
        [selectedTruck]: prev[selectedTruck].map((stop) =>
          stop.id === stopId ? { ...stop, status: "completed" as const, completedAt: timeString } : stop,
        ),
      }))
      setRecentlyCompletedId(stopId)

      const stop = currentStops.find((s) => s.id === stopId)
      toast({
        title: "Stop Completed",
        description: `${stop?.customer} marked as complete at ${timeString}.`,
      })
      setTimeout(() => setRecentlyCompletedId(null), 1500)
    },
    [selectedTruck, currentStops, toast],
  )

  const handleEditInstructions = (stop: ManifestStop) => {
    setSelectedStopForAction(stop)
    setEditInstructions(stop.instructions)
    setEditModalOpen(true)
  }

  const handleSaveInstructions = () => {
    if (!selectedStopForAction) return

    setStops((prev) => ({
      ...prev,
      [selectedTruck]: prev[selectedTruck].map((stop) =>
        stop.id === selectedStopForAction.id ? { ...stop, instructions: editInstructions } : stop,
      ),
    }))

    setEditModalOpen(false)
    toast({
      title: "Instructions Updated",
      description: `Instructions for ${selectedStopForAction.customer} have been saved.`,
    })
  }

  const handleSkipStop = (stop: ManifestStop) => {
    setSelectedStopForAction(stop)
    setSkipReason("")
    setSkipModalOpen(true)
  }

  const handleConfirmSkip = () => {
    if (!selectedStopForAction) return

    setStops((prev) => ({
      ...prev,
      [selectedTruck]: prev[selectedTruck].map((stop) =>
        stop.id === selectedStopForAction.id ? { ...stop, status: "skipped" as const, skipReason } : stop,
      ),
    }))

    setSkipModalOpen(false)
    toast({
      title: "Stop Skipped",
      description: `${selectedStopForAction.customer} has been skipped. Reason recorded.`,
    })
  }

  return (
    <>
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-lg font-semibold">Driver Manifest</CardTitle>
              <p className="text-sm text-muted-foreground">View and manage stop sequences</p>
            </div>
            <div className="flex items-center gap-3">
              <Select value={selectedTruck} onValueChange={setSelectedTruck}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select truck" />
                </SelectTrigger>
                <SelectContent>
                  {trucksInfo.map((truck) => (
                    <SelectItem key={truck.id} value={truck.id}>
                      <div className="flex items-center gap-2">
                        <Truck className="h-4 w-4" />
                        <span>Truck {truck.id}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm" onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
              <Button
                size="sm"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={handleSendToDriver}
                disabled={isSending}
              >
                {isSending ? (
                  <>
                    <span className="animate-spin mr-2">●</span>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send to Driver
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Truck Info Bar */}
          <div className="mb-6 flex items-center justify-between rounded-lg bg-primary p-4 text-primary-foreground">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-foreground/10 text-xl font-bold">
                {selectedTruck}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold">{truckInfo?.driver}</p>
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span className="text-sm">{truckInfo?.rating}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm text-primary-foreground/70">
                  <span>Capacity: {truckInfo?.capacity}</span>
                  <span className="flex items-center gap-1">
                    <Fuel className="h-3 w-3" />
                    {truckInfo?.fuelLevel}%
                  </span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">
                {completedCount}/{totalCount}
              </p>
              <p className="text-sm text-primary-foreground/70">stops completed</p>
            </div>
          </div>

          {/* Stops List */}
          {currentStops.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Truck className="h-12 w-12 text-muted-foreground/50" />
              <p className="mt-4 text-lg font-medium">No stops assigned</p>
              <p className="text-sm text-muted-foreground">This truck is currently idle</p>
            </div>
          ) : (
            <div className="space-y-3">
              {currentStops
                .filter((stop) => stop.status !== "completed")
                .map((stop, index) => (
                <div
                  key={stop.id}
                  className={cn(
                    "flex items-start gap-4 rounded-lg border p-4 transition-all",
                    stop.status === "completed" && "border-accent/30 bg-accent/5",
                    stop.status === "in-progress" && "border-primary/30 bg-primary/5 ring-1 ring-primary/20",
                    stop.status === "pending" && "border-border bg-secondary/30",
                    stop.status === "skipped" && "border-destructive/30 bg-destructive/5 opacity-60",
                  )}
                >
                  {/* Status Indicator */}
                  <div className="flex flex-col items-center gap-1">
                    <div
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-all",
                        stop.status === "completed" && "bg-accent text-accent-foreground",
                        stop.status === "in-progress" && "bg-primary text-primary-foreground animate-pulse",
                        stop.status === "pending" && "bg-muted text-muted-foreground",
                        stop.status === "skipped" && "bg-destructive/20 text-destructive",
                      )}
                    >
                      {stop.status === "completed" ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : stop.status === "skipped" ? (
                        <SkipForward className="h-4 w-4" />
                      ) : (
                        index + 1
                      )}
                    </div>
                    {index < currentStops.length - 1 && (
                      <div className={cn("h-12 w-0.5", stop.status === "completed" ? "bg-accent/30" : "bg-border")} />
                    )}
                  </div>

                  {/* Stop Details */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold">{stop.customer}</h4>
                          <Badge variant="outline" className="text-xs">
                            <Package className="mr-1 h-3 w-3" />
                            {stop.containerNum}
                          </Badge>
                          {stop.status === "in-progress" && (
                            <Badge className="bg-primary/10 text-primary text-xs">In Progress</Badge>
                          )}
                          {stop.status === "skipped" && (
                            <Badge className="bg-destructive/10 text-destructive text-xs">Skipped</Badge>
                          )}
                        </div>
                        <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {stop.address}
                        </div>
                        {stop.contactPerson && (
                          <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {stop.contactPerson}
                            </span>
                            {stop.phone && (
                              <span className="flex items-center gap-1">
                                <Phone className="h-3 w-3" />
                                {stop.phone}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-sm">
                          <Clock className="h-3 w-3 text-muted-foreground" />
                          <span className="font-medium">{stop.eta}</span>
                        </div>
                        {stop.completedAt && <p className="mt-1 text-xs text-accent">Completed: {stop.completedAt}</p>}
                        {stop.travelTime && (
                          <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Navigation className="h-3 w-3" />
                              {stop.travelTime}
                            </span>
                            <span className="flex items-center gap-1">
                              <Timer className="h-3 w-3" />
                              {stop.unloadTime}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Instructions */}
                    <div className="mt-2 flex items-start gap-1 rounded bg-muted/50 p-2 text-xs text-muted-foreground">
                      <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" />
                      {stop.instructions}
                    </div>

                    {/* Skip Reason */}
                    {stop.skipReason && (
                      <div className="mt-2 flex items-start gap-1 rounded bg-destructive/10 p-2 text-xs text-destructive">
                        <SkipForward className="mt-0.5 h-3 w-3 shrink-0" />
                        Skip reason: {stop.skipReason}
                      </div>
                    )}

                    {/* Actions for in-progress and pending stops */}
                    {(stop.status === "in-progress" || stop.status === "pending") && (
                      <div className="mt-3 flex items-center gap-2">
                        {stop.status === "in-progress" && (
                          <Button
                            size="sm"
                            className="bg-accent text-accent-foreground hover:bg-accent/90"
                            onClick={() => handleMarkComplete(stop.id)}
                          >
                            <CheckCircle2 className="mr-1 h-3 w-3" />
                            Mark Complete
                          </Button>
                        )}
                        <Button size="sm" variant="outline" onClick={() => handleEditInstructions(stop)}>
                          <Edit className="mr-1 h-3 w-3" />
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => handleSkipStop(stop)}
                        >
                          <SkipForward className="mr-1 h-3 w-3" />
                          Skip
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
                ))}
              {currentStops.filter((s) => s.status === "completed").length > 0 && (
                <div className="space-y-2 pt-2">
                  <div className="text-xs font-medium text-muted-foreground">
                    Completed ({currentStops.filter((s) => s.status === "completed").length})
                  </div>
                  {currentStops
                    .filter((stop) => stop.status === "completed")
                    .map((stop) => (
                      <div
                        key={stop.id}
                        className={cn(
                          "rounded-lg border border-accent/30 bg-accent/5 p-3 text-sm transition-all",
                          recentlyCompletedId === stop.id && "animate-in slide-in-from-right-2 ring-1 ring-accent/40",
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-accent" />
                            <span className="font-medium">{stop.customer}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">Completed {stop.completedAt}</span>
                        </div>
                        <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {stop.address}
                          </span>
                          <span className="flex items-center gap-1">
                            <Timer className="h-3 w-3" />
                            {stop.unloadTime}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* PDF Preview Modal */}
      <Dialog open={pdfModalOpen} onOpenChange={setPdfModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Manifest Preview - Truck {selectedTruck}
            </DialogTitle>
          </DialogHeader>
          <div className="rounded-lg border bg-white p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b pb-4">
                <div>
                  <h3 className="text-lg font-bold text-primary">Liberty Waste Solutions</h3>
                  <p className="text-sm text-muted-foreground">Driver Manifest</p>
                </div>
                <div className="text-right text-sm">
                  <p>Date: {new Date().toLocaleDateString()}</p>
                  <p>Truck: {selectedTruck}</p>
                  <p>Driver: {truckInfo?.driver}</p>
                </div>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left">
                    <th className="pb-2">#</th>
                    <th className="pb-2">Customer</th>
                    <th className="pb-2">Container</th>
                    <th className="pb-2">ETA</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {currentStops.map((stop, i) => (
                    <tr key={stop.id} className="border-b">
                      <td className="py-2">{i + 1}</td>
                      <td className="py-2">{stop.customer}</td>
                      <td className="py-2">{stop.containerNum}</td>
                      <td className="py-2">{stop.eta}</td>
                      <td className="py-2">
                        <span
                          className={cn(
                            "text-xs px-2 py-0.5 rounded",
                            stop.status === "completed" && "bg-accent/20 text-accent",
                            stop.status === "in-progress" && "bg-primary/20 text-primary",
                            stop.status === "pending" && "bg-muted",
                            stop.status === "skipped" && "bg-destructive/20 text-destructive",
                          )}
                        >
                          {stop.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPdfModalOpen(false)}>
              Close
            </Button>
            <Button
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              onClick={() => {
                setPdfModalOpen(false)
                toast({
                  title: "PDF Downloaded",
                  description: "Manifest has been downloaded to your device.",
                })
              }}
            >
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Instructions Modal */}
      <Dialog open={editModalOpen} onOpenChange={setEditModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Stop Instructions</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium mb-1">{selectedStopForAction?.customer}</p>
              <p className="text-xs text-muted-foreground">{selectedStopForAction?.address}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Instructions</label>
              <Textarea
                value={editInstructions}
                onChange={(e) => setEditInstructions(e.target.value)}
                className="mt-1"
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditModalOpen(false)}>
              Cancel
            </Button>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleSaveInstructions}>
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Skip Stop Modal */}
      <Dialog open={skipModalOpen} onOpenChange={setSkipModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-destructive">Skip Stop</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              You are about to skip the stop at <span className="font-medium">{selectedStopForAction?.customer}</span>.
              Please provide a reason.
            </p>
            <div>
              <label className="text-sm font-medium">Skip Reason</label>
              <Textarea
                value={skipReason}
                onChange={(e) => setSkipReason(e.target.value)}
                placeholder="e.g., Customer unavailable, access blocked, weather conditions..."
                className="mt-1"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSkipModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleConfirmSkip} disabled={!skipReason.trim()}>
              <SkipForward className="mr-2 h-4 w-4" />
              Confirm Skip
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <SendToDriverModal
        open={sendModalOpen}
        onOpenChange={setSendModalOpen}
        driverName={truckInfo?.driver}
        eta={currentStops.find((s) => s.status === "pending" || s.status === "in-progress")?.eta}
        onSend={confirmSendToDriver}
      />
    </>
  )
}
