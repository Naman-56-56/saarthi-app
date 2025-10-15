"use client"

import type React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"

const nav = [
  { href: "/dashboard", label: "Home" },
  { href: "/verify", label: "Verify" },
  { href: "/benefits", label: "Benefits" },
  { href: "/community", label: "Community" },
  { href: "/profile", label: "Profile" },
]

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="min-h-dvh grid grid-rows-[1fr_auto]">
      <main className="min-h-0">{children}</main>
      <nav role="navigation" aria-label="Bottom" className="border-t bg-card text-sm sticky bottom-0 w-full">
        <ul className="grid grid-cols-5">
          {nav.map((item) => {
            const active = pathname?.startsWith(item.href)
            return (
              <li key={item.href} className="flex">
                <Link
                  href={item.href}
                  className={cn(
                    "flex-1 py-3 px-2 text-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors",
                    active
                      ? "font-semibold text-foreground bg-background shadow-sm"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "block h-0.5 w-6 rounded-full mx-auto mb-1",
                      active ? "bg-primary" : "bg-transparent",
                    )}
                  />
                  <span className="sr-only">{item.label}</span>
                  <span aria-hidden>{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
