"use client"

import type React from "react"
import { Sidebar } from "./sidebar"
import { Header } from "./header"
import { RightRail } from "./right-rail"

interface AppLayoutProps {
  children: React.ReactNode
  activeSection: string
  onSectionChange: (section: string) => void
  onHomeClick: () => void
  tips: string[]
}

export function AppLayout({ children, activeSection, onSectionChange, onHomeClick, tips }: AppLayoutProps) {
  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar */}
      <Sidebar activeSection={activeSection} onSectionChange={onSectionChange} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        <Header onHomeClick={onHomeClick} />

        <main className="flex-1 overflow-auto">{children}</main>
      </div>

      {/* Right Rail */}
      <RightRail tips={tips} />
    </div>
  )
}
