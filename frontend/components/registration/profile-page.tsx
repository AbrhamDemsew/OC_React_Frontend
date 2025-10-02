"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, Mail, Phone, MapPin, Calendar, Shield, FileText, CreditCard, BookOpen } from "lucide-react"

export function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">Staff Profile</h2>
        <p className="text-muted-foreground">View your profile information and access details</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <div className="flex flex-col items-center text-center">
              <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <User className="h-12 w-12 text-primary" />
              </div>
              <CardTitle className="text-xl">Sarah Johnson</CardTitle>
              <CardDescription>Registration Staff</CardDescription>
              <Badge className="mt-2" variant="secondary">
                Active
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <Shield className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="font-medium text-foreground">Staff ID</p>
                <p className="text-muted-foreground">STF-2024-001</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="font-medium text-foreground">Joined</p>
                <p className="text-muted-foreground">January 15, 2024</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
            <CardDescription>Your contact details and office location</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span className="text-sm font-medium">Email Address</span>
                </div>
                <p className="text-foreground">sarah.johnson@university.edu</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span className="text-sm font-medium">Phone Number</span>
                </div>
                <p className="text-foreground">+1 (555) 123-4567</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm font-medium">Office Location</span>
                </div>
                <p className="text-foreground">Administration Building, Room 205</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm font-medium">Office Hours</span>
                </div>
                <p className="text-foreground">Mon-Fri, 9:00 AM - 5:00 PM</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Permissions & Access */}
      <Card>
        <CardHeader>
          <CardTitle>Permissions & Access</CardTitle>
          <CardDescription>Your system access and permissions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
              <div className="h-10 w-10 rounded-full bg-chart-1/10 flex items-center justify-center">
                <User className="h-5 w-5 text-chart-1" />
              </div>
              <div>
                <p className="font-medium text-foreground">Student Registration</p>
                <p className="text-xs text-muted-foreground">Full Access</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
              <div className="h-10 w-10 rounded-full bg-chart-2/10 flex items-center justify-center">
                <FileText className="h-5 w-5 text-chart-2" />
              </div>
              <div>
                <p className="font-medium text-foreground">Add/Drop Processing</p>
                <p className="text-xs text-muted-foreground">Full Access</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
              <div className="h-10 w-10 rounded-full bg-chart-3/10 flex items-center justify-center">
                <CreditCard className="h-5 w-5 text-chart-3" />
              </div>
              <div>
                <p className="font-medium text-foreground">Payment Verification</p>
                <p className="text-xs text-muted-foreground">Full Access</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
              <div className="h-10 w-10 rounded-full bg-chart-4/10 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-chart-4" />
              </div>
              <div>
                <p className="font-medium text-foreground">Schedule Management</p>
                <p className="text-xs text-muted-foreground">Full Access</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
              <div className="h-10 w-10 rounded-full bg-chart-5/10 flex items-center justify-center">
                <FileText className="h-5 w-5 text-chart-5" />
              </div>
              <div>
                <p className="font-medium text-foreground">Reports & Analytics</p>
                <p className="text-xs text-muted-foreground">Full Access</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">Academic Records</p>
                <p className="text-xs text-muted-foreground">Full Access</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
