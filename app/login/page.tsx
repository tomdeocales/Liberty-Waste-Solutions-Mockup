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
import { ShieldCheck, ArrowRight, Loader2, Mail, Lock } from "lucide-react"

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

  const quickFill = () => {
    setEmail("demo@libertywaste.com")
    setPassword("waste123")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/40 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <Card className="overflow-hidden shadow-2xl border-0">
          <CardHeader className="space-y-2 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-inner">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <CardTitle className="text-2xl">Sign in to Liberty Waste</CardTitle>
            <CardDescription>Welcome back. Please sign in to continue.</CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="w-full justify-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] font-semibold text-red-500 shadow-inner">
                  G
                </span>
                Google
              </Button>
              <Button variant="outline" className="w-full justify-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] font-semibold text-sky-600 shadow-inner">
                  M
                </span>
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
                className="w-full justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                {loading ? "Signing in..." : "Continue"}
              </Button>
            </form>

            <Button variant="ghost" size="sm" className="w-full text-xs text-muted-foreground" type="button" onClick={quickFill}>
              Use demo credentials (demo@libertywaste.com / waste123)
            </Button>
          </CardContent>

          <CardFooter className={cn("bg-muted/50 border-t flex flex-col gap-2 text-center text-xs text-muted-foreground")}>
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
