"use client"

import { useState } from "react"
import { SidebarNav } from "@/components/sidebar-nav"
import { TopHeader } from "@/components/top-header"
import { CustomerList, customers, type Customer } from "@/components/customers/customer-list"
import { CustomerDetail } from "@/components/customers/customer-detail"
import { MarginDistributionChart } from "@/components/customers/margin-distribution-chart"
import { DriverTimeChart } from "@/components/customers/driver-time-chart"
import { ServiceFrequencyChart } from "@/components/customers/service-frequency-chart"
import { OperationalAlerts } from "@/components/customers/operational-alerts"

export default function CustomersPage() {
  const [selectedCustomer, setSelectedCustomer] = useState<Customer>(customers[1])

  return (
    <div className="min-h-screen bg-background">
      <SidebarNav />
      <div className="ml-64">
        <TopHeader />
        <main className="p-6">
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-[320px_1fr] gap-6">
              {/* Left: Customer List */}
              <CustomerList selectedId={selectedCustomer.id} onSelect={setSelectedCustomer} />

              {/* Right: Customer Details */}
              <div className="space-y-4">
                <CustomerDetail customer={selectedCustomer} />

                {/* Charts row */}
                <div className="grid grid-cols-2 gap-4">
                  <MarginDistributionChart customerId={selectedCustomer.id} />
                  <DriverTimeChart customerId={selectedCustomer.id} />
                </div>

                {/* Heatmap full width */}
                <ServiceFrequencyChart customerId={selectedCustomer.id} />
              </div>
            </div>

            <OperationalAlerts />
          </div>
        </main>
      </div>
    </div>
  )
}
