"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"

export default function CommunityPage() {
  const [message, setMessage] = useState("")
  const [feedback, setFeedback] = useState("")

  return (
    <div className="p-4 space-y-4">
      <header className="space-y-1">
        <h1 className="text-xl font-semibold">Community & Support</h1>
        <p className="text-muted-foreground leading-6">Ask for help, find mentors, share your story.</p>
      </header>

      {/* Safety tip banner */}
      <Card className="shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Safety tip</CardTitle>
          <CardDescription>Never share OTPs or sensitive documents in chats.</CardDescription>
        </CardHeader>
      </Card>

      <Card className="shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Ask for Help</CardTitle>
          <CardDescription>Type your question and we’ll route it.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <Textarea
            placeholder="Describe what you need help with..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <Button className="w-full" onClick={() => setMessage("")}>
            Send
          </Button>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Connect to Mentor</CardTitle>
          <CardDescription>Volunteers and NGOs can guide you.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <Input placeholder="Preferred topic (e.g., jobs, scholarships)" />
          <Button className="w-full">Find a Mentor</Button>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Feedback</CardTitle>
          <CardDescription>Share how Sarthi helped you.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <Textarea placeholder="Your feedback..." value={feedback} onChange={(e) => setFeedback(e.target.value)} />
          <Button variant="secondary" className="w-full" onClick={() => setFeedback("")}>
            Submit
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
