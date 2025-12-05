"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import {
  AlertTriangle,
  RefreshCw,
  Clock,
  Package,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  Lightbulb,
  TrendingDown,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

interface Alert {
  id: number
  type: string
  title: string
  description: string
  priority: "high" | "medium" | "low" | "critical"
  icon: any
  customer: string | null
  timeDetected: string
  impactSummary: string
  recommendedActions: string[]
  rootCause?: string
  timelineEvents?: { time: string; event: string }[]
  isResolved: boolean
}

const initialAlerts: Alert[] = [
  {
    id: 1,
    type: "inefficient-loop",
    title: "Inefficient loop detected",
    description: "Route 201 has a 4.2mi backtrack on Elm St corridor",
    priority: "high",
    icon: RefreshCw,
    customer: null,
    timeDetected: "8:45 AM",
    impactSummary: "Potential 12 min delay and $8 extra fuel cost",
    recommendedActions: [
      "Re-sequence stops 3 and 4",
      "Use alternate Oak St route",
      "Consider splitting route at midpoint",
    ],
    rootCause: "Construction on Elm St forced detour that wasn't optimized in morning routing",
    timelineEvents: [
      { time: "7:30 AM", event: "Route generated with standard path" },
      { time: "8:15 AM", event: "Road closure detected on Elm St" },
      { time: "8:45 AM", event: "Backtrack pattern identified by AI" },
    ],
    isResolved: false,
  },
  {
    id: 2,
    type: "over-serviced",
    title: "Over-serviced customer",
    description: "Summit Apartments serviced 3x this week vs 1x scheduled",
    priority: "medium",
    icon: Clock,
    customer: "Summit Apartments",
    timeDetected: "Yesterday",
    impactSummary: "Additional $540 in unplanned service costs this month",
    recommendedActions: [
      "Review service agreement",
      "Contact customer about overflow issues",
      "Consider container size upgrade to 30yd",
    ],
    rootCause: "Building renovation generating excess debris beyond normal capacity",
    isResolved: false,
  },
  {
    id: 3,
    type: "idle-container",
    title: "Idle container alert",
    description: "Container CNT-7834 at Riverside Medical unused for 14 days",
    priority: "low",
    icon: Package,
    customer: null,
    timeDetected: "2 days ago",
    impactSummary: "Container could be reallocated to high-demand customer",
    recommendedActions: [
      "Contact customer about service needs",
      "Consider temporary removal",
      "Review billing agreement",
    ],
    isResolved: false,
  },
  {
    id: 4,
    type: "high-wait",
    title: "High wait time detected",
    description: "Tech Park Campus averaging 25min wait vs 10min target",
    priority: "medium",
    icon: RefreshCw,
    customer: null,
    timeDetected: "This morning",
    impactSummary: "Driver productivity reduced by 15% on this route",
    recommendedActions: [
      "Coordinate arrival with site manager",
      "Request dedicated loading area",
      "Adjust service window to 7-8 AM",
    ],
    rootCause: "Security checkpoint delays during peak hours (9-10 AM)",
    isResolved: false,
  },
  {
    id: 5,
    type: "over-serviced",
    title: "Over-serviced customer",
    description: "Metro Build Co. requested 5 extra pickups this month",
    priority: "low",
    icon: Clock,
    customer: "Metro Build Co.",
    timeDetected: "This week",
    impactSummary: "Revenue opportunity — consider premium service tier",
    recommendedActions: [
      "Propose upgraded service plan",
      "Review container sizing to 40yd",
      "Schedule account review meeting",
    ],
    isResolved: false,
  },
]

const priorityStyles = {
  critical: "bg-red-100 text-red-700 border-red-200",
  high: "bg-red-50 text-red-600 border-red-200",
  medium: "bg-amber-50 text-amber-600 border-amber-200",
  low: "bg-gray-100 text-gray-500 border-gray-200",
}

const iconStyles = {
  critical: "text-red-600",
  high: "text-red-500",
  medium: "text-amber-500",
  low: "text-gray-400",
}

interface OperationalAlertsProps {
  selectedCustomer?: string
}

