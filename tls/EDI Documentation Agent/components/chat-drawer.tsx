"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, Send } from "lucide-react"
import { cn } from "@/lib/utils"

interface ChatDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export function ChatDrawer({ isOpen, onClose }: ChatDrawerProps) {
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([{ role: "assistant", content: "How can I help with EDI onboarding?" }])

  const handleSend = () => {
    if (!message.trim()) return

    setMessages((prev) => [
      ...prev,
      { role: "user", content: message },
      {
        role: "assistant",
        content:
          "I can help you with EDI documentation, validation rules, and onboarding processes. What specific question do you have?",
      },
    ])
    setMessage("")
  }

  return (
    <div
      className={cn(
        "fixed inset-y-0 right-0 w-96 bg-white border-l border-gray-200 shadow-lg transform transition-transform duration-300 z-50",
        isOpen ? "translate-x-0" : "translate-x-full",
      )}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900">AI Assist</h3>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-auto p-4 space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={cn(
                "p-3 rounded-lg max-w-[80%]",
                msg.role === "user" ? "bg-blue-600 text-white ml-auto" : "bg-gray-100 text-gray-900",
              )}
            >
              <p className="text-sm">{msg.content}</p>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex gap-2">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about EDI onboarding..."
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
            />
            <Button size="sm" onClick={handleSend}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
