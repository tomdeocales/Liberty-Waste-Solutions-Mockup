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
import { CustomerNoteModal } from "@/components/modals/system-modals"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { AuthGate } from "@/components/auth/auth-gate"

export default function CustomersPage() {
  const [selectedCustomer, setSelectedCustomer] = useState<Customer>(customers[1])
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [noteModalOpen, setNoteModalOpen] = useState(false)
  const [noteDraft, setNoteDraft] = useState("")
  const { toast } = useToast()

  return (
    <AuthGate>
      <div className="min-h-screen bg-background">
        <SidebarNav mobileOpen={mobileNavOpen} onMobileClose={() => setMobileNavOpen(false)} />
        <div className="lg:ml-64 transition-[margin] duration-300">
          <TopHeader onMenuToggle={() => setMobileNavOpen(true)} />
          <main className="p-4 lg:p-6">
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
                {/* Left: Customer List */}
                <CustomerList selectedId={selectedCustomer.id} onSelect={setSelectedCustomer} />

                {/* Right: Customer Details */}
                <div className="space-y-4">
                  <CustomerDetail customer={selectedCustomer} />
                  <div className="flex justify-end">
                    <Button variant="outline" size="sm" onClick={() => setNoteModalOpen(true)}>
                      Add Customer Note
                    </Button>
                  </div>

                  {/* Charts row */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
    </AuthGate>
  )
}
