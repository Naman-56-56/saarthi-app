import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type Activity = {
  id: string
  title: string
  time: string
}

const items: Activity[] = [
  { id: "1", title: "KYC approved by Neo Bank", time: "2h ago" },
  { id: "2", title: "Phone verification completed", time: "1d ago" },
  { id: "3", title: "New recommendation available", time: "2d ago" },
]

export function ActivityList() {
  return (
    <Card className="bg-background border shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Recent activity</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        {items.map((a) => (
          <div key={a.id} className="flex items-center justify-between border rounded-lg p-3">
            <p className="text-sm">{a.title}</p>
            <p className="text-xs text-muted-foreground">{a.time}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
