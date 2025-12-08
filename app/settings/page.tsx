"use client"

import { SidebarNav } from "@/components/sidebar-nav"
import { TopHeader } from "@/components/top-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, Lock, User, Globe, Shield } from "lucide-react"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams, useRouter, usePathname } from "next/navigation"

// ... existing imports

function SettingsPageContent() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const pathname = usePathname()

    const [activeTab, setActiveTab] = useState(searchParams.get("tab") || "profile")
    const [mobileNavOpen, setMobileNavOpen] = useState(false)

    useEffect(() => {
        const tabFromUrl = searchParams.get("tab")
        if (tabFromUrl && tabFromUrl !== activeTab) {
            setActiveTab(tabFromUrl)
        }
    }, [searchParams, activeTab])

    const handleTabChange = (value: string) => {
        setActiveTab(value)
        const params = new URLSearchParams(searchParams)
        params.set("tab", value)
        router.replace(`${pathname}?${params.toString()}`, { scroll: false })
    }

    return (
        <div className="min-h-screen bg-background">
            <SidebarNav mobileOpen={mobileNavOpen} onMobileClose={() => setMobileNavOpen(false)} />
            <div className="lg:ml-64 transition-[margin] duration-300">
                <TopHeader onMenuToggle={() => setMobileNavOpen(true)} />
                <main className="p-4 lg:p-6">
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
                        <p className="text-muted-foreground">Manage your account settings and system preferences.</p>
                    </div>

                    <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-6">
                        {/* ... rest of the component ... */}
                        <TabsList className="flex flex-wrap gap-2 mb-3 lg:mb-0">
                            <TabsTrigger value="profile" className="flex items-center gap-2">
                                <User className="h-4 w-4" />
                                Profile
                            </TabsTrigger>
                            <TabsTrigger value="notifications" className="flex items-center gap-2">
                                <Bell className="h-4 w-4" />
                                Notifications
                            </TabsTrigger>
                            <TabsTrigger value="security" className="flex items-center gap-2">
                                <Shield className="h-4 w-4" />
                                Security
                            </TabsTrigger>
                            <TabsTrigger value="system" className="flex items-center gap-2">
                                <Globe className="h-4 w-4" />
                                System
                            </TabsTrigger>
                        </TabsList>

                        {/* Profile Settings */}
                        <TabsContent value="profile" className="mt-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Profile Information</CardTitle>
                                    <CardDescription>Update your personal information and contact details.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="firstName">First name</Label>
                                            <Input id="firstName" defaultValue="Dispatch" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="lastName">Last name</Label>
                                            <Input id="lastName" defaultValue="Admin" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input id="email" type="email" defaultValue="admin@libertywaste.com" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="role">Role</Label>
                                        <Input id="role" defaultValue="Senior Dispatcher" disabled />
                                        <p className="text-xs text-muted-foreground">Contact IT support to change your role.</p>
                                    </div>
                                    <div className="flex justify-end">
                                        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Save Changes</Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* Notification Settings */}
                        <TabsContent value="notifications" className="mt-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Notification Preferences</CardTitle>
                                    <CardDescription>Choose what you want to be notified about.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="space-y-4">
                                        <h3 className="text-sm font-medium text-muted-foreground">Email Notifications</h3>
                                        <div className="flex flex-col gap-3">
                                            <div className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between">
                                                <div className="space-y-0.5">
                                                    <Label className="text-base">High Priority Alerts</Label>
                                                    <p className="text-sm text-muted-foreground">
                                                        Receive emails for high priority service requests.
                                                    </p>
                                                </div>
                                                <Switch defaultChecked className="ml-auto sm:ml-0" />
                                            </div>
                                            <div className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between">
                                                <div className="space-y-0.5">
                                                    <Label className="text-base">Daily Reports</Label>
                                                    <p className="text-sm text-muted-foreground">
                                                        Receive a daily summary of fleet performance.
                                                    </p>
                                                </div>
                                                <Switch defaultChecked className="ml-auto sm:ml-0" />
                                            </div>
                                        </div>
                                    </div>
                                    <Separator />
                                    <div className="space-y-4">
                                        <h3 className="text-sm font-medium text-muted-foreground">System Alerts</h3>
                                        <div className="flex flex-col gap-3">
                                            <div className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between">
                                                <div className="space-y-0.5">
                                                    <Label className="text-base">Driver Status Changes</Label>
                                                    <p className="text-sm text-muted-foreground">
                                                        Notify when a driver changes status (e.g., Idle to Active).
                                                    </p>
                                                </div>
                                                <Switch defaultChecked className="ml-auto sm:ml-0" />
                                            </div>
                                            <div className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between">
                                                <div className="space-y-0.5">
                                                    <Label className="text-base">Route Deviations</Label>
                                                    <p className="text-sm text-muted-foreground">
                                                        Alert when a truck deviates significantly from the planned route.
                                                    </p>
                                                </div>
                                                <Switch className="ml-auto sm:ml-0" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex justify-end">
                                        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Save Preferences</Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* Security Settings */}
                        <TabsContent value="security" className="mt-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Security Settings</CardTitle>
                                    <CardDescription>Manage your password and security preferences.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="current-password">Current Password</Label>
                                            <Input id="current-password" type="password" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="new-password">New Password</Label>
                                            <Input id="new-password" type="password" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="confirm-password">Confirm New Password</Label>
                                            <Input id="confirm-password" type="password" />
                                        </div>
                                    </div>
                                    <Separator />
                                    <div className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between">
                                        <div className="space-y-0.5">
                                            <Label className="text-base">Two-Factor Authentication</Label>
                                            <p className="text-sm text-muted-foreground">
                                                Add an extra layer of security to your account.
                                            </p>
                                        </div>
                                        <Button variant="outline" className="ml-auto sm:ml-0">Enable 2FA</Button>
                                    </div>
                                    <div className="flex justify-end">
                                        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Update Password</Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* System Settings */}
                        <TabsContent value="system" className="mt-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>System Preferences</CardTitle>
                                    <CardDescription>Customize your dashboard experience.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="space-y-4">
                                        <div className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between">
                                            <div className="space-y-0.5">
                                                <Label className="text-base">Dark Mode</Label>
                                                <p className="text-sm text-muted-foreground">
                                                    Toggle dark mode for the dashboard interface.
                                                </p>
                                            </div>
                                            <Switch className="ml-auto sm:ml-0" />
                                        </div>
                                        <div className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between">
                                            <div className="space-y-0.5">
                                                <Label className="text-base">Compact Mode</Label>
                                                <p className="text-sm text-muted-foreground">
                                                    Reduce spacing to show more data on screen.
                                                </p>
                                            </div>
                                            <Switch className="ml-auto sm:ml-0" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Default Map View</Label>
                                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                <Button variant="outline" className="justify-start">Street</Button>
                                                <Button variant="outline" className="justify-start">Satellite</Button>
                                                <Button variant="outline" className="justify-start">Hybrid</Button>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex justify-end">
                                        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Save System Settings</Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </main>
            </div>
        </div>
    )
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background p-6 text-sm text-muted-foreground">Loading settings...</div>}>
      <SettingsPageContent />
    </Suspense>
  )
}
