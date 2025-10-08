"use client"

import { DashboardLayout } from "@/components/finance/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/finance/ui/card"
import { Label } from "@/components/finance/ui/label"
import { Input } from "@/components/finance/ui/input"
import { Textarea } from "@/components/finance/ui/textarea"
import { Button } from "@/components/finance/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/finance/ui/select"
import { Checkbox } from "@/components/finance/ui/checkbox"

export default function NotificationsPage() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Send Notification</h1>
          <p className="text-muted-foreground">Send payment reminders and notifications to students</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Notification Details</CardTitle>
            <CardDescription>Compose and send notifications to students</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="recipient">Recipient Type</Label>
                <Select>
                  <SelectTrigger id="recipient">
                    <SelectValue placeholder="Select recipient type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Students</SelectItem>
                    <SelectItem value="pending">Students with Pending Payments</SelectItem>
                    <SelectItem value="overdue">Students with Overdue Payments</SelectItem>
                    <SelectItem value="specific">Specific Student</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="Enter notification subject" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Enter your message here..." className="min-h-[150px]" />
              </div>

              <div className="space-y-2">
                <Label>Notification Method</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="email" />
                    <label htmlFor="email" className="text-sm font-medium leading-none">
                      Email
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="sms" />
                    <label htmlFor="sms" className="text-sm font-medium leading-none">
                      SMS
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="portal" />
                    <label htmlFor="portal" className="text-sm font-medium leading-none">
                      Portal Notification
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button type="submit">Send Notification</Button>
                <Button type="button" variant="outline">
                  Save as Draft
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
