"use client"

import { useEffect, useState, useCallback } from "react"
import { cn } from "@/lib/utils"
import { AlertTriangle } from "lucide-react"

interface FatigueAlertProps {
  show: boolean
  velocityLoss: number
  onDismiss: () => void
}

export function FatigueAlert({ show, velocityLoss, onDismiss }: FatigueAlertProps) {
  const [visible, setVisible] = useState(false)
  const [fadeOut, setFadeOut] = useState(false)

  const handleDismiss = useCallback(() => {
    setFadeOut(true)
    setTimeout(() => {
      setVisible(false)
      setFadeOut(false)
      onDismiss()
    }, 300)
  }, [onDismiss])

  useEffect(() => {
    if (show) {
      setVisible(true)
      setFadeOut(false)

      // Haptic vibration alert
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate([200, 100, 200, 100, 400])
      }

      // Auto-dismiss after 4 seconds
      const timer = setTimeout(() => {
        handleDismiss()
      }, 4000)

      return () => clearTimeout(timer)
    }
  }, [show, handleDismiss])
  
  if (!visible) return null
  
  return (
    <div 
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center",
        "bg-[#0a0a0a] cursor-pointer",
        "transition-opacity duration-300",
        fadeOut ? "opacity-0" : "opacity-100"
      )}
      onClick={handleDismiss}
    >
      {/* Pulsing red border overlay */}
      <div className="absolute inset-0 border-[8px] border-[#dc2626] warning-flash pointer-events-none" />
      
      {/* Main content - full screen centered */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 h-full w-full">
        <AlertTriangle 
          className="h-16 w-16 text-[#dc2626] slam-in mb-4" 
          strokeWidth={2.5} 
        />
        
        <h2 className="text-4xl font-black uppercase tracking-tight text-[#dc2626] warning-flash mb-2">
          STOP LIFTING
        </h2>

        <p className="text-7xl font-black text-foreground scoreboard-number slam-in leading-none mb-4">
          -{velocityLoss.toFixed(0)}%
        </p>

        <p className="text-2xl font-black uppercase text-foreground tracking-wide mb-2">
          RACK THE WEIGHT NOW
        </p>

        <p className="text-base font-semibold text-muted-foreground text-center mb-8">
          Your rep speed dropped {velocityLoss.toFixed(0)}% — this signals muscle fatigue
        </p>
        
        {/* Dismiss hint */}
        <span className="text-xs uppercase tracking-widest text-muted-foreground">
          TAP TO DISMISS
        </span>
      </div>
    </div>
  )
}
