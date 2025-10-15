"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

type Step = {
  title: string
  description: string
  percent: number
  status: "complete" | "pending" | "in-progress"
}

const steps: Step[] = [
  { title: "Phone & OTP", description: "Mobile verified", percent: 100, status: "complete" },
  { title: "Govt ID", description: "Upload Aadhaar/PAN", percent: 60, status: "in-progress" },
  { title: "Address", description: "Utility bill or statement", percent: 0, status: "pending" },
]

export function VerificationProgress() {
  return (
    <Card className="bg-background border shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">{"Verification progress"}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        {steps.map((s, idx) => (
          <div key={idx} className="grid gap-1.5">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium">{s.title}</div>
              <Badge
                variant={s.status === "complete" ? "default" : s.status === "in-progress" ? "secondary" : "outline"}
                className="h-5 rounded-full text-[10px]"
              >
                {s.status === "complete" ? "Complete" : s.status === "in-progress" ? "In progress" : "Pending"}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">{s.description}</p>
            <Progress value={s.percent} className="h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
