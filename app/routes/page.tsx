"use client"

import { useState, useCallback, useMemo } from "react"
import { SidebarNav } from "@/components/sidebar-nav"
import { TopHeader } from "@/components/top-header"
import { TruckSelector } from "@/components/routes/truck-selector"
import { RouteMap } from "@/components/routes/route-map"
import { AIRecommendations } from "@/components/routes/ai-recommendations"
import { OptimizationModal } from "@/components/modals/optimization-modal"
import { AssignDriverModal } from "@/components/modals/assign-driver-modal"
import { StopDetailModal } from "@/components/modals/stop-detail-modal"
import { TrafficAdvisoryModal } from "@/components/modals/traffic-advisory-modal"
import {
  ContainerDetailsModal,
  MaintenanceWarningModal,
} from "@/components/modals/system-modals"
import { trucksData, stopsData, simulateOptimization, type OptimizationResult, type StopData } from "@/lib/mock-data"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export default function RoutePlannerPage() {
  const { toast } = useToast()
  const [selectedTruck, setSelectedTruck] = useState<string | null>("201")
  const [stops, setStops] = useState(stopsData)
  const [selectedStop, setSelectedStop] = useState<StopData | null>(null)
  const [highlightStopId, setHighlightStopId] = useState<string | null>(null)
  const [etaPreview, setEtaPreview] = useState<string | null>(null)

  // Modal states
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [optimizationResult, setOptimizationResult] = useState<OptimizationResult | null>(null)
  const [showOptimizationModal, setShowOptimizationModal] = useState(false)
  const [showAssignModal, setShowAssignModal] = useState(false)
  const [showStopModal, setShowStopModal] = useState(false)
  const [showTrafficModal, setShowTrafficModal] = useState(false)
  const [showContainerModal, setShowContainerModal] = useState(false)
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [instructionsDraft, setInstructionsDraft] = useState("")

  // Metrics state
  const [metrics, setMetrics] = useState({
    distance: 42,
    duration: "3.5 hrs",
    fuelCost: 48,
  })

  const formatTime = useCallback((minutes: number) => {
    const hrs = Math.floor(minutes / 60)
    const mins = minutes % 60
    const period = hrs >= 12 ? "PM" : "AM"
    const normalized = hrs % 12 === 0 ? 12 : hrs % 12
    return `${normalized}:${String(mins).padStart(2, "0")} ${period}`
  }, [])

  const computeEta = useCallback(
    (index: number, x: number, y: number) => {
      // Base 8:00 AM, add travel per index and slight offset based on position
      const base = 8 * 60
      const travel = index * 20
      const offset = Math.round((x + y) / 25)
      return formatTime(base + travel + offset)
    },
    [formatTime],
  )

  const handleReoptimize = useCallback(() => {
    setIsOptimizing(true)
    setShowOptimizationModal(true)

    // Simulate AI optimization
    setTimeout(() => {
      const result = simulateOptimization()
      setOptimizationResult(result)
      setIsOptimizing(false)
    }, 2500)
  }, [])

  const handleApplyOptimization = useCallback(() => {
    if (!optimizationResult?.improved) return

    // Shuffle stops to simulate re-optimization while recalculating ETA/metrics
    const optimized = [...stops]
      .sort(() => Math.random() - 0.5)
      .map((stop, i) => {
        const updatedX = 20 + i * 15
        const updatedY = 25 + (i % 2 === 0 ? 10 : 30)
        return {
          ...stop,
          x: updatedX,
          y: updatedY,
          eta: computeEta(i, updatedX, updatedY),
        }
      })

    setStops(optimized)
    setMetrics({
      distance: optimizationResult.newDistance,
      duration: optimizationResult.newDuration,
      fuelCost: optimizationResult.newFuel,
    })
    setHighlightStopId(optimized[0]?.id ?? null)
    setTimeout(() => setHighlightStopId(null), 1500)
    setShowOptimizationModal(false)
    setOptimizationResult(null)

    toast({
      title: "Route Optimized",
      description: `Efficiency improved by ${optimizationResult.savingsPercent}%. Saved ${optimizationResult.originalDistance - optimizationResult.newDistance} miles.`,
    })
  }, [optimizationResult, stops, toast])

  const handleAssignDriver = useCallback(
    (truckId: string) => {
      const truck = trucksData.find((t) => t.id === truckId)
      setSelectedTruck(truckId)
      setShowAssignModal(false)

      toast({
        title: "Route Assigned",
        description: `Route successfully assigned to ${truck?.driver}. Manifest has been updated.`,
      })
    },
    [toast],
  )

  const handleStopSelect = useCallback(
    (stopId: string) => {
      const stop = stops.find((s) => s.id === stopId) || null
      setSelectedStop(stop)
      setShowStopModal(true)
      if (stop?.notes?.toLowerCase().includes("maintenance")) {
        setShowMaintenanceModal(true)
      }
    },
    [stops],
  )

  const handleReroute = useCallback(() => {
    setShowTrafficModal(false)
    toast({
      title: "Route Updated",
      description: "Alternate route via Oak St bypass has been applied. ETA updated.",
    })
  }, [toast])

  const recalcMetrics = useCallback(() => {
    const totalDistance = Math.max(
      36,
      Math.round(40 + Math.random() * 4 - 2 + stops.filter((s) => s.status !== "completed").length * 0.6),
    )
    const fuel = Math.max(42, Math.round(totalDistance * 1.1))
    const durationHours = (totalDistance / 12).toFixed(1)
    setMetrics({
      distance: totalDistance,
      duration: `${durationHours} hrs`,
      fuelCost: fuel,
    })
  }, [stops])

  const handleStopMove = useCallback(
    (stopId: string, x: number, y: number) => {
      setStops((prev) => {
        const targetIndex = prev.findIndex((s) => s.id === stopId)
        setEtaPreview(`ETA preview: ${computeEta(targetIndex, x, y)}`)
        return prev.map((stop, idx) =>
          stop.id === stopId
            ? {
                ...stop,
                x,
                y,
                eta: computeEta(idx, x, y),
              }
            : stop,
        )
      })
      setHighlightStopId(stopId)
    },
    [computeEta],
  )

  const handleStopDragEnd = useCallback(
    (stopId: string) => {
      setEtaPreview(null)
      setHighlightStopId(stopId)
      setTimeout(() => setHighlightStopId(null), 1200)
      recalcMetrics()
      toast({
        title: "Stop repositioned",
        description: "Snap-to-grid applied and ETA refreshed based on new sequencing.",
      })
    },
    [recalcMetrics, toast],
  )

  const handleEditInstructions = useCallback(() => {
    if (!selectedStop) return
    setInstructionsDraft(selectedStop.notes || "")
    setShowEditModal(true)
  }, [selectedStop])

  const handleSaveInstructions = useCallback(() => {
    if (!selectedStop) return
    setStops((prev) =>
      prev.map((stop) => (stop.id === selectedStop.id ? { ...stop, notes: instructionsDraft } : stop)),
    )
    setShowEditModal(false)
    toast({
      title: "Instructions Updated",
      description: "Driver manifest and stop details refreshed.",
    })
  }, [instructionsDraft, selectedStop, toast])

  const stopContainerData = useMemo(
    () =>
      selectedStop
        ? {
            id: `CNT-${selectedStop.id.padStart(4, "0")}`,
            size: selectedStop.containerSize,
            fillLevel: selectedStop.containerFillLevel ?? 65,
            contaminationRisk: selectedStop.environmentalNotes ? "Moderate — check entry" : "Low — clear",
            lastServiced: "Today, 7:55 AM",
            notes: selectedStop.notes,
          }
        : undefined,
    [selectedStop],
  )

  return (
    <div className="min-h-screen bg-background">
      <SidebarNav />
      <div className="ml-64">
        <TopHeader />
        <main className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Route Planner</h1>
            <p className="text-sm text-muted-foreground">Optimize and assign routes with AI-powered recommendations</p>
          </div>

          {/* Main Content */}
          <div className="grid h-[calc(100vh-180px)] gap-6 lg:grid-cols-[280px_1fr_320px]">
            {/* Left Panel - Truck Selection */}
            <TruckSelector trucks={trucksData} selectedTruck={selectedTruck} onSelect={setSelectedTruck} />

            {/* Center - Map */}
            <RouteMap
              selectedTruck={selectedTruck}
              stops={stops}
              onStopSelect={handleStopSelect}
              onTrafficWarningClick={() => setShowTrafficModal(true)}
              onStopMove={handleStopMove}
              onStopDragEnd={handleStopDragEnd}
              highlightStopId={highlightStopId}
              etaPreview={etaPreview}
            />

            {/* Right Panel - AI Recommendations */}
            <AIRecommendations
              stops={stops}
              metrics={metrics}
              onReoptimize={handleReoptimize}
              onAssign={() => setShowAssignModal(true)}
              isOptimizing={isOptimizing}
            />
          </div>
        </main>
      </div>

      {/* Modals */}
      <OptimizationModal
        open={showOptimizationModal}
        onOpenChange={setShowOptimizationModal}
        isOptimizing={isOptimizing}
        result={optimizationResult}
        onApply={handleApplyOptimization}
        onCancel={() => {
          setShowOptimizationModal(false)
          setOptimizationResult(null)
        }}
      />

      <AssignDriverModal
        open={showAssignModal}
        onOpenChange={setShowAssignModal}
        trucks={trucksData}
        routeId={selectedTruck || "201"}
        onAssign={handleAssignDriver}
      />

      <StopDetailModal
        open={showStopModal}
        onOpenChange={setShowStopModal}
        stop={selectedStop}
        onEditInstructions={handleEditInstructions}
        onNavigate={() => {
          toast({
            title: "Navigation Started",
            description: `Directions to ${selectedStop?.name} opened in maps.`,
          })
        }}
        onViewContainer={() => setShowContainerModal(true)}
        onMaintenanceWarning={() => setShowMaintenanceModal(true)}
      />

      <TrafficAdvisoryModal
        open={showTrafficModal}
        onOpenChange={setShowTrafficModal}
        onReroute={handleReroute}
        onDismiss={() => {
          setShowTrafficModal(false)
          toast({
            title: "Advisory Dismissed",
          description: "You can view traffic alerts from the notifications panel.",
        })
      }}
      />

      <ContainerDetailsModal
        open={showContainerModal}
        onOpenChange={setShowContainerModal}
        data={stopContainerData}
        onRequestSwap={() => {
          toast({
            title: "Swap Requested",
            description: "Container swap added to dispatch queue.",
          })
          setShowContainerModal(false)
        }}
      />

      <MaintenanceWarningModal
        open={showMaintenanceModal}
        onOpenChange={setShowMaintenanceModal}
        issue="Suspicious vibration detected at last stop — axle temperature trending high."
        impact="Potential 10-12 minute delay on next two stops. Recommend reassigning Summit Apartments."
        eta="+12 min projected"
        onConfirm={() => {
          toast({
            title: "Stops Reassigned",
            description: "AI reassigned two stops to truck 334 to avoid maintenance risk.",
          })
          setShowMaintenanceModal(false)
        }}
      />

      {/* Edit Stop Instructions Modal */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Stop Instructions</DialogTitle>
            <DialogDescription>
              Update guidance for drivers. Changes sync instantly to manifests.
            </DialogDescription>
          </DialogHeader>
          <div>
            <Textarea
              value={instructionsDraft}
              onChange={(e) => setInstructionsDraft(e.target.value)}
              rows={4}
              placeholder="Gate codes, safety notes, unloading tips..."
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveInstructions}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
