import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

type Scheme = {
  title: string
  summary: string
  level: "Basic" | "Verified" | "Trusted"
}

const schemes: Scheme[] = [
  { title: "Government Scholarship A", summary: "Financial aid for higher education.", level: "Basic" },
  { title: "NGO Skill Training", summary: "Free job training for youth.", level: "Verified" },
  { title: "Subsidy Program X", summary: "Monthly subsidy for essentials.", level: "Trusted" },
  { title: "Local Apprenticeship", summary: "On-the-job learning program.", level: "Basic" },
]

export default function BenefitsPage() {
  return (
    <div className="p-4 space-y-4">
      <header className="space-y-1">
        <h1 className="text-xl font-semibold">Benefits</h1>
        <p className="text-muted-foreground leading-6">Opportunities matched to your level.</p>
      </header>

      <div className="grid gap-3">
        {schemes.map((s) => (
          <Card key={s.title} className="shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{s.title}</CardTitle>
              <CardDescription>{s.summary}</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <span className="text-xs rounded-full border px-2 py-1 text-muted-foreground">Requires: {s.level}</span>
              <Button>Apply Now</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
