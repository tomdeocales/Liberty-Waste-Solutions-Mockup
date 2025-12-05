import { SidebarNav } from "@/components/sidebar-nav"
import { TopHeader } from "@/components/top-header"
import { ManifestViewer } from "@/components/manifests/manifest-viewer"

export default function ManifestsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SidebarNav />
      <div className="ml-64">
        <TopHeader />
        <main className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Driver Manifests</h1>
            <p className="text-sm text-muted-foreground">
              View stop sequences, download manifests, and send updates to drivers
            </p>
          </div>

          <ManifestViewer />
        </main>
      </div>
    </div>
  )
}
