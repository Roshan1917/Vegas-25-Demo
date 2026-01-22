"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

interface HeaderProps {
  showHome?: boolean
  onHomeClick?: () => void
}

export function Header({ showHome = false, onHomeClick }: HeaderProps) {
  const router = useRouter()

  const handleHomeClick = () => {
    if (onHomeClick) {
      onHomeClick()
    } else {
      router.push("/")
    }
  }

  return (
    <header className="border-b bg-white px-6 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-foreground">Policy Radar</h1>
        {showHome && (
          <Button variant="outline" onClick={handleHomeClick}>
            Home
          </Button>
        )}
      </div>
    </header>
  )
}
