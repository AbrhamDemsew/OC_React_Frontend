"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { authenticateUser, setCurrentUser } from "@/lib/auth"
import { GraduationCap, Loader2 } from "lucide-react"
import Image from "next/image";

export function LoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      console.log("[v0] Attempting login with email:", email)
      const user = await authenticateUser(email, password)

      if (user) {
        console.log("[v0] User authenticated:", user)
        setCurrentUser(user)

        await new Promise((resolve) => setTimeout(resolve, 100))

        // Verify the user was saved
        const savedUser = localStorage.getItem("currentUser")
        console.log("[v0] Verification - user in localStorage:", savedUser ? "yes" : "no")

        // Force a full page reload instead of client-side navigation
        console.log("[v0] Redirecting to dashboard for role:", user.role)
        switch (user.role) {
          case "student":
            window.location.href = "/student/dashboard"
            break
          case "teacher":
            window.location.href = "/teacher/dashboard"
            break
          case "admin":
            window.location.href = "/admin/dashboard"
            break
          case "finance":
            window.location.href = "/finance/dashboard"
            break
          case "registration":
            // Set authentication cookie for registration staff (expires in 1 day)
            document.cookie = `registration-auth=true; path=/; max-age=86400`;
            window.location.href = "/registration"
            break
          case "registrial":
            // Set authentication cookie for registrial staff (expires in 1 day)
            document.cookie = `registrial-auth=true; path=/; max-age=86400`;
            window.location.href = "/registrial"
            break
        }
      } else {
        console.log("[v0] Authentication failed - no user found")
        setError("Invalid email or password")
        setLoading(false)
      }
    } catch (err) {
      console.error("[v0] Login error:", err)
      setError("An error occurred. Please try again.")
      setLoading(false)
    }
  }

  return (
    <Card className="shadow-xl">
      <CardHeader className="space-y-1">
        <div className="flex items-center justify-center mb-4">
          <div className="bg-black p-1 rounded-full w-24 h-24 flex items-center justify-center">
            <div className="relative w-full h-full rounded-full overflow-hidden">
              <Image
                src="/OIP.webp"
                alt="Oromia collage Logo"
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
        <CardTitle className="text-2xl text-center">Sign In</CardTitle>
        <CardDescription className="text-center">Enter your credentials to access your account</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@oromia.edu.et"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </Button>
        </form>

        <div className="mt-6 p-4 bg-muted rounded-lg">
          <p className="text-sm font-medium mb-2">Demo Accounts:</p>
          <div className="space-y-1 text-xs text-muted-foreground">
            <p>Student: student@oromia.edu.et / student123</p>
            <p>Teacher: teacher@oromia.edu.et / teacher123</p>
            <p>Admin: admin@oromia.edu.et / admin123</p>
            <p>Registration: staff@oromia.edu.et / staff123</p>
              <p>Registrial: staff2@oromia.edu.et / clone123</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
