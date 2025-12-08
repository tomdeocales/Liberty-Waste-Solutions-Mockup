"use client"

import { useState } from "react"
import { SidebarNav } from "@/components/sidebar-nav"
import { TopHeader } from "@/components/top-header"
import { RequestsTable } from "@/components/requests/requests-table"
import { AuthGate } from "@/components/auth/auth-gate"

export default function RequestsPage() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <AuthGate>
      <div className="min-h-screen bg-background">
        <SidebarNav mobileOpen={mobileNavOpen} onMobileClose={() => setMobileNavOpen(false)} />
        <div className="lg:ml-64 transition-[margin] duration-300">
          <TopHeader onMenuToggle={() => setMobileNavOpen(true)} />
          <main className="p-4 lg:p-6">
            {/* Page Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Service Requests</h1>
              <p className="text-sm text-muted-foreground">Manage new pickup requests and assign them to routes</p>
            </div>

            <RequestsTable />
          </main>
        </div>
      </div>
    </AuthGate>
  )
}
