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
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-50 bg-white border border-l-0 border-border rounded-l-md p-2 shadow-sm hover:bg-accent transition-colors"
        style={{ right: isOpen ? "300px" : "0px" }}
      >
        {isOpen ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </button>

      {/* Right rail content */}
      <div
        className={cn(
          "fixed right-0 top-0 h-full w-75 bg-white border-l border-border transition-transform duration-300 ease-in-out z-40",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="p-6 space-y-6">
          {/* Tips card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {tips.map((tip, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">{tip}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Ask AI Assist button */}
          <Button className="w-full gap-2 bg-transparent" variant="outline">
            <MessageCircle className="h-4 w-4" />
            Ask AI Assist
          </Button>
        </div>
      </div>
    </>
  )
}
