import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type Application = {
  id: string
  title: string
  org: string
  status: "approved" | "under-review" | "rejected"
  date: string
}

const data: Application[] = [
  { id: "1", title: "Bank KYC", org: "Neo Bank", status: "approved", date: "Oct 10" },
  { id: "2", title: "SIM Registration", org: "TelCo Plus", status: "under-review", date: "Oct 11" },
  { id: "3", title: "Scholarship ID", org: "EduTrust", status: "rejected", date: "Oct 08" },
]

const StatusBadge = ({ status }: { status: Application["status"] }) => {
  const map = {
    approved: { label: "Approved", className: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    "under-review": { label: "Under review", className: "bg-amber-50 text-amber-700 border-amber-200" },
    rejected: { label: "Rejected", className: "bg-rose-50 text-rose-700 border-rose-200" },
  }
  const s = map[status]
  return <Badge className={`border ${s.className} rounded-full h-5 text-[10px]`}>{s.label}</Badge>
}

export function ApplicationsList() {
  return (
    <Card className="bg-background border shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">{"Applications"}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        {data.map((item) => (
          <div key={item.id} className="flex items-center justify-between rounded-lg border p-3">
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{item.title}</p>
              <p className="text-xs text-muted-foreground truncate">
                {item.org} • {item.date}
              </p>
            </div>
            <StatusBadge status={item.status} />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
