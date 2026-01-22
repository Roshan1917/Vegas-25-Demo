"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface ParcelStatusAnimationProps {
  state: "dispatched" | "in-transit" | "delivered"
  className?: string
  autoCycle?: boolean
  cycleInterval?: number
}

export function ParcelStatusAnimation({
  state,
  className,
  autoCycle = false,
  cycleInterval = 2000,
}: ParcelStatusAnimationProps) {
  const [currentState, setCurrentState] = useState(state)

  useEffect(() => {
    if (autoCycle) {
      const states: Array<"dispatched" | "in-transit" | "delivered"> = ["dispatched", "in-transit", "delivered"]
      let currentIndex = states.indexOf(state)

      const interval = setInterval(() => {
        currentIndex = (currentIndex + 1) % states.length
        setCurrentState(states[currentIndex])
      }, cycleInterval)

      return () => clearInterval(interval)
    } else {
      setCurrentState(state)
    }
  }, [state, autoCycle, cycleInterval])

  return (
    <div className={cn("w-64 h-32 relative overflow-hidden", className)}>
      <style jsx>{`
        @keyframes slideIn {
          0% { transform: translateX(-100px); opacity: 0; }
          100% { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes pulseDropShadow {
          0%, 100% { filter: drop-shadow(0 4px 8px rgba(0,0,0,0.1)); }
          50% { filter: drop-shadow(0 6px 12px rgba(0,0,0,0.2)); }
        }
        
        @keyframes truckMove {
          0% { transform: translateX(-50px); }
          100% { transform: translateX(200px); }
        }
        
        @keyframes exhaustDots {
          0% { opacity: 0; transform: translateX(0) scale(1); }
          20% { opacity: 1; }
          100% { opacity: 0; transform: translateX(-30px) scale(0.5); }
        }
        
        @keyframes bounceIn {
          0% { transform: scale(0) translateY(20px); opacity: 0; }
          60% { transform: scale(1.1) translateY(-5px); opacity: 1; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        
        @keyframes checkAppear {
          0% { opacity: 0; transform: scale(0); }
          50% { opacity: 0; transform: scale(0); }
          100% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes confetti {
          0% { opacity: 1; transform: translateY(0) rotate(0deg); }
          100% { opacity: 0; transform: translateY(-30px) rotate(180deg); }
        }
        
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
          }
        }
      `}</style>

      {/* Dispatched State */}
      {currentState === "dispatched" && (
        <svg viewBox="0 0 256 128" className="w-full h-full">
          {/* Dotted track */}
          <line x1="20" y1="80" x2="220" y2="80" stroke="#e5e7eb" strokeWidth="2" strokeDasharray="4,4" />

          {/* Parcel */}
          <g
            style={{
              animation: "slideIn 2s ease-out infinite, pulseDropShadow 3s ease-in-out infinite",
            }}
          >
            <rect x="40" y="60" width="24" height="20" fill="#fdba32" stroke="#f59e0b" strokeWidth="1" rx="2" />
            <line x1="46" y1="60" x2="46" y2="80" stroke="#f59e0b" strokeWidth="1" />
            <line x1="40" y1="70" x2="64" y2="70" stroke="#f59e0b" strokeWidth="1" />
          </g>
        </svg>
      )}

      {/* In-Transit State */}
      {currentState === "in-transit" && (
        <svg viewBox="0 0 256 128" className="w-full h-full">
          {/* Dashed path */}
          <line x1="20" y1="80" x2="220" y2="80" stroke="#e5e7eb" strokeWidth="2" strokeDasharray="8,4" />

          {/* Truck */}
          <g
            style={{
              animation: "truckMove 6s linear infinite",
            }}
          >
            {/* Truck body */}
            <rect x="0" y="65" width="30" height="15" fill="#3b82f6" rx="2" />
            <rect x="30" y="70" width="20" height="10" fill="#1d4ed8" rx="1" />

            {/* Wheels */}
            <circle cx="10" cy="85" r="4" fill="#374151" />
            <circle cx="35" cy="85" r="4" fill="#374151" />

            {/* Window */}
            <rect x="32" y="72" width="6" height="6" fill="#bfdbfe" rx="1" />
          </g>

          {/* Exhaust dots */}
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              cx="0"
              cy="75"
              r="2"
              fill="#9ca3af"
              style={{
                animation: `exhaustDots 1.5s ease-out infinite`,
                animationDelay: `${i * 0.3}s`,
              }}
            />
          ))}
        </svg>
      )}

      {/* Delivered State */}
      {currentState === "delivered" && (
        <svg viewBox="0 0 256 128" className="w-full h-full">
          {/* Parcel with bounce */}
          <g
            style={{
              animation: "bounceIn 2s ease-out infinite",
            }}
          >
            <rect x="116" y="54" width="24" height="20" fill="#10b981" stroke="#059669" strokeWidth="1" rx="2" />
            <line x1="122" y1="54" x2="122" y2="74" stroke="#059669" strokeWidth="1" />
            <line x1="116" y1="64" x2="140" y2="64" stroke="#059669" strokeWidth="1" />
          </g>

          {/* Check mark */}
          <g
            style={{
              animation: "checkAppear 2s ease-out infinite",
            }}
          >
            <circle cx="128" cy="45" r="8" fill="#10b981" />
            <path
              d="M124 45 L127 48 L132 42"
              stroke="white"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Confetti */}
          {[...Array(6)].map((_, i) => (
            <rect
              key={i}
              x={110 + i * 8}
              y="35"
              width="2"
              height="2"
              fill={["#fdba32", "#3b82f6", "#10b981", "#f59e0b", "#1d4ed8", "#059669"][i]}
              style={{
                animation: "confetti 1.5s ease-out infinite",
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </svg>
      )}
    </div>
  )
}
