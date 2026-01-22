"use client"

import type { ReactNode } from "react"
import { Sidebar } from "./sidebar"
import { Header } from "./header"
import { RightRail } from "./right-rail"

interface AppLayoutProps {
  children: ReactNode
  tips: string[]
}

export function AppLayout({ children, tips }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <div className="ml-60">
        <Header />

        <main className="min-h-[calc(100vh-73px)]">{children}</main>
      </div>

      <RightRail tips={tips} />
    </div>
  )
}
