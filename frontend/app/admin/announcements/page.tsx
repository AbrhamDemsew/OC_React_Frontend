"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AdminHeader } from "@/components/admin/admin-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockAdminProfile } from "@/lib/mock-data"
import { Plus, Megaphone, Edit, Trash2, Eye } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Announcement {
  id: string
  title: string
  content: string
  audience: "all" | "students" | "teachers"
  priority: "normal" | "important" | "urgent"
  author: string
  date: string
  views: number
}

export default function AdminAnnouncementsPage() {
  const router = useRouter()
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [audience, setAudience] = useState<"all" | "students" | "teachers">("all")
  const [priority, setPriority] = useState<"normal" | "important" | "urgent">("normal")
  const { toast } = useToast()

  const [announcements, setAnnouncements] = useState<Announcement[]>([
    {
      id: "1",
      title: "Semester Registration Now Open",
      content: "Registration for Semester 2, 2024 is now open. Please complete your course registration by March 15th.",
      audience: "students",
      priority: "important",
      author: "Fikadu Lemma",
      date: "2024-02-20",
      views: 342,
    },
    {
      id: "2",
      title: "Faculty Meeting - March 5th",
      content: "All faculty members are required to attend the department meeting on March 5th at 2:00 PM in Room 301.",
      audience: "teachers",
      priority: "normal",
      author: "Fikadu Lemma",
      date: "2024-02-18",
      views: 45,
    },
    {
      id: "3",
      title: "System Maintenance Notice",
      content:
        "The student portal will be under maintenance on March 1st from 12:00 AM to 6:00 AM. Please plan accordingly.",
      audience: "all",
      priority: "urgent",
      author: "Fikadu Lemma",
      date: "2024-02-15",
      views: 567,
    },
  ])

  const handleLogout = () => {
    router.push("/")
  }

  const handleSubmit = () => {
    if (!title || !content) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    const newAnnouncement: Announcement = {
      id: String(announcements.length + 1),
      title,
      content,
      audience,
      priority,
      author: mockAdminProfile.name,
      date: new Date().toISOString().split("T")[0],
      views: 0,
    }

    setAnnouncements([newAnnouncement, ...announcements])
    setTitle("")
    setContent("")
    setAudience("all")
    setPriority("normal")
    setShowForm(false)

    toast({
      title: "Announcement Posted",
      description: "Your announcement has been published successfully.",
    })
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "destructive"
      case "important":
        return "default"
      default:
        return "secondary"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminHeader profile={mockAdminProfile} onLogout={handleLogout} />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Announcements</h1>
            <p className="text-muted-foreground">Post and manage college-wide announcements</p>
          </div>
          <Button onClick={() => setShowForm(!showForm)}>
            <Plus className="h-4 w-4 mr-2" />
            New Announcement
          </Button>
        </div>

        {showForm && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Create New Announcement</CardTitle>
              <CardDescription>Post an announcement visible to students and staff</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Title</label>
                <Input
                  placeholder="Enter announcement title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Content</label>
                <Textarea
                  placeholder="Enter announcement content..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium mb-2 block">Audience</label>
                  <Select value={audience} onValueChange={(value: any) => setAudience(value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Users</SelectItem>
                      <SelectItem value="students">Students Only</SelectItem>
                      <SelectItem value="teachers">Teachers Only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Priority</label>
                  <Select value={priority} onValueChange={(value: any) => setPriority(value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="important">Important</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button onClick={handleSubmit}>
                  <Megaphone className="mr-2 h-4 w-4" />
                  Post Announcement
                </Button>
                <Button variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>All Announcements</CardTitle>
            <CardDescription>{announcements.length} announcements posted</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {announcements.map((announcement) => (
                <div key={announcement.id} className="p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-lg">{announcement.title}</h3>
                        <Badge variant={getPriorityColor(announcement.priority)}>{announcement.priority}</Badge>
                        <Badge variant="outline">{announcement.audience}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{announcement.content}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={mockAdminProfile.profileImage || "/placeholder.svg"} />
                            <AvatarFallback>
                              {announcement.author
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span>{announcement.author}</span>
                        </div>
                        <span>•</span>
                        <span>{new Date(announcement.date).toLocaleDateString()}</span>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          <span>{announcement.views} views</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
