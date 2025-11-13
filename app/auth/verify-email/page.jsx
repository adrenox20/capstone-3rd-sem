import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Mail } from "lucide-react"

export default function VerifyEmailPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center bg-slate-50 p-6 dark:bg-slate-950 md:p-10">
      <div className="w-full max-w-lg">
        <Card className="border border-slate-200/70 shadow-lg dark:border-slate-800">
          <CardHeader className="space-y-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Mail className="h-7 w-7 text-primary" />
            </div>
            <CardTitle className="text-3xl font-semibold tracking-tight">Check your inbox</CardTitle>
            <CardDescription className="text-base">We sent a verification link to your email.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Confirming your email activates your access to the protected dashboard. The link expires after a short
              time, so open it from the same device if possible.
            </p>
            <Button asChild className="h-11 w-full">
              <Link href="/auth/login">Return to sign in</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
