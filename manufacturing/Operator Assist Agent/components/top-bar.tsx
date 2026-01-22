"use client"

import { Button } from "@/components/ui/button"
import { Home } from "lucide-react"

interface TopBarProps {
  onHome: () => void
}

export function TopBar({ onHome }: TopBarProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <h1 className="text-xl font-semibold text-gray-900">Operator Assist</h1>

      <Button onClick={onHome} variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
        <Home className="w-4 h-4" />
        Home
      </Button>
    </header>
  )
}