export function OperationalAlerts({ selectedCustomer }: OperationalAlertsProps) {
  const { toast } = useToast()
  const [alerts, setAlerts] = useState(initialAlerts)
  const [expandedAlertId, setExpandedAlertId] = useState<number | null>(null)
  const [resolveModalOpen, setResolveModalOpen] = useState(false)
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null)
  const [resolutionNote, setResolutionNote] = useState("")

  const activeAlerts = alerts.filter(
    (a) => !a.isResolved && (!selectedCustomer || !a.customer || a.customer === selectedCustomer),
  )
  const activeCount = activeAlerts.length

  useEffect(() => {
    if (!selectedCustomer) return
    setExpandedAlertId(null)
    setAlerts((prev) => {
      const existing = prev.find((a) => a.id === 999)
      const updated: Alert = {
        id: 999,
        type: "customer-trend",
        title: `${selectedCustomer} trend check`,
        description: "AI recalculated service frequency and margin risk for this customer.",
        priority: "medium",
        icon: Lightbulb,
        customer: selectedCustomer,
        timeDetected: "Just now",
        impactSummary: "Potential 6% margin erosion if overflow continues for next 2 weeks.",
        recommendedActions: ["Review frequency", "Propose size upgrade", "Add overflow surcharge"],
        isResolved: false,
      }
      if (existing) {
        return prev.map((a) => (a.id === 999 ? updated : a))
      }
      return [updated, ...prev]
    })
  }, [selectedCustomer])

  const handleExpandAlert = (alertId: number) => {
    setExpandedAlertId(expandedAlertId === alertId ? null : alertId)
  }

  const handleResolveClick = (alert: Alert) => {
    setSelectedAlert(alert)
    setResolutionNote("")
    setResolveModalOpen(true)
  }

  const handleConfirmResolve = () => {
    if (!selectedAlert) return

    setAlerts((prev) => prev.map((a) => (a.id === selectedAlert.id ? { ...a, isResolved: true } : a)))

    setResolveModalOpen(false)
    toast({
      title: "Alert Resolved",
      description: `"${selectedAlert.title}" has been marked as resolved.`,
    })
  }

  const handleTakeAction = (alert: Alert, action: string) => {
    toast({
      title: "Action Initiated",
      description: `${action} — tracking in progress.`,
    })
  }

  return (
    <>
      <Card className="border border-border/40 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            <CardTitle className="text-lg font-semibold">Operational Alerts</CardTitle>
          </div>
          <Badge
            variant="outline"
            className={activeCount > 0 ? "bg-red-50 text-red-600 border-red-200" : "bg-accent/10 text-accent"}
          >
            {activeCount} active
          </Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          {activeAlerts.length === 0 ? (
            <div className="text-center py-8">
              <CheckCircle2 className="h-12 w-12 mx-auto text-accent mb-3" />
              <p className="font-medium">All Clear</p>
              <p className="text-sm text-muted-foreground">No active operational alerts</p>
            </div>
          ) : (
            activeAlerts.map((alert) => {
              const Icon = alert.icon
              const isExpanded = expandedAlertId === alert.id

              return (
                <div
                  key={alert.id}
                  className={cn(
                    "rounded-lg border border-border/40 transition-all",
                    isExpanded && "ring-1 ring-primary/20",
                  )}
                >
                  {/* Alert header - clickable to expand */}
                  <button
                    onClick={() => handleExpandAlert(alert.id)}
                    className="w-full flex items-center justify-between p-4 hover:bg-muted/30 transition-colors text-left"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 ${iconStyles[alert.priority]}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-medium text-foreground">{alert.title}</p>
                        <p className="text-sm text-muted-foreground">{alert.description}</p>
                        {alert.customer && (
                          <Badge variant="outline" className="mt-1 text-xs font-normal">
                            {alert.customer}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className={`text-xs ${priorityStyles[alert.priority]}`}>
                        {alert.priority}
                      </Badge>
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                  </button>

                  {/* Expanded content */}
                  {isExpanded && (
                    <div className="px-4 pb-4 pt-0 border-t border-border/40 animate-in slide-in-from-top-2 duration-200">
                      <div className="space-y-4 pt-4">
                        {/* Impact summary */}
                        <div className="flex items-start gap-2 rounded-lg bg-amber-50 border border-amber-200 p-3">
                          <TrendingDown className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                          <div>
                            <span className="text-xs font-medium text-amber-800">Impact</span>
                            <p className="text-sm text-amber-700">{alert.impactSummary}</p>
                          </div>
                        </div>

                        {/* Root cause */}
                        {alert.rootCause && (
                          <div className="rounded-lg border bg-muted/30 p-3">
                            <span className="text-xs font-medium text-muted-foreground">Root Cause</span>
                            <p className="text-sm mt-1">{alert.rootCause}</p>
                          </div>
                        )}

                        {/* Timeline */}
                        {alert.timelineEvents && (
                          <div className="rounded-lg border bg-muted/30 p-3">
                            <span className="text-xs font-medium text-muted-foreground">Timeline</span>
                            <div className="mt-2 space-y-2">
                              {alert.timelineEvents.map((event, i) => (
                                <div key={i} className="flex items-start gap-2 text-sm">
                                  <span className="text-xs text-muted-foreground w-16 shrink-0">{event.time}</span>
                                  <span>{event.event}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Recommended actions */}
                        <div className="rounded-lg border border-accent/20 bg-accent/5 p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="h-4 w-4 text-accent" />
                            <span className="text-xs font-medium">Recommended Actions</span>
                          </div>
                          <div className="space-y-2">
                            {alert.recommendedActions.map((action, i) => (
                              <div key={i} className="flex items-center justify-between">
                                <span className="text-sm">{action}</span>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-7 text-xs text-accent hover:text-accent"
                                  onClick={() => handleTakeAction(alert, action)}
                                >
                                  Apply
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center justify-between pt-2">
                          <span className="text-xs text-muted-foreground">Detected: {alert.timeDetected}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-accent hover:text-accent bg-transparent"
                            onClick={() => handleResolveClick(alert)}
                          >
                            <CheckCircle2 className="h-4 w-4 mr-1" />
                            Mark as Resolved
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })
          )}

          {activeAlerts.length > 0 && (
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              View All Alerts
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Resolve Alert Modal */}
      <Dialog open={resolveModalOpen} onOpenChange={setResolveModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-accent" />
              Resolve Alert
            </DialogTitle>
            <DialogDescription>Mark this alert as resolved and add any notes.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="rounded-lg border bg-muted/30 p-3">
              <p className="font-medium text-sm">{selectedAlert?.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{selectedAlert?.description}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Resolution Notes (optional)</label>
              <Textarea
                value={resolutionNote}
                onChange={(e) => setResolutionNote(e.target.value)}
                placeholder="Describe what was done to resolve this alert..."
                className="mt-1"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setResolveModalOpen(false)}>
              Cancel
            </Button>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleConfirmResolve}>
              <CheckCircle2 className="h-4 w-4 mr-1" />
              Confirm Resolved
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
