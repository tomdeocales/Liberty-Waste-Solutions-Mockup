"use client"

import { useState } from "react"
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
import { ScrollArea } from "@/components/ui/scroll-area"
import { Truck, Clock, Star, AlertTriangle, Send, Fuel } from "lucide-react"
import type { TruckData } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

interface AssignDriverModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  trucks: TruckData[]
  routeId: string
  onAssign: (truckId: string) => void
}

export function AssignDriverModal({ open, onOpenChange, trucks, routeId, onAssign }: AssignDriverModalProps) {
  const [selectedTruck, setSelectedTruck] = useState<string | null>(null)
  const [isAssigning, setIsAssigning] = useState(false)

  const handleAssign = () => {
    if (!selectedTruck) return
    setIsAssigning(true)
    setTimeout(() => {
      onAssign(selectedTruck)
      setIsAssigning(false)
      setSelectedTruck(null)
    }, 1000)
  }

  const availableTrucks = trucks.filter((t) => t.status !== "Maintenance")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Send className="h-5 w-5 text-primary" />
            Send Route to Driver
          </DialogTitle>
          <DialogDescription>
            Confirm and send the optimized route to the driver's device. The driver will receive a notification with the updated route plan.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[300px] pr-4">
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
                      <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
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

                {/* Details row */}
                <div className="mt-3 flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1">
                    <span className="text-muted-foreground">Capacity:</span>
                    <span className="font-medium">{truck.capacity}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Fuel className="h-3 w-3 text-muted-foreground" />
                    <span className="font-medium">{truck.fuelLevel}%</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-muted-foreground">Load:</span>
                    <span className="font-medium">{truck.load}%</span>
                  </div>
                </div>

                {/* Certifications */}
                <div className="mt-2 flex flex-wrap gap-1">
                  {truck.certifications.map((cert) => (
                    <Badge key={cert} variant="outline" className="text-xs py-0">
                      {cert}
                    </Badge>
                  ))}
                </div>

                {/* Recent issues warning */}
                {truck.recentIssues && (
                  <div className="mt-2 flex items-center gap-1 text-xs text-amber-600">
                    <AlertTriangle className="h-3 w-3" />
                    {truck.recentIssues}
                  </div>
                )}
              </button>
            ))}
          </div>
        </ScrollArea>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            className="bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={handleAssign}
            disabled={!selectedTruck || isAssigning}
          >
            {isAssigning ? (
              <>
                <span className="animate-spin mr-2">●</span>
                Assigning...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Send to Driver
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
