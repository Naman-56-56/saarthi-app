import Link from "next/link"
import { Button } from "@/components/ui/button"

export function QuickActions() {
  return (
    <div className="grid grid-cols-3 gap-2">
      <Link href="/profile">
        <Button variant="secondary" className="w-full">
          My Documents
        </Button>
      </Link>
      <Link href="/benefits">
        <Button variant="secondary" className="w-full">
          Apply Benefits
        </Button>
      </Link>
      <Link href="/verify">
        <Button variant="secondary" className="w-full">
          Check Status
        </Button>
      </Link>
    </div>
  )
}
