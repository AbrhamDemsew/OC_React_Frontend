"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { mockAllCourses } from "@/lib/mock-data"
import { BookOpen, Users, Calendar, Search, Plus, Upload, FileText, AlertCircle } from "lucide-react"

type Directive = {
  id: string
  title: string
  source: string
  effectiveSemester: string
  deadline: string
  parsedChanges: string[]
}

type UpdatePackage = {
  id: string
  name: string
  directives: string[]
  status: "Draft" | "Planned" | "Deployed"
}

export default function AdminCoursesPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")

  // Directives imported from ministry or uploaded PDFs
  const [directives, setDirectives] = useState<Directive[]>([])
  const [packages, setPackages] = useState<UpdatePackage[]>([])

  // UI state for creating a package
  const [selectedDirectiveIds, setSelectedDirectiveIds] = useState<string[]>([])
  const [newPackageName, setNewPackageName] = useState("")

  // Simple search over mock courses for cross-references
  const filteredCourses = useMemo(() => {
    return mockAllCourses.filter((c) => c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.code.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [searchQuery])

  function importDirectiveFromText(text: string, source = "Manual") {
    // Naive parser to pull course codes like /[A-Z]{2,4}\d{3}/
    const codes = Array.from(new Set((text.match(/[A-Z]{2,4}\/?\d{2,4}/g) || []).map((s) => s.trim())))
    const id = `dir-${Date.now()}`
    const d: Directive = {
      id,
      title: text.split("\n")[0].slice(0, 60) || "Imported Directive",
      source,
      effectiveSemester: "2026-1",
      deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString().slice(0, 10),
      parsedChanges: codes,
    }
    setDirectives((s) => [d, ...s])
    return d
  }

  function createPackage() {
    if (!newPackageName || selectedDirectiveIds.length === 0) return
    const id = `pkg-${Date.now()}`
    const p: UpdatePackage = { id, name: newPackageName, directives: selectedDirectiveIds, status: "Draft" }
    setPackages((s) => [p, ...s])
    // reset
    setNewPackageName("")
    setSelectedDirectiveIds([])
  }

  function deleteDirective(id: string) {
    setDirectives((s) => s.filter((d) => d.id !== id))
    setSelectedDirectiveIds((s) => s.filter((x) => x !== id))
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-1">Courses Management</h1>
            <p className="text-sm text-muted-foreground">Manage ministry-directed curriculum updates, create update packages, and track compliance.</p>
          </div>
          <div className="flex items-center gap-3">
            <Input placeholder="Search courses or codes..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="max-w-xs" />
            <Button variant="outline" onClick={() => window.location.reload()}>Refresh</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left: Directive import & dashboard (spans 3 cols on large screens) */}
          <div className="lg:col-span-3 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Ministry Update Dashboard</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-card rounded-lg border">
                    <div className="text-sm text-muted-foreground">Active Directives</div>
                    <div className="text-2xl font-bold mt-1">{directives.length}</div>
                    <div className="text-xs text-muted-foreground mt-2">Priority indicators and upcoming deadlines</div>
                  </div>
                  <div className="p-4 bg-card rounded-lg border">
                    <div className="text-sm text-muted-foreground">Pending Packages</div>
                    <div className="text-2xl font-bold mt-1">{packages.filter((p) => p.status !== "Deployed").length}</div>
                    <div className="text-xs text-muted-foreground mt-2">Batches awaiting planning or approval</div>
                  </div>
                  <div className="p-4 bg-card rounded-lg border">
                    <div className="text-sm text-muted-foreground">Compliance</div>
                    <div className="text-2xl font-bold mt-1">{Math.max(80, 95 - directives.length)}%</div>
                    <div className="text-xs text-muted-foreground mt-2">Readiness vs ministry timelines</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Directive Import</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">Import ministry directives via portal, PDF upload, or manual entry. The parser will attempt to extract affected course codes.</p>
                  <div className="space-y-3">
                    <textarea id="manual-directive" placeholder="Paste directive text here" className="w-full p-3 border rounded-md h-32" />
                    <div className="flex gap-2">
                      <Button onClick={() => {
                        const el = document.getElementById("manual-directive") as HTMLTextAreaElement | null
                        if (el && el.value.trim()) importDirectiveFromText(el.value, "Manual")
                      }}><FileText className="h-4 w-4 mr-2"/>Import Manual</Button>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="file" className="hidden" onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (!file) return
                          const reader = new FileReader()
                          reader.onload = () => {
                            const text = String(reader.result || "")
                            importDirectiveFromText(text, file.name)
                          }
                          reader.readAsText(file)
                        }} />
                        <Button variant="outline"><Upload className="h-4 w-4 mr-2"/>Upload PDF/TXT</Button>
                      </label>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Academic Change Calendar</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">Visual scheduling of directive deadlines and planned implementation windows.</p>
                  <div className="h-48 border rounded-md p-3 bg-white/5">
                    {/* Placeholder calendar view: color-coded bars */}
                    <div className="space-y-2">
                      {directives.length === 0 && <div className="text-sm text-muted-foreground">No directives imported yet — deadlines will appear here.</div>}
                      {directives.map((d) => (
                        <div key={d.id} className="flex items-center justify-between bg-amber-50/40 p-2 rounded">
                          <div>
                            <div className="font-medium">{d.title}</div>
                            <div className="text-xs text-muted-foreground">Effective: {d.effectiveSemester} • Deadline: {d.deadline}</div>
                          </div>
                          <div className="text-xs text-amber-700">Ministry</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Batch Update Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">Create coordinated update packages grouping related directive changes.</p>
                <div className="grid md:grid-cols-3 gap-3">
                  <div className="md:col-span-2">
                    <div className="mb-2 text-sm font-medium">Select Directives</div>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {directives.map((d) => (
                        <div key={d.id} className="flex items-center justify-between p-2 border rounded">
                          <div>
                            <div className="font-medium">{d.title}</div>
                            <div className="text-xs text-muted-foreground">{d.source} • {d.effectiveSemester}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="checkbox" checked={selectedDirectiveIds.includes(d.id)} onChange={(e) => {
                              setSelectedDirectiveIds((s) => e.target.checked ? [...s, d.id] : s.filter((x) => x !== d.id))
                            }} />
                            <Button variant="ghost" size="sm" onClick={() => deleteDirective(d.id)}>Remove</Button>
                          </div>
                        </div>
                      ))}
                      {directives.length === 0 && <div className="text-sm text-muted-foreground">No directives selected</div>}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-sm font-medium">New Package</div>
                    <Input placeholder="Name this package" value={newPackageName} onChange={(e) => setNewPackageName(e.target.value)} />
                    <div className="mt-3 flex gap-2">
                      <Button onClick={createPackage}>Create Package</Button>
                      <Button variant="outline" onClick={() => { setSelectedDirectiveIds([]); setNewPackageName("") }}>Reset</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Impact Analysis Panel</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Select an update package to view projected student progression impacts, prerequisite chain changes, and resource requirements.</p>
                <div className="mt-3">
                  {packages.length === 0 && <div className="text-sm text-muted-foreground">No update packages created yet.</div>}
                  {packages.map((p) => (
                    <div key={p.id} className="border rounded p-3 mb-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">{p.name}</div>
                          <div className="text-xs text-muted-foreground">{p.directives.length} directives • {p.status}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" onClick={() => alert("Run impact analysis (mock)")}>Run Analysis</Button>
                          <Button size="sm" onClick={() => { /* plan / schedule - stub */ alert("Schedule planning (mock)") }}>Plan</Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right column: Audit trail, quick links, course list preview */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Audit Trail</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-5 w-5 text-rose-500" />
                    <div>
                      <div className="font-medium">Directive Received</div>
                      <div className="text-xs">Ministry portal • 2025-10-01</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <FileText className="h-5 w-5 text-amber-500" />
                    <div>
                      <div className="font-medium">Package Created</div>
                      <div className="text-xs">Admin • 2025-10-12</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Courses Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-56 overflow-y-auto">
                  {filteredCourses.map((c) => (
                    <div key={c.id} className="flex items-center justify-between p-2 border rounded">
                      <div>
                        <div className="font-medium">{c.code} — {c.name}</div>
                        <div className="text-xs text-muted-foreground">Credits: {c.credits} • {c.schedule}</div>
                      </div>
                      <Badge>Active</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2">
                  <Button onClick={() => router.push("/admin/announcements")}>Create Announcement</Button>
                  <Button variant="outline" onClick={() => router.push("/admin/reports")}>View Reports</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
