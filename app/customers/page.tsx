"use client"

import { useMemo, useState } from "react"
import { SidebarNav } from "@/components/sidebar-nav"
import { TopHeader } from "@/components/top-header"
import { CustomerList, customers, type Customer } from "@/components/customers/customer-list"
import { CustomerDetail } from "@/components/customers/customer-detail"
import { MarginDistributionChart } from "@/components/customers/margin-distribution-chart"
import { DriverTimeChart } from "@/components/customers/driver-time-chart"
import { ServiceFrequencyChart } from "@/components/customers/service-frequency-chart"
import { OperationalAlerts } from "@/components/customers/operational-alerts"
import { CustomerNoteModal } from "@/components/modals/system-modals"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

export default function CustomersPage() {
  const [selectedCustomer, setSelectedCustomer] = useState<Customer>(customers[1])
  const [noteModalOpen, setNoteModalOpen] = useState(false)
  const [noteDraft, setNoteDraft] = useState("")
  const { toast } = useToast()

  const derived = useMemo(() => {
    const factor = selectedCustomer.margin / 50
    const marginData = [
      { range: "0-20%", count: Math.max(1, Math.round(2 * factor)) },
      { range: "20-30%", count: Math.max(1, Math.round(4 * factor + 2)) },
      { range: "30-40%", count: Math.max(1, Math.round(6 * factor + 3)) },
      { range: "40-50%", count: Math.max(1, Math.round(3 * factor + 2)) },
      { range: "50%+", count: Math.max(1, Math.round(2 * factor)) },
    ]

    const driverAllocation = [
      { name: "Driving", value: Math.min(55, 40 + selectedCustomer.avgHaulDistance), color: "oklch(0.65 0.2 145)" },
      { name: "Loading", value: Math.min(30, 18 + selectedCustomer.avgFillLevel / 4), color: "oklch(0.7 0.15 200)" },
      { name: "Waiting", value: Math.max(8, 20 - selectedCustomer.margin), color: "oklch(0.8 0.12 85)" },
      { name: "Admin", value: 100, color: "oklch(0.5 0.02 245)" },
    ]
    // Normalize to 100
    const total = driverAllocation.reduce((acc, cur) => acc + cur.value, 0)
    const normalized = driverAllocation.map((d) => ({ ...d, value: Math.round((d.value / total) * 100) }))

    const heatmap = ["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => {
      const base = (selectedCustomer.serviceFrequency || "2x weekly").includes("3")
        ? [4, 3, 5, 4]
        : [3, 2, 4, 3]
      const offset = (selectedCustomer.id.charCodeAt(0) + i) % 2
      return { day, weeks: base.map((v) => Math.max(1, Math.min(5, v + offset))) }
    })

    return { marginData, driverAllocation: normalized, heatmap }
  }, [selectedCustomer])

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
                <CustomerDetail key={selectedCustomer.id} customer={selectedCustomer} />
                <div className="flex justify-end">
                  <Button variant="outline" size="sm" onClick={() => setNoteModalOpen(true)}>
                    Add Customer Note
                  </Button>
                </div>

                {/* Charts row */}
                <div className="grid grid-cols-2 gap-4">
                  <MarginDistributionChart data={derived.marginData} />
                  <DriverTimeChart data={derived.driverAllocation} />
                </div>

                {/* Heatmap full width */}
                <ServiceFrequencyChart data={derived.heatmap} />
              </div>
            </div>

            <OperationalAlerts selectedCustomer={selectedCustomer.name} />
          </div>
        </main>
      </div>

      <CustomerNoteModal
        open={noteModalOpen}
        onOpenChange={setNoteModalOpen}
        customerName={selectedCustomer.name}
        note={noteDraft}
        onNoteChange={setNoteDraft}
        onSave={() => {
          toast({
            title: "Note Saved",
            description: `Added note for ${selectedCustomer.name}.`,
          })
          setNoteModalOpen(false)
          setNoteDraft("")
        }}
      />
    </div>
  )
}
