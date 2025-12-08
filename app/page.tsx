"use client"

import { useState } from "react"
import { SidebarNav } from "@/components/sidebar-nav"
import { TopHeader } from "@/components/top-header"
import { KpiCard } from "@/components/dashboard/kpi-card"
import { EfficiencyChart } from "@/components/dashboard/efficiency-chart"
import { DeploymentsChart } from "@/components/dashboard/deployments-chart"
import { FuelChart } from "@/components/dashboard/fuel-chart"
import { MapWidget } from "@/components/dashboard/map-widget"
import { TrucksTable } from "@/components/dashboard/trucks-table"
import { Route, Truck, Package, Fuel, Clock } from "lucide-react"
import { AuthGate } from "@/components/auth/auth-gate"

export default function DashboardPage() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <AuthGate>
      <div className="min-h-screen bg-background">
        <SidebarNav mobileOpen={mobileNavOpen} onMobileClose={() => setMobileNavOpen(false)} />
        <div className="lg:ml-64 transition-[margin] duration-300">
          <TopHeader onMenuToggle={() => setMobileNavOpen(true)} />
          <main className="p-4 lg:p-6 page-enter">
            {/* Page Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Dashboard Overview</h1>
              <p className="text-sm text-muted-foreground">
                Real-time insights for route optimization and dispatch management
              </p>
            </div>

            {/* KPI Cards - with stagger animation */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 stagger-in">
              <KpiCard
                title="Total Routes Today"
                value="12"
                change="+2 from yesterday"
                changeType="positive"
                icon={Route}
              />
              <KpiCard title="Active Trucks" value="4" change="2 en route" changeType="neutral" icon={Truck} />
              <KpiCard
                title="Unassigned Pickups"
                value="7"
                change="-3 from yesterday"
                changeType="positive"
                icon={Package}
              />
              <KpiCard
                title="Fuel Cost Estimate"
                value="$2,340"
                change="+5% this week"
                changeType="negative"
                icon={Fuel}
              />
              <KpiCard
                title="Avg Route Duration"
                value="4.2 hrs"
                change="-12 min optimized"
                changeType="positive"
                icon={Clock}
              />
            </div>

            {/* Charts Row - with stagger */}
            <div className="mb-6 grid gap-6 lg:grid-cols-3 stagger-in">
              <EfficiencyChart />
              <DeploymentsChart />
              <FuelChart />
            </div>

            {/* Map and Table Row */}
            <div className="grid gap-6 lg:grid-cols-2 stagger-in">
              <MapWidget />
              <TrucksTable />
            </div>
          </main>
        </div>
      </div>
    </AuthGate>
  )
}
