"use client"

import { useRouter, usePathname } from "next/navigation"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { List, FileText, Search, Shield, BarChart3, ChevronRight } from "lucide-react"

const navigationItems = [
  { id: "queue", label: "Claims Queue", icon: List, path: "/claims" },
  { id: "detail", label: "Claim Detail", icon: FileText, path: "/claim/CLM-A10234" },
  { id: "evidence", label: "Evidence", icon: Search, path: "/evidence/CLM-A10234" },
  { id: "siu", label: "SIU Packet", icon: Shield, path: "/siu/CLM-A10234" },
  { id: "analytics", label: "Analytics", icon: BarChart3, path: "/analytics" },
]

export function AppSidebar() {
  const router = useRouter()
  const pathname = usePathname()

  const getIsActive = (item: (typeof navigationItems)[0]) => {
    if (item.id === "queue") return pathname === "/claims"
    if (item.id === "detail") return pathname.startsWith("/claim/")
    if (item.id === "evidence") return pathname.startsWith("/evidence/")
    if (item.id === "siu") return pathname.startsWith("/siu/")
    if (item.id === "analytics") return pathname === "/analytics"
    return false
  }

  const handleNavigation = (item: (typeof navigationItems)[0]) => {
    router.push(item.path)
  }

  return (
    <div className="fixed left-0 top-0 h-full w-60 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo Container */}
      <div className="p-6 border-b border-sidebar-border">
        <Image src="/trigent-logo.svg" alt="Trigent Logo" width={120} height={40} className="h-10 w-auto" />
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = getIsActive(item)

            return (
              <Button
                key={item.id}
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-3 h-11 px-3",
                  isActive && "bg-sidebar-accent text-sidebar-accent-foreground",
                )}
                onClick={() => handleNavigation(item)}
              >
                <Icon className="h-4 w-4" />
                <span className="font-medium">{item.label}</span>
                {isActive && <ChevronRight className="h-4 w-4 ml-auto" />}
              </Button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
