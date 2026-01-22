"use client"

import { Button } from "@/components/ui/button"
import { Home } from "lucide-react"
import { useRouter } from "next/navigation"

interface ContentHeaderProps {
  title: string
  description?: string
  onLeave?: () => void
}

export function ContentHeader({ title, description, onLeave }: ContentHeaderProps) {
  const router = useRouter()

  const handleHomeClick = () => {
    if (onLeave) {
      onLeave()
    } else {
      router.push("/")
    }
  }

  return (
    <div className="bg-white border-b p-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
        {description && (
          <p className="text-sm text-gray-600">{description}</p>
        )}
      </div>
      <Button variant="outline" size="sm" onClick={handleHomeClick} className="flex items-center gap-2 bg-transparent">
        <Home className="w-4 h-4" />
        Home
      </Button>
    </div>
  )
}
