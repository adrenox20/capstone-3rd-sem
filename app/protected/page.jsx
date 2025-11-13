"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/client"

export default function ProtectedPage() {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase.auth.getUser()

        if (error || !data?.user) {
          router.push("/auth/login")
          return
        }

        setUser(data.user)
      } catch (error) {
        router.push("/auth/login")
      } finally {
        setIsLoading(false)
      }
    }

    fetchUser()
  }, [router])

  const handleSignOut = async () => {
    try {
      const supabase = createClient()
      await supabase.auth.signOut()
      router.push("/auth/login")
      router.refresh()
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  if (isLoading) {
    return (
      <div className="flex min-h-svh w-full items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <section className="flex min-h-svh w-full items-center justify-center bg-gradient-to-br from-slate-100 via-white to-slate-200 p-6 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 md:p-12">
      <div className="w-full max-w-3xl space-y-8">
        <Card className="border border-slate-200/70 shadow-xl dark:border-slate-800">
          <CardHeader className="space-y-2">
            <CardTitle className="text-3xl font-semibold tracking-tight">Capstone Dashboard</CardTitle>
            <CardDescription className="text-base">
              You’re authenticated. This area is reserved for project-only resources and notes.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-xl border border-dashed border-primary/40 bg-primary/5 p-5 dark:bg-primary/10">
              <p className="text-sm font-medium text-primary">Signed-in profile</p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>
                  <span className="font-semibold text-foreground">Email: </span>
                  {user.email}
                </p>
                <p>
                  <span className="font-semibold text-foreground">User ID: </span>
                  {user.id}
                </p>
                <p>
                  <span className="font-semibold text-foreground">Member since: </span>
                  {new Date(user.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              The rest of the dashboard is intentionally minimal for the capstone demo, but hooks are in place for
              adding more project data powered by Supabase.
            </p>
            <Button onClick={handleSignOut} variant="outline" className="h-11">
              Sign out
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
