"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function LanguageSelector() {
  return (
    <Select defaultValue="en" aria-label="Select language">
      <SelectTrigger className="w-[130px]">
        <SelectValue placeholder="Language" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="en">English</SelectItem>
        <SelectItem value="hi">Hindi</SelectItem>
        <SelectItem value="rg">Regional</SelectItem>
      </SelectContent>
    </Select>
  )
}
