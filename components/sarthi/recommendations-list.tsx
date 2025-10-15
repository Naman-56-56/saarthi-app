import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

type Recommendation = {
  id: string
  title: string
  desc: string
  cta: string
}

const recos: Recommendation[] = [
  { id: "1", title: "Upload address proof", desc: "Complete your address layer to boost trust score.", cta: "Add now" },
  { id: "2", title: "Link bank account", desc: "Securely link for faster KYC verification.", cta: "Link account" },
]

export function RecommendationsList() {
  return (
    <Card className="bg-background border shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">{"Recommendations"}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        {recos.map((r) => (
          <div key={r.id} className="flex items-start justify-between rounded-lg border p-3">
            <div className="min-w-0">
              <p className="text-sm font-medium">{r.title}</p>
              <p className="text-xs text-muted-foreground">{r.desc}</p>
            </div>
            <Button size="sm" className="rounded-full shrink-0">
              {r.cta}
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
