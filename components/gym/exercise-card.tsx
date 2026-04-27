"use client"

import { cn } from "@/lib/utils"
import { Dumbbell, Target, Crosshair, Trophy } from "lucide-react"

interface ExerciseCardProps {
  exercise: {
    id: string
    name: string
    icon: "bench" | "squat" | "deadlift" | "ohp"
  }
  selected: boolean
  onSelect: () => void
}

const exerciseIcons = {
  bench: Dumbbell,
  squat: Target,
  deadlift: Crosshair,
  ohp: Trophy,
}

export function ExerciseCard({ exercise, selected, onSelect }: ExerciseCardProps) {
  const Icon = exerciseIcons[exercise.icon]
  
  // Shorten exercise names for compact display
  const shortNames: Record<string, string> = {
    "BENCH PRESS": "BENCH",
    "OVERHEAD PRESS": "OHP",
  }
  const displayName = shortNames[exercise.name] || exercise.name
  
  return (
    <button
      onClick={onSelect}
      className={cn(
        "group relative overflow-hidden p-2 text-center transition-all duration-150",
        "border-2 bg-card",
        selected 
          ? "border-primary bg-primary/10" 
          : "border-border hover:border-primary/50 hover:bg-card/80"
      )}
    >
      <div className="relative z-10 flex flex-col items-center gap-1">
        <Icon className={cn(
          "h-6 w-6 transition-colors",
          selected ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
        )} strokeWidth={1.5} />
        
        <span className={cn(
          "text-[10px] font-bold uppercase tracking-tight leading-tight",
          selected ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
        )}>
          {displayName}
        </span>
      </div>
      
      {/* Selection indicator */}
      {selected && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
      )}
    </button>
  )
}
