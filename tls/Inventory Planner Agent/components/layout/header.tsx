"use client"

import { Button } from "@/components/ui/button"
import { Home } from "lucide-react"

interface HeaderProps {
  onHomeClick: () => void
}

export function Header({ onHomeClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-background border-b border-border p-6 flex items-center justify-between">
      <h1 className="font-semibold text-foreground text-3xl">Inventory Planner Agent</h1>

      <Button variant="outline" onClick={onHomeClick} className="flex items-center gap-2 bg-transparent">
        <Home className="h-4 w-4" />
        Home
      </Button>
    </header>
  )
}
