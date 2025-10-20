"use client"


import { useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

const LANGUAGES = ["English", "Amharic", "Afan Oromo"];
const TIMEZONES = ["UTC", "Africa/Addis_Ababa", "Africa/Nairobi"];
const NOTIF_FREQ = ["Immediate", "Hourly", "Daily"];

export default function StudentSettingsPage() {
  const [theme, setTheme] = useState("system");
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [timezone, setTimezone] = useState(TIMEZONES[0]);
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);
  const [pushNotif, setPushNotif] = useState(true);
  const [notifFreq, setNotifFreq] = useState(NOTIF_FREQ[0]);
  const [twoFA, setTwoFA] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [success, setSuccess] = useState(false);

  function handleSave(e?: React.FormEvent) {
    if (e) e.preventDefault();
    // Apply theme change
    if (theme === "light") {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    } else if (theme === "dark") {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("light", "dark");
    }
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-4 bg-white dark:bg-background rounded-2xl shadow-md">
      <div className="flex items-center justify-between mb-6">
        <Link href="/student/dashboard">
          <Button variant="outline">&larr; Back to Dashboard</Button>
        </Link>
        <div />
      </div>
      <h2 className="text-3xl font-bold mb-1">Settings & Preferences</h2>
      <p className="text-muted-foreground mb-8">Configure system settings and preferences</p>

      {/* Appearance */}
      <section className="mb-8 rounded-xl border border-border bg-card p-6">
        <h3 className="text-xl font-bold flex items-center gap-2 mb-1">
          <span role="img" aria-label="eye">👁️</span> Appearance
        </h3>
        <p className="text-muted-foreground mb-4">Customize the look and feel of the application</p>
        <div className="mb-4">
          <div className="font-semibold">Theme Preference</div>
          <div className="text-muted-foreground text-sm mb-2">Choose your preferred color scheme</div>
          <select value={theme} onChange={e => setTheme(e.target.value)} className="bg-background border rounded px-3 py-2">
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
       
        <div>
          <div className="font-semibold">Timezone</div>
          <select value={timezone} onChange={e => setTimezone(e.target.value)} className="bg-background border rounded px-3 py-2 w-full">
            {TIMEZONES.map(tz => <option key={tz}>{tz}</option>)}
          </select>
        </div>
      </section>

      {/* Notifications
      <section className="mb-8 rounded-xl border border-border bg-card p-6">
        <h3 className="text-xl font-bold flex items-center gap-2 mb-1">
          <span role="img" aria-label="bell">🔔</span> Notifications
        </h3>
        <p className="text-muted-foreground mb-4">Configure how you receive notifications</p>
        <div className="flex flex-col gap-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold flex items-center gap-2"><span role="img" aria-label="email">✉️</span> Email Notifications</div>
              <div className="text-muted-foreground text-sm">Receive notifications via email</div>
            </div>
            <Switch checked={emailNotif} onCheckedChange={setEmailNotif} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold flex items-center gap-2"><span role="img" aria-label="sms">📱</span> SMS Notifications</div>
              <div className="text-muted-foreground text-sm">Receive notifications via SMS</div>
            </div>
            <Switch checked={smsNotif} onCheckedChange={setSmsNotif} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold flex items-center gap-2"><span role="img" aria-label="push">🔔</span> Push Notifications</div>
              <div className="text-muted-foreground text-sm">Receive push notifications in browser</div>
            </div>
            <Switch checked={pushNotif} onCheckedChange={setPushNotif} />
          </div>
        </div>
        <div className="mb-4">
          <div className="font-semibold">Notification Frequency</div>
          <select value={notifFreq} onChange={e => setNotifFreq(e.target.value)} className="bg-background border rounded px-3 py-2 w-full">
            {NOTIF_FREQ.map(f => <option key={f}>{f}</option>)}
          </select>
        </div>
      </section> */}

  {/* Security */}
  <section className="rounded-xl border border-border bg-card p-6 mb-8">
        <h3 className="text-xl font-bold flex items-center gap-2 mb-1">
          <span role="img" aria-label="shield">🛡️</span> Security
        </h3>
        <p className="text-muted-foreground mb-4">Manage your account security settings</p>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="font-semibold">Two-Factor Authentication</div>
            <div className="text-muted-foreground text-sm">Add an extra layer of security to your account</div>
          </div>
          <Switch checked={twoFA} onCheckedChange={setTwoFA} />
        </div>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Current Password</label>
            <Input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} placeholder="Enter current password" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">New Password</label>
            <Input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="Enter new password" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Confirm New Password</label>
            <Input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Confirm new password" />
          </div>
          <Button type="submit" className="w-full mt-4">Update Password</Button>
          {success && <div className="text-green-600 text-sm mt-2">Settings updated!</div>}
        </form>
      </section>
      <div className="flex justify-end mt-8">
        <Button type="button" className="w-full md:w-auto" onClick={() => handleSave()}>Save Changes</Button>
      </div>
    </div>
  );
}
