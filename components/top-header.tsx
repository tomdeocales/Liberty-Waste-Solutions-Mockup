"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Bell, Search, User, Send, Sparkles, AlertTriangle, Clock, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/hooks/use-auth"
import { useRouter } from "next/navigation"

interface TopHeaderProps {
  onMenuToggle?: () => void
}

export function TopHeader({ onMenuToggle }: TopHeaderProps) {
  const { toast } = useToast()
  const { logout } = useAuth()
  const router = useRouter()
  const [notificationOpen, setNotificationOpen] = useState(false)
  const [subject, setSubject] = useState("Traffic advisory: Elm St closure")
  const [message, setMessage] = useState(
    "AI suggests rerouting trucks 201/334 via Oak St to avoid a 12 min delay. Confirm to notify drivers.",
  )
  const [channel] = useState("Driver app & SMS")

  const notifications = useMemo(
    () => [
      {
        id: "n1",
        title: "Traffic advisory",
        detail: "Elm St closure adding +12 min. AI reroute available.",
        time: "2 min ago",
        route: "Route 201",
        severity: "high",
      },
      {
        id: "n2",
        title: "Maintenance warning",
        detail: "Truck 334 hydraulic variance detected. Consider reassignment.",
        time: "10 min ago",
        route: "Route 334",
        severity: "medium",
      },
      {
        id: "n3",
        title: "Customer alert",
        detail: "Summit Apartments overflow risk before 2 PM.",
        time: "18 min ago",
        route: "Requests",
        severity: "medium",
      },
    ],
    [],
  )

  const handleSend = () => {
    toast({
      title: "Notification Sent",
      description: "Drivers and dispatch received the advisory. Tracking acknowledgements.",
    })
    setNotificationOpen(false)
  }

  const handleLogout = () => {
    logout()
    router.replace("/login")
    toast({
      title: "Signed out",
      description: "You have been logged out of the mock session.",
    })
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card px-4 lg:px-6">
      <div className="flex items-center gap-3 w-full">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open navigation"
          onClick={onMenuToggle}
        >
          <Menu className="h-5 w-5 text-muted-foreground" />
        </Button>
        <div className="relative w-full max-w-xl">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search routes, trucks, customers..." className="w-full bg-secondary pl-10" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Popover open={notificationOpen} onOpenChange={setNotificationOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="relative group transition hover:ring-[3px] hover:ring-white"
            >
              <Bell className="h-5 w-5 text-muted-foreground group-hover:text-white" />
              <Badge
                className="absolute -right-1 -top-1 h-5 w-5 rounded-full border border-transparent group-hover:border-white bg-accent p-0 text-xs text-accent-foreground"
              >
                3
              </Badge>
            </Button>
          </PopoverTrigger>
          <PopoverContent side="bottom" align="end" className="w-[280px] max-w-[80vw] sm:w-[360px] sm:max-w-none">
            <div className="flex items-center justify-between mb-2 sm:mb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" />
                <div>
                  <p className="text-sm font-medium">Notifications</p>
                  <p className="text-xs text-muted-foreground">Live dispatch updates & alerts</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-xs">
                View all
              </Button>
            </div>

            <div className="space-y-2 text-sm max-h-[260px] overflow-auto pr-1 sm:max-h-none sm:pr-0">
              {notifications.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border bg-secondary/40 p-2.5 hover:border-accent transition"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <AlertTriangle
                        className={`h-4 w-4 ${
                          item.severity === "high" ? "text-destructive" : "text-amber-600"
                        }`}
                      />
                      <p className="font-medium">{item.title}</p>
                    </div>
                    <span className="text-[11px] text-muted-foreground">{item.time}</span>
                  </div>
                  <p className="mt-1 text-muted-foreground text-xs">{item.detail}</p>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {item.route}
                    </span>
                    <Button variant="link" size="sm" className="h-auto p-0 text-xs" onClick={() => setNotificationOpen(false)}>
                      Open
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 border-t pt-3 space-y-2 text-xs sm:text-sm sm:space-y-3">
              <p className="text-[11px] sm:text-xs font-medium text-muted-foreground">Send broadcast</p>
              <Input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" className="h-8 text-xs sm:h-9 sm:text-sm" />
              <Textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={2} className="text-xs sm:text-sm sm:min-h-[96px]" placeholder="Message" />
              <div className="flex items-center justify-end gap-2">
                <Button variant="ghost" size="sm" className="h-8 px-3 text-xs sm:h-9 sm:px-4 sm:text-sm" onClick={() => setNotificationOpen(false)}>
                  Cancel
                </Button>
                <Button size="sm" className="h-8 px-3 text-xs sm:h-9 sm:px-4 sm:text-sm" onClick={handleSend}>
                  <Send className="mr-2 h-4 w-4" />
                  Send
                </Button>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <User className="h-4 w-4" />
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href="/settings?tab=profile" className="cursor-pointer w-full">
                Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/settings?tab=security" className="cursor-pointer w-full">
                Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
