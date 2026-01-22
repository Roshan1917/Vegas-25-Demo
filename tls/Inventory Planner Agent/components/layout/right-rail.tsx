"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface RightRailProps {
  tips: string[]
}

export function RightRail({ tips }: RightRailProps) {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <>
      {/* Toggle Button */}
      <Button
        variant="ghost"
        size="sm"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-50 rounded-l-md rounded-r-none border-l border-t border-b bg-background"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </Button>

      {/* Rail Content */}
      <div
        className={cn(
          "fixed right-0 top-0 bottom-0 w-80 bg-background border-l border-border transition-transform duration-300 z-40",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="p-6 space-y-6 mt-20">
          {/* Tips Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-black">Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {tips.map((tip, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                  <p className="text-sm text-black">{tip}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Ask AI Assist Button */}
          <Button className="w-full bg-transparent" variant="outline">
            <MessageCircle className="mr-2 h-4 w-4" />
            Ask AI Assist
          </Button>
        </div>
      </div>
    </>
  )
}
