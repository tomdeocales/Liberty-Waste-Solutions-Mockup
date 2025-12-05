"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, ChevronRight, TrendingUp, TrendingDown, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"

export interface Customer {
  id: string
  name: string
  containerSize: string
  type: string
  margin: number
  pricePerService: number
  priority: "high" | "medium" | "low"
  avgHaulDistance: number
  costPerService: number
  alert?: string
  category: "Commercial" | "Industrial" | "Residential" | "Municipal"
  avgFillLevel: number
  avgTimeOnSite: string
  preferredWindow: string
  contactPerson: string
  contactPhone: string
  issueHistory: string[]
  marginTrend: "up" | "down" | "stable"
  marginChange: number
  serviceFrequency: string
  totalRevenue: number
  lastService: string
}

export const customers: Customer[] = [
  {
    id: "1",
    name: "Metro Build Co.",
    containerSize: "30yd",
    type: "Construction debris",
    margin: 32,
    pricePerService: 245,
    priority: "high",
    avgHaulDistance: 12.4,
    costPerService: 166,
    category: "Commercial",
    avgFillLevel: 78,
    avgTimeOnSite: "12 min",
    preferredWindow: "Before 11:00 AM",
    contactPerson: "Tom Wilson",
    contactPhone: "(555) 123-4567",
    issueHistory: ["Late pickup on 11/15", "Container damage reported 10/22"],
    marginTrend: "up",
    marginChange: 3,
    serviceFrequency: "2x weekly",
    totalRevenue: 12600,
    lastService: "Today, 8:28 AM",
  },
  {
    id: "2",
    name: "Summit Apartments",
    containerSize: "20yd",
    type: "Residential",
    margin: 28,
    pricePerService: 180,
    priority: "medium",
    avgHaulDistance: 8.2,
    costPerService: 130,
    alert: "Overflow issue reported",
    category: "Residential",
    avgFillLevel: 85,
    avgTimeOnSite: "8 min",
    preferredWindow: "Morning only",
    contactPerson: "Lisa Chen",
    contactPhone: "(555) 234-5678",
    issueHistory: [],
    marginTrend: "down",
    marginChange: -2,
    serviceFrequency: "1x weekly",
    totalRevenue: 4320,
    lastService: "Yesterday",
  },
  {
    id: "3",
    name: "Liberty Hardware Supply",
    containerSize: "10yd",
    type: "Commercial",
    margin: 45,
    pricePerService: 120,
    priority: "low",
    avgHaulDistance: 6.5,
    costPerService: 66,
    category: "Commercial",
    avgFillLevel: 55,
    avgTimeOnSite: "6 min",
    preferredWindow: "Any time",
    contactPerson: "Bob Martinez",
    contactPhone: "(555) 345-6789",
    issueHistory: [],
    marginTrend: "stable",
    marginChange: 0,
    serviceFrequency: "1x weekly",
    totalRevenue: 2880,
    lastService: "2 days ago",
  },
  {
    id: "4",
    name: "GreenWorks Landscaping",
    containerSize: "40yd",
    type: "Green waste",
    margin: 22,
    pricePerService: 320,
    priority: "medium",
    avgHaulDistance: 15.8,
    costPerService: 250,
    category: "Commercial",
    avgFillLevel: 88,
    avgTimeOnSite: "15 min",
    preferredWindow: "Afternoon",
    contactPerson: "Dave Green",
    contactPhone: "(555) 456-7890",
    issueHistory: ["Heavy load complaint 11/01"],
    marginTrend: "down",
    marginChange: -5,
    serviceFrequency: "3x weekly",
    totalRevenue: 15360,
    lastService: "Today, 10:45 AM",
  },
  {
    id: "5",
    name: "East River Mall",
    containerSize: "20yd",
    type: "Commercial",
    margin: 38,
    pricePerService: 195,
    priority: "low",
    avgHaulDistance: 9.1,
    costPerService: 121,
    category: "Commercial",
    avgFillLevel: 72,
    avgTimeOnSite: "10 min",
    preferredWindow: "Before 10:00 AM",
    contactPerson: "Susan Park",
    contactPhone: "(555) 567-8901",
    issueHistory: [],
    marginTrend: "up",
    marginChange: 4,
    serviceFrequency: "2x weekly",
    totalRevenue: 9360,
    lastService: "Yesterday",
  },
  {
    id: "6",
    name: "Riverside Medical",
    containerSize: "15yd",
    type: "Medical waste",
    margin: 52,
    pricePerService: 280,
    priority: "high",
    avgHaulDistance: 7.3,
    costPerService: 134,
    category: "Commercial",
    avgFillLevel: 62,
    avgTimeOnSite: "8 min",
    preferredWindow: "Before 9:00 AM",
    contactPerson: "Dr. Sarah Kim",
    contactPhone: "(555) 678-9012",
    issueHistory: [],
    marginTrend: "stable",
    marginChange: 0,
    serviceFrequency: "1x weekly",
    totalRevenue: 6720,
    lastService: "3 days ago",
  },
]

interface CustomerListProps {
  selectedId: string
  onSelect: (customer: Customer) => void
}

export function CustomerList({ selectedId, onSelect }: CustomerListProps) {
  const [search, setSearch] = useState("")

  const filteredCustomers = customers.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))

  const getMarginColor = (margin: number) => {
    if (margin >= 40) return "text-accent"
    if (margin >= 30) return "text-accent"
    if (margin >= 25) return "text-amber-500"
    return "text-red-500"
  }

  return (
    <Card className="h-full border-0 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">Customers</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search customers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-muted/30 border-0"
          />
        </div>

        <div className="space-y-2 max-h-[calc(100vh-280px)] overflow-y-auto pr-1">
          {filteredCustomers.map((customer) => (
            <button
              key={customer.id}
              onClick={() => onSelect(customer)}
              className={cn(
                "w-full text-left rounded-lg border p-3 transition-all hover:bg-muted/50",
                selectedId === customer.id
                  ? "border-l-4 border-l-primary border-t-border border-r-border border-b-border bg-muted/30"
                  : "border-border",
              )}
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-sm truncate">{customer.name}</h4>
                    {customer.alert && <AlertTriangle className="h-3 w-3 text-amber-500 shrink-0" />}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {customer.containerSize} • {customer.type}
                  </p>
                  <div className="flex items-center gap-3 text-xs">
                    <span className={cn("font-medium flex items-center gap-1", getMarginColor(customer.margin))}>
                      {customer.margin}% margin
                      {customer.marginTrend === "up" && <TrendingUp className="h-3 w-3 text-accent" />}
                      {customer.marginTrend === "down" && <TrendingDown className="h-3 w-3 text-red-500" />}
                    </span>
                    <span className="text-muted-foreground">${customer.pricePerService}/service</span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0 mt-1" />
              </div>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
