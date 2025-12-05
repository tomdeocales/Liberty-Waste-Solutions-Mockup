import { SidebarNav } from "@/components/sidebar-nav"
import { TopHeader } from "@/components/top-header"
import { RequestsTable } from "@/components/requests/requests-table"

export default function RequestsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SidebarNav />
      <div className="ml-64">
        <TopHeader />
        <main className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Service Requests</h1>
            <p className="text-sm text-muted-foreground">Manage new pickup requests and assign them to routes</p>
          </div>

          <RequestsTable />
        </main>
      </div>
    </div>
  )
}
