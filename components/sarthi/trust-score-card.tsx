"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadialBar, RadialBarChart, PolarAngleAxis, ResponsiveContainer } from "recharts"

export function TrustScoreCard({ score, level }: { score: number; level: string }) {
  const data = [{ name: "progress", value: score, fill: "var(--color-primary)" }]

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Trust Score</CardTitle>
        <CardDescription>Eligibility Level: {level}</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center gap-4">
        <div className="h-28 w-28">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart data={data} innerRadius="70%" outerRadius="100%" startAngle={90} endAngle={-270}>
              <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
              <RadialBar dataKey="value" background cornerRadius={10} clockWise fill="var(--color-primary)" />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
        <div>
          <p className="text-3xl font-semibold">{score}</p>
          <p className="text-muted-foreground text-sm">Deservingness Index</p>
          <div className="mt-3">
            <a className="underline text-sm" href="/verify">
              Improve My Score
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
