"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  MapPin,
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Phone,
  User,
  Clock,
  Package,
  Calendar,
  FileText,
  Edit,
  Sparkles,
} from "lucide-react"
import type { Customer } from "./customer-list"
import { cn } from "@/lib/utils"

interface CustomerDetailProps {
  customer: Customer
}

export function CustomerDetail({ customer }: CustomerDetailProps) {
  const priorityColors = {
    high: "bg-red-100 text-red-700 border-red-200",
    medium: "bg-amber-100 text-amber-700 border-amber-200",
    low: "bg-green-100 text-green-700 border-green-200",
  }

  const getMarginColor = (margin: number) => {
    if (margin >= 40) return "text-accent"
    if (margin >= 30) return "text-accent"
    if (margin >= 25) return "text-amber-500"
    return "text-red-500"
  }

  const getAIInsight = () => {
    if (customer.marginTrend === "down" && customer.marginChange < -3) {
      return {
        type: "warning",
        text: `Margin declining ${Math.abs(customer.marginChange)}% — consider reviewing service frequency or container sizing.`,
      }
    }
    if (customer.avgFillLevel > 80) {
      return {
        type: "suggestion",
        text: `Avg fill level at ${customer.avgFillLevel}% — customer may benefit from more frequent service or larger container.`,
      }
    }
    if (customer.marginTrend === "up") {
      return {
        type: "positive",
        text: `Strong performance — margin improved ${customer.marginChange}% this period. Consider for premium tier.`,
      }
    }
    return null
  }

  const aiInsight = getAIInsight()

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">{customer.name}</h2>
          <p className="text-sm text-muted-foreground">
            {customer.type} • {customer.containerSize} • {customer.category}
          </p>
          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <User className="h-3 w-3" />
              {customer.contactPerson}
            </span>
            <span className="flex items-center gap-1">
              <Phone className="h-3 w-3" />
              {customer.contactPhone}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className={cn("capitalize", priorityColors[customer.priority])}>
            {customer.priority} Priority
          </Badge>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent">
                  <Edit className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Edit Customer</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4 text-center">
            <MapPin className="h-5 w-5 mx-auto text-muted-foreground mb-2" />
            <p className="text-2xl font-bold">{customer.avgHaulDistance} mi</p>
            <p className="text-xs text-muted-foreground">Avg Haul Distance</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-4 text-center">
            <DollarSign className="h-5 w-5 mx-auto text-muted-foreground mb-2" />
            <p className="text-2xl font-bold">${customer.costPerService}</p>
            <p className="text-xs text-muted-foreground">Cost per Service</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-4 text-center">
            {customer.marginTrend === "up" ? (
              <TrendingUp className="h-5 w-5 mx-auto text-accent mb-2" />
            ) : customer.marginTrend === "down" ? (
              <TrendingDown className="h-5 w-5 mx-auto text-red-500 mb-2" />
            ) : (
              <TrendingUp className="h-5 w-5 mx-auto text-muted-foreground mb-2" />
            )}
            <div className="flex items-center justify-center gap-1">
              <p className={cn("text-2xl font-bold", getMarginColor(customer.margin))}>{customer.margin}%</p>
              {customer.marginChange !== 0 && (
                <span className={cn("text-xs", customer.marginChange > 0 ? "text-accent" : "text-red-500")}>
                  {customer.marginChange > 0 ? "+" : ""}
                  {customer.marginChange}%
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground">Margin per Customer</p>
          </CardContent>
        </Card>
      </div>

      {/* Alert banner */}
      {customer.alert && (
        <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
          <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
          <span className="text-sm text-amber-800 flex-1">{customer.alert}</span>
          <Button variant="ghost" size="sm" className="text-amber-700 hover:text-amber-900 hover:bg-amber-100">
            View Details
          </Button>
        </div>
      )}

      {/* AI Insight */}
      {aiInsight && (
        <div
          className={cn(
            "flex items-start gap-2 rounded-lg border px-4 py-3",
            aiInsight.type === "warning" && "border-amber-200 bg-amber-50",
            aiInsight.type === "suggestion" && "border-blue-200 bg-blue-50",
            aiInsight.type === "positive" && "border-accent/20 bg-accent/5",
          )}
        >
          <Sparkles
            className={cn(
              "h-4 w-4 shrink-0 mt-0.5",
              aiInsight.type === "warning" && "text-amber-600",
              aiInsight.type === "suggestion" && "text-blue-600",
              aiInsight.type === "positive" && "text-accent",
            )}
          />
          <div className="flex-1">
            <span className="text-xs font-medium">AI Insight</span>
            <p
              className={cn(
                "text-sm",
                aiInsight.type === "warning" && "text-amber-800",
                aiInsight.type === "suggestion" && "text-blue-800",
                aiInsight.type === "positive" && "text-foreground",
              )}
            >
              {aiInsight.text}
            </p>
          </div>
        </div>
      )}

      {/* Additional details row */}
      <div className="grid grid-cols-4 gap-3">
        <div className="rounded-lg border bg-secondary/30 p-3 text-center">
          <Package className="h-4 w-4 mx-auto text-muted-foreground mb-1" />
          <p className="font-medium text-sm">{customer.avgFillLevel}%</p>
          <p className="text-xs text-muted-foreground">Avg Fill</p>
        </div>
        <div className="rounded-lg border bg-secondary/30 p-3 text-center">
          <Clock className="h-4 w-4 mx-auto text-muted-foreground mb-1" />
          <p className="font-medium text-sm">{customer.avgTimeOnSite}</p>
          <p className="text-xs text-muted-foreground">Time on Site</p>
        </div>
        <div className="rounded-lg border bg-secondary/30 p-3 text-center">
          <Calendar className="h-4 w-4 mx-auto text-muted-foreground mb-1" />
          <p className="font-medium text-sm">{customer.serviceFrequency}</p>
          <p className="text-xs text-muted-foreground">Frequency</p>
        </div>
        <div className="rounded-lg border bg-secondary/30 p-3 text-center">
          <DollarSign className="h-4 w-4 mx-auto text-muted-foreground mb-1" />
          <p className="font-medium text-sm">${(customer.totalRevenue / 1000).toFixed(1)}k</p>
          <p className="text-xs text-muted-foreground">YTD Revenue</p>
        </div>
      </div>

      {/* Issue history */}
      {customer.issueHistory.length > 0 && (
        <div className="rounded-lg border p-3">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Recent Issues ({customer.issueHistory.length})</span>
          </div>
          <ul className="space-y-1">
            {customer.issueHistory.map((issue, i) => (
              <li key={i} className="text-xs text-muted-foreground flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-muted-foreground" />
                {issue}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
