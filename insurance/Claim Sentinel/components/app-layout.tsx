"use client"

import type React from "react"

import { AppSidebar } from "./app-sidebar"
import { AppHeader } from "./app-header"

interface AppLayoutProps {
  children: React.ReactNode
  showSidebar?: boolean
  headerTitle?: string
}

export function AppLayout({ children, showSidebar = true, headerTitle }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      {showSidebar && <AppSidebar />}

      <div className={showSidebar ? "ml-60" : ""}>
        {showSidebar && <AppHeader title={headerTitle} />}

        <main className={showSidebar ? "p-6" : ""}>{children}</main>
      </div>
    </div>
  )
}
