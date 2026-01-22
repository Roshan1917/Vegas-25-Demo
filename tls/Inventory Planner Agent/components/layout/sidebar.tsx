"use client"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Database, TrendingUp, Package, AlertTriangle, BarChart3 } from "lucide-react"
import Image from "next/image"

const navigationItems = [
  { id: "data-connect", label: "Data Connect", icon: Database },
  { id: "forecast", label: "Forecast", icon: TrendingUp },
  { id: "replenishment-plan", label: "Replenishment Plan", icon: Package },
  { id: "exceptions", label: "Exceptions", icon: AlertTriangle },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
]

interface SidebarProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <div className="w-60 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Brand Strip */}
      <div className="p-6 border-b border-sidebar-border">
        <Image src="/trigent-logo.svg" alt="Trigent" width={120} height={40} className="h-10 w-auto" />
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id

          return (
            <Button
              key={item.id}
              variant="ghost"
              className={cn(
                "w-full justify-start text-left relative",
                isActive && "bg-sidebar-accent text-sidebar-accent-foreground",
              )}
              onClick={() => onSectionChange(item.id)}
            >
              {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-sidebar-accent rounded-r" />}
              <Icon className="mr-3 h-4 w-4" />
              {item.label}
            </Button>
          )
        })}
      </nav>
    </div>
  )
}
