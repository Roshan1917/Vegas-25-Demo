"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-border">
      <div className="flex items-center justify-between px-6 py-6">
        <h1 className="font-semibold text-foreground text-xl">Freight CS Automation Agent</h1>

        <Link href="/">
          <Button variant="outline" size="sm" className="gap-2 bg-transparent text-black">
            <Home className="h-4 w-4" />
            Home
          </Button>
        </Link>
      </div>
    </header>
  )
}
