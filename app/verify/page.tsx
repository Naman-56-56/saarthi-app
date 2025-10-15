"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

export default function VerifyPage() {
  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-4">Verification</h1>

      <Tabs defaultValue="id" className="space-y-4">
        <TabsList className="grid grid-cols-3 bg-muted rounded-lg p-1">
          <TabsTrigger
            value="id"
            className="data-[state=active]:bg-background data-[state=active]:shadow-sm data-[state=active]:font-semibold rounded-md"
          >
            Identity
          </TabsTrigger>
          <TabsTrigger
            value="income"
            className="data-[state=active]:bg-background data-[state=active]:shadow-sm data-[state=active]:font-semibold rounded-md"
          >
            Income & Lifestyle
          </TabsTrigger>
          <TabsTrigger
            value="impact"
            className="data-[state=active]:bg-background data-[state=active]:shadow-sm data-[state=active]:font-semibold rounded-md"
          >
            Real Impact
          </TabsTrigger>
        </TabsList>

        <TabsContent value="id" className="space-y-4">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Identity Verification</CardTitle>
              <CardDescription>Upload documents and check status</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="aadhaar">Aadhaar</Label>
                <Input id="aadhaar" type="file" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="caste">Caste Certificate</Label>
                <Input id="caste" type="file" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="pan">PAN</Label>
                <Input id="pan" type="file" />
              </div>
              <Button className="w-full">Submit for Review</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="income" className="space-y-4">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Income & Lifestyle</CardTitle>
              <CardDescription>Link accounts or upload proof</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="ration">Ration Card</Label>
                <Input id="ration" type="file" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="income-cert">Income Certificate</Label>
                <Input id="income-cert" type="file" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="salary">Salary Slip (optional)</Label>
                <Input id="salary" type="file" />
              </div>
              <div className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <p className="font-medium">Auto-fetch DBT & Jan Dhan</p>
                  <p className="text-muted-foreground text-sm">Simulated API link</p>
                </div>
                <Button variant="secondary">Link</Button>
              </div>
              <Button className="w-full">Submit for Review</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="impact" className="space-y-4">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Real Impact Assessment</CardTitle>
              <CardDescription>Optional surveys and DigiLocker</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="wifi">Do you have access to Wi‑Fi?</Label>
                <div className="flex items-center gap-3">
                  <Switch id="wifi" />
                  <span className="text-sm text-muted-foreground">Yes / No</span>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="dependents">Number of dependents</Label>
                <Input id="dependents" type="number" min={0} placeholder="e.g., 3" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="notes">Tell us more (optional)</Label>
                <Textarea id="notes" placeholder="Describe your situation in brief" />
              </div>
              <div className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <p className="font-medium">DigiLocker</p>
                  <p className="text-muted-foreground text-sm">Auto-verify education & economic details</p>
                </div>
                <Button variant="secondary">Connect</Button>
              </div>
              <Button className="w-full">Generate AI Score</Button>
              <p className="text-center text-sm text-muted-foreground">
                Your “Deservingness Index” helps unlock benefits.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
