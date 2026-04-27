"use client"

import { cn } from "@/lib/utils"
import { TrendingUp, ArrowUp } from "lucide-react"

interface ProgressBannerProps {
  show: boolean
  suggestedIncrease: number
  unit: "kg" | "lbs"
}

export function ProgressBanner({ show, suggestedIncrease, unit }: ProgressBannerProps) {
  if (!show) return null

  return (
    <div
      className={cn(
        "relative overflow-hidden p-6 border-2 border-success bg-success/10",
        "noise-overlay slam-in"
      )}
    >
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-success/10" 
        style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }} 
      />
      
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-success/20 border-2 border-success">
            <TrendingUp className="h-8 w-8 text-success" strokeWidth={2} />
          </div>
          
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-success">
              CONSISTENT PERFORMANCE DETECTED
            </p>
            <p className="text-2xl md:text-3xl font-black uppercase text-foreground">
              {"YOU'VE EARNED IT"}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 px-6 py-3 bg-success text-success-foreground">
          <ArrowUp className="h-6 w-6" strokeWidth={3} />
          <span className="text-2xl md:text-3xl font-black uppercase">
            GO UP {suggestedIncrease}{unit.toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  )
}
