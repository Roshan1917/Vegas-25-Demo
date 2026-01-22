"use client"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Inbox, FileText, BookOpen, BarChart3 } from "lucide-react"

const navigation = [
  {
    name: "Inbox & Triage",
    href: "/inbox",
    icon: Inbox,
  },
  {
    name: "Ticket Workspace",
    href: "/ticket",
    icon: FileText,
  },
  {
    name: "Template Library",
    href: "/templates",
    icon: BookOpen,
  },
  {
    name: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="fixed left-0 top-0 h-full w-60 bg-white border-r border-border flex flex-col">
      {/* Brand strip */}
      <div className="p-6 border-b border-border">
        <Image src="/trigent-logo.svg" alt="Trigent" width={140} height={30} className="h-8 w-auto" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const isActive = item.name === "Ticket Workspace" ? pathname.startsWith("/ticket") : pathname === item.href
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors relative",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent",
                  )}
                >
                  {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r" />}
                  {item.icon && <item.icon className="h-4 w-4" />}
                  {item.name}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
