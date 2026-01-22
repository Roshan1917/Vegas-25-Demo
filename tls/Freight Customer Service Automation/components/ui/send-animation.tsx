"use client"

import { useState } from "react"
import { Send } from "lucide-react"

interface SendAnimationProps {
  onAnimationComplete?: () => void
}

export function SendAnimation({ onAnimationComplete }: SendAnimationProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  const triggerAnimation = () => {
    setIsAnimating(true)
    setTimeout(() => {
      setIsAnimating(false)
      onAnimationComplete?.()
    }, 1000)
  }

  return (
    <div className="relative inline-block">
      <style jsx>{`
        @keyframes envelopeSend {
          0% { transform: translateX(0) scale(1); opacity: 1; }
          50% { transform: translateX(20px) scale(0.8); opacity: 0.8; }
          100% { transform: translateX(40px) scale(0.6); opacity: 0; }
        }
        
        @media (prefers-reduced-motion: reduce) {
          * {
            animation: none !important;
          }
        }
      `}</style>

      {isAnimating && (
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{
            animation: "envelopeSend 1s ease-out forwards",
          }}
        >
          <Send className="h-4 w-4 text-primary" />
        </div>
      )}

      <button onClick={triggerAnimation} className="opacity-0">
        Trigger Send Animation
      </button>
    </div>
  )
}
