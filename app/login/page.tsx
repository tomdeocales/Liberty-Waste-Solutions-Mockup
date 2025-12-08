"use client"

import { FormEvent, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/hooks/use-auth"
import { cn } from "@/lib/utils"
import { ArrowRight, Loader2, Mail, Lock, Truck } from "lucide-react"

export default function LoginPage() {
  const { user, login } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // If already authenticated, bounce to dashboard
  useEffect(() => {
    if (user) {
      router.replace("/")
    }
  }, [router, user])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const result = await login(email.trim(), password)
    setLoading(false)

    if (result.success) {
      toast({
        title: "Signed in",
        description: "Welcome back. Loading your dashboard...",
      })
      router.replace("/")
    } else {
      setError(result.error || "Unable to sign in")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/40 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <Card className="overflow-hidden shadow-2xl border-0">
          <CardHeader className="space-y-2 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-accent-foreground shadow-inner">
              <Truck className="h-6 w-6" />
            </div>
            <CardTitle className="text-2xl">Liberty Waste Solutions</CardTitle>
            <CardDescription>Welcome back. Please sign in to continue.</CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="w-full justify-center gap-2 text-foreground hover:text-foreground hover:bg-muted"
              >
                <svg className="h-5 w-5" viewBox="0 0 533.5 544.3" aria-hidden="true">
                  <path fill="#EA4335" d="M533.5 278.4c0-17.4-1.6-34.1-4.6-50.3H272v95.2h146.9c-6.3 34-25 62.8-53.4 82.1v68.2h86.3c50.4-46.4 81.7-114.8 81.7-195.2z" />
                  <path fill="#34A853" d="M272 544.3c72.6 0 133.6-24 178.2-65.7l-86.3-68.2c-24 16.1-55 25.6-91.9 25.6-70.6 0-130.5-47.7-152-111.5H30.9v69.9C75.3 477.7 166.7 544.3 272 544.3z" />
                  <path fill="#4A90E2" d="M120 324.5c-10.8-32-10.8-66.5 0-98.5v-69.9H30.9c-44 88-44 193.3 0 281.3L120 324.5z" />
                  <path fill="#FBBC05" d="M272 106.1c39.5-.6 77.5 13.8 106.5 39.5l79.5-79.5C401.7 14.3 338.7-3.4 272 0 166.7 0 75.3 66.6 30.9 156.1l89.1 69.9C141.5 153.8 201.4 106.1 272 106.1z" />
                </svg>
                Google
              </Button>
              <Button
                variant="outline"
                className="w-full justify-center gap-2 text-foreground hover:text-foreground hover:bg-muted"
              >
                <svg className="h-5 w-5" viewBox="0 0 23 23" aria-hidden="true">
                  <path fill="#F25022" d="M0 0h10.2v10.2H0z" />
                  <path fill="#7FBA00" d="M12.2 0H22v10.2H12.2z" />
                  <path fill="#00A4EF" d="M0 12.2h10.2V22H0z" />
                  <path fill="#FFB900" d="M12.2 12.2H22V22H12.2z" />
                </svg>
                Microsoft
              </Button>
            </div>

            <div className="flex items-center gap-3">
              <Separator className="flex-1" />
              <span className="text-xs text-muted-foreground">or</span>
              <Separator className="flex-1" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="pl-10"
                  />
                </div>
              </div>

              {error && <p className="text-xs text-destructive">{error}</p>}

              <Button
                type="submit"
                disabled={loading}
                className="w-full justify-center gap-2 bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </CardContent>

          <CardFooter className={cn("bg-muted/50 border-t flex flex-col gap-2 text-center text-xs text-muted-foreground pb-6")}>
            <p>
              Don&apos;t have an account? <span className="text-primary font-medium">Request access</span>
            </p>
            <div className="w-full rounded-xl bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 px-3 py-2 text-[11px] text-primary">
              Secured mock authentication · Demo use only
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
