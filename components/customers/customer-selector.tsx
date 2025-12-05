"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Building2 } from "lucide-react"

interface CustomerSelectorProps {
  value: string
  onChange: (value: string) => void
}

const customers = [
  "Metro Build Co.",
  "Summit Apartments",
  "Liberty Hardware Supply",
  "GreenWorks Landscaping",
  "East River Mall",
  "Riverside Medical",
  "Tech Park Campus",
  "Downtown Office Tower",
]

export function CustomerSelector({ value, onChange }: CustomerSelectorProps) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-[250px]">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-muted-foreground" />
          <SelectValue placeholder="Select customer" />
        </div>
      </SelectTrigger>
      <SelectContent>
        {customers.map((customer) => (
          <SelectItem key={customer} value={customer}>
            {customer}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
