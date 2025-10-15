"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ProfilePage() {
  const [anonymous, setAnonymous] = useState(false)
  const [voice, setVoice] = useState(false)

  return (
    <div className="p-4 space-y-4">
      <header className="flex items-center gap-3">
        <div className="size-10 rounded-full border bg-muted" aria-hidden />
        <div className="space-y-1">
          <h1 className="text-xl font-semibold">Profile & Settings</h1>
          <p className="text-muted-foreground leading-6">Manage your identity, privacy, and preferences.</p>
        </div>
      </header>

      <Card className="shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Personal Details</CardTitle>
          <CardDescription>Editable details with verification tags</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <div className="grid gap-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" placeholder="e.g., Asha Kumar" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="region">Region</Label>
            <Input id="region" placeholder="e.g., Bihar" />
          </div>
          <Button className="w-full">Save</Button>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Linked Accounts</CardTitle>
          <CardDescription>Aadhaar, DigiLocker, Bank</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <Button variant="secondary">Link Aadhaar</Button>
          <Button variant="secondary">Link DigiLocker</Button>
          <Button variant="secondary">Link Bank</Button>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Privacy Controls</CardTitle>
          <CardDescription>Manage what’s shared</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Anonymous Mode</p>
              <p className="text-muted-foreground text-sm">Hide identity from NGOs/public</p>
            </div>
            <Switch checked={anonymous} onCheckedChange={setAnonymous} aria-label="Toggle anonymous mode" />
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Language & Accessibility</CardTitle>
          <CardDescription>Make Sarthi easier to use</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <div className="grid gap-2">
            <Label>App Language</Label>
            <Select defaultValue="en">
              <SelectTrigger>
                <SelectValue placeholder="Choose language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="hi">Hindi</SelectItem>
                <SelectItem value="rg">Regional</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Voice Guidance</p>
              <p className="text-muted-foreground text-sm">Audio hints for low-vision users</p>
            </div>
            <Switch checked={voice} onCheckedChange={setVoice} aria-label="Toggle voice guidance" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
