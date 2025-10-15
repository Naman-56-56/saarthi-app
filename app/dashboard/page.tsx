"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { SectionCard } from "@/components/sarthi/section-card"
import { RecommendationFeed } from "@/components/sarthi/recommendation-feed"
import { TrustScoreCard } from "@/components/sarthi/trust-score-card"
import { QuickActions } from "@/components/sarthi/quick-actions"
import { CheckCircle2, Circle, Loader2 } from "lucide-react"
import { StatCard } from "@/components/sarthi/stat-card"
import { ActivityList } from "@/components/sarthi/activity-list"

function StepItem({
  state,
  title,
  helper,
  cta,
}: {
  state: "pending" | "progress" | "done"
  title: string
  helper: string
  cta: { href: string; label: string }
}) {
  const icon =
    state === "done" ? (
      <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden />
    ) : state === "progress" ? (
      <Loader2 className="h-5 w-5 text-primary animate-spin" aria-hidden />
    ) : (
      <Circle className="h-5 w-5 text-muted-foreground" aria-hidden />
    )

  const badge =
    state === "done" ? (
      <Badge variant="secondary">Done</Badge>
    ) : state === "progress" ? (
      <Badge>In progress</Badge>
    ) : (
      <Badge variant="outline">Pending</Badge>
    )

  return (
    <li className="flex items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        {icon}
        <div>
          <div className="flex items-center gap-2">
            <p className="font-medium">{title}</p>
            {badge}
          </div>
          <p className="text-sm text-muted-foreground">{helper}</p>
        </div>
      </div>
      <Link href={cta.href} className="muted-link">
        {cta.label}
      </Link>
    </li>
  )
}

function ApplicationItem({
  title,
  meta,
  status,
  progress,
}: {
  title: string
  meta: string
  status: { label: string; tone: "positive" | "neutral" | "muted" }
  progress: number
}) {
  const variant = status.tone === "positive" ? "secondary" : status.tone === "muted" ? "outline" : "default"

  return (
    <div className="rounded-lg border p-4 bg-background">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-medium">{title}</h3>
        <Badge variant={variant as any}>{status.label}</Badge>
      </div>
      <p className="text-sm text-muted-foreground mt-1">{meta}</p>
      <div className="mt-3">
        <Progress value={progress} aria-label={`${title} progress`} />
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const score = 68 // mock "Deservingness Index"
  const level = score >= 80 ? "Highly Eligible" : score >= 50 ? "Verified" : "Basic"

  return (
    <div className="p-4 space-y-4">
      {/* Top greeting */}
      <header className="space-y-1">
        <h1 className="text-xl font-semibold text-pretty">Welcome back</h1>
        <div className="flex items-center gap-2">
          <p className="text-muted-foreground leading-6">Track your progress and find opportunities.</p>
          <span className="pill">KYC: {level}</span>
        </div>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <StatCard label="Trust score" value={`${score}`} hint="Out of 100" />
        <StatCard label="Verified layers" value="2/5" hint="Phone, Email" />
        <StatCard label="Open tasks" value="3" hint="Next steps pending" />
      </div>

      {/* Trust Score */}
      <TrustScoreCard score={score} level={level} />

      {/* Quick Actions */}
      <SectionCard title="Quick actions">
        <QuickActions />
      </SectionCard>

      {/* Next steps checklist */}
      <SectionCard
        title="Next steps to improve your score"
        action={
          <Link className="muted-link" href="/verify">
            All steps
          </Link>
        }
      >
        <ul className="space-y-3">
          <StepItem
            state="pending"
            title="Link Aadhaar"
            helper="Securely link your ID to increase trust"
            cta={{ href: "/verify", label: "Continue" }}
          />
          <StepItem
            state="progress"
            title="Verify bank account"
            helper="Instant micro-deposit verification"
            cta={{ href: "/verify", label: "Resume" }}
          />
          <StepItem
            state="done"
            title="Phone & email verified"
            helper="Completed on Sep 10"
            cta={{ href: "/profile", label: "Review" }}
          />
        </ul>
      </SectionCard>

      {/* Applications status */}
      <SectionCard
        title="Your applications"
        action={
          <Link className="muted-link" href="/benefits">
            View all
          </Link>
        }
      >
        <div className="space-y-3">
          <ApplicationItem
            title="PM Kisan"
            meta="Submitted 2d ago"
            status={{ label: "Under review", tone: "neutral" }}
            progress={45}
          />
          <ApplicationItem
            title="Scholarship X"
            meta="Updated 5d ago"
            status={{ label: "Approved", tone: "positive" }}
            progress={100}
          />
          <ApplicationItem
            title="Pension Y"
            meta="Draft saved"
            status={{ label: "Draft", tone: "muted" }}
            progress={20}
          />
        </div>
      </SectionCard>

      {/* Recommendations */}
      <SectionCard
        title="Recommendations"
        action={
          <Button variant="secondary" className="rounded-full h-8 px-3">
            Refresh
          </Button>
        }
      >
        <RecommendationFeed />
      </SectionCard>

      {/* Recent activity */}
      <ActivityList />
    </div>
  )
}
