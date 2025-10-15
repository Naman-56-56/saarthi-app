import { Card, CardContent } from "@/components/ui/card"
import type { ReactNode } from "react"

type StatCardProps = {
  label: string
  value: string
  icon?: ReactNode
  hint?: string
}

export function StatCard({ label, value, icon, hint }: StatCardProps) {
  return (
    <Card className="bg-background border shadow-sm">
      <CardContent className="p-4 flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-lg font-semibold">{value}</p>
          {hint ? <p className="text-[11px] text-muted-foreground">{hint}</p> : null}
        </div>
        {icon ? <div className="text-primary">{icon}</div> : null}
      </CardContent>
    </Card>
  )
}
