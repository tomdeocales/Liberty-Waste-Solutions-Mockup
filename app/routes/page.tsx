"use client"

import { useState, useCallback } from "react"
import { SidebarNav } from "@/components/sidebar-nav"
import { TopHeader } from "@/components/top-header"
import { TruckSelector } from "@/components/routes/truck-selector"
import { RouteMap } from "@/components/routes/route-map"
import { AIRecommendations } from "@/components/routes/ai-recommendations"
import { OptimizationModal } from "@/components/modals/optimization-modal"
import { AssignDriverModal } from "@/components/modals/assign-driver-modal"
import { StopDetailModal } from "@/components/modals/stop-detail-modal"
import { TrafficAdvisoryModal } from "@/components/modals/traffic-advisory-modal"
import { trucksData, stopsData, simulateOptimization, type OptimizationResult, type StopData } from "@/lib/mock-data"
import { useToast } from "@/hooks/use-toast"

export default function RoutePlannerPage() {
  const { toast } = useToast()
  const [selectedTruck, setSelectedTruck] = useState<string | null>("201")
  const [stops, setStops] = useState(stopsData)
  const [selectedStop, setSelectedStop] = useState<StopData | null>(null)

  // Modal states
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [optimizationResult, setOptimizationResult] = useState<OptimizationResult | null>(null)
  const [showOptimizationModal, setShowOptimizationModal] = useState(false)
  const [showAssignModal, setShowAssignModal] = useState(false)
  const [showStopModal, setShowStopModal] = useState(false)
  const [showTrafficModal, setShowTrafficModal] = useState(false)

  // Metrics state
  const [metrics, setMetrics] = useState({
    distance: 42,
    duration: "3.5 hrs",
    fuelCost: 48,
  })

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

    // Shuffle stops to simulate re-optimization
    const optimized = [...stops].sort(() => Math.random() - 0.5)
    const reoptimized = optimized.map((stop, i) => ({
      ...stop,
      x: 20 + i * 15,
      y: 25 + (i % 2 === 0 ? 10 : 30),
      eta: `${8 + Math.floor(i * 0.75)}:${String((i * 15) % 60).padStart(2, "0")} AM`,
    }))

    setStops(reoptimized)
    setMetrics({
      distance: optimizationResult.newDistance,
      duration: optimizationResult.newDuration,
      fuelCost: optimizationResult.newFuel,
    })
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

  const handleStopSelect = useCallback((stopId: string) => {
    const stop = stopsData.find((s) => s.id === stopId) || null
    setSelectedStop(stop)
    setShowStopModal(true)
  }, [])

  const handleReroute = useCallback(() => {
    setShowTrafficModal(false)
    toast({
      title: "Route Updated",
      description: "Alternate route via Oak St bypass has been applied. ETA updated.",
    })
  }, [toast])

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
        onEditInstructions={() => {
          setShowStopModal(false)
          toast({
            title: "Edit Mode",
            description: "Stop instructions editor opened.",
          })
        }}
        onNavigate={() => {
          toast({
            title: "Navigation Started",
            description: `Directions to ${selectedStop?.name} opened in maps.`,
          })
        }}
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
    </div>
  )
}
