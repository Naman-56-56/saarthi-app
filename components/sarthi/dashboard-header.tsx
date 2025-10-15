"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

type DashboardHeaderProps = {
  name?: string
}

export function DashboardHeader({ name = "Sarthi User" }: DashboardHeaderProps) {
  return (
    <header className="flex items-center justify-between">
      <div className="space-y-1">
        <h1 className="text-xl font-semibold text-pretty">
          {"Welcome back, "}
          {name}
        </h1>
        <p className="text-sm text-muted-foreground">{"Here’s your current status and next best actions."}</p>
      </div>
      <div className="flex items-center gap-2">
        <Badge variant="secondary" className="rounded-full px-2.5 py-1 text-xs">
          {"Verified"}
        </Badge>
        <Button size="sm" className="rounded-full">
          {"Share ID"}
        </Button>
      </div>
    </header>
  )
}
