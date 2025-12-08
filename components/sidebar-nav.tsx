"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Map, FileText, ClipboardList, Users, Truck, Settings, LogOut } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/routes", label: "Route Planner", icon: Map },
  { href: "/manifests", label: "Driver Manifests", icon: FileText },
  { href: "/requests", label: "Service Requests", icon: ClipboardList },
  { href: "/customers", label: "Customer Insights", icon: Users },
]

interface SidebarNavProps {
  mobileOpen?: boolean
  onMobileClose?: () => void
}

export function SidebarNav({ mobileOpen = false, onMobileClose }: SidebarNavProps = {}) {
  const pathname = usePathname()
  const router = useRouter()
  const { logout } = useAuth()
  const [collapsed, setCollapsed] = useState(false)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/30 backdrop-blur-sm lg:hidden"
          role="presentation"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-screen bg-sidebar text-sidebar-foreground transition-all duration-300 ease-in-out transform",
          collapsed ? "lg:w-16 w-64" : "w-64",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
          "shadow-xl lg:shadow-none",
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent transition-transform hover:scale-105">
              <Truck className="h-5 w-5 text-accent-foreground" />
            </div>
            <div
              className={cn(
                "flex flex-col overflow-hidden transition-all duration-300",
                collapsed ? "w-0 opacity-0" : "w-auto opacity-100",
              )}
            >
              <span className="text-sm font-semibold leading-tight whitespace-nowrap">Liberty Waste</span>
              <span className="text-xs text-sidebar-foreground/70 whitespace-nowrap">Solutions</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-2 py-4">
            {navItems.map((item, index) => {
              const isActive = pathname === item.href
              const isHovered = hoveredItem === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setHoveredItem(item.href)}
                  onMouseLeave={() => setHoveredItem(null)}
                  onClick={() => {
                    if (onMobileClose) onMobileClose()
                  }}
                  className={cn(
                    "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-primary"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                  )}
                  style={{
                    animationDelay: `${index * 50}ms`,
                  }}
                >
                  <item.icon
                    className={cn(
                      "h-5 w-5 shrink-0 transition-transform duration-200",
                      (isActive || isHovered) && "scale-110",
                    )}
                  />
                  <span
                    className={cn(
                      "overflow-hidden transition-all duration-300 whitespace-nowrap",
                      collapsed ? "w-0 opacity-0" : "w-auto opacity-100",
                    )}
                  >
                    {item.label}
                  </span>
                  {/* Active indicator */}
                  {isActive && (
                    <span
                      className={cn(
                        "absolute left-0 h-8 w-1 rounded-r-full bg-sidebar-primary transition-all",
                        collapsed ? "opacity-100" : "opacity-0",
                      )}
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="border-t border-sidebar-border p-2">
            <div className="flex items-center gap-2">
              <Link
                href="/settings"
                className={cn(
                  "group flex flex-1 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 hover:bg-sidebar-accent",
                  pathname === "/settings"
                    ? "bg-sidebar-accent text-sidebar-primary"
                    : "text-sidebar-foreground/70 hover:text-sidebar-foreground",
                )}
              >
                <Settings
                  className={cn(
                    "h-5 w-5 shrink-0 transition-transform duration-300 group-hover:rotate-90",
                    pathname === "/settings" && "text-sidebar-primary",
                  )}
                />
                <span
                  className={cn(
                    "overflow-hidden transition-all duration-300 whitespace-nowrap",
                    collapsed ? "w-0 opacity-0" : "w-auto opacity-100",
                  )}
              >
                Settings
              </span>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-accent/40 text-sidebar-foreground transition hover:bg-sidebar-accent hover:text-white"
              title="Log out"
              onClick={() => {
                logout()
                if (onMobileClose) onMobileClose()
                router.replace("/login")
              }}
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
          </div>
        </div>
      </aside>
    </>
  )
}
