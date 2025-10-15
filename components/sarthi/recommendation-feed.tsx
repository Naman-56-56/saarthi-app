import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const items = [
  { title: "State Scholarship B", desc: "Covers tuition up to ₹25,000.", cta: "Apply", tag: "Education" },
  { title: "Skill India Training", desc: "6-week job-ready course.", cta: "Enroll", tag: "Skills" },
  { title: "Rural Broadband Voucher", desc: "Home Wi‑Fi subsidy.", cta: "Get", tag: "Connectivity" },
]

export function RecommendationFeed() {
  return (
    <div className="grid gap-3">
      {items.map((i) => (
        <Card key={i.title} className="bg-background border shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base">{i.title}</CardTitle>
              {i.tag ? (
                <Badge variant="outline" className="rounded-full h-5 text-[10px]">
                  {i.tag}
                </Badge>
              ) : null}
            </div>
            <CardDescription>{i.desc}</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-between gap-3">
            <Button size="sm" className="rounded-full" aria-label={`${i.cta} ${i.title}`}>
              {i.cta}
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
