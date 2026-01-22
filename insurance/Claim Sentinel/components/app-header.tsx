"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Home } from "lucide-react"

interface AppHeaderProps {
  title?: string
}

export function AppHeader({ title = "ClaimSentinel" }: AppHeaderProps) {
  const router = useRouter()

  const handleHomeClick = () => {
    // TODO: Add confirmation dialog if claim is open
    router.push("/")
  }

  return (
    <header className="h-16 bg-background border-b border-border px-6 flex items-center justify-between">
      <h1 className="text-foreground font-bold text-3xl text-left">{title}</h1>

      <Button variant="outline" size="sm" onClick={handleHomeClick} className="gap-2 bg-gray-400">
        <Home className="h-4 w-4" />
        Home
      </Button>
    </header>
  )
}
