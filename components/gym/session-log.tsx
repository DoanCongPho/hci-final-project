"use client"

import { cn } from "@/lib/utils"
import { AlertTriangle, CheckCircle } from "lucide-react"

interface SetLog {
  set: number
  reps: number
  peakVelocity: number
  avgVelocity: number
  velocityLoss: number
  fatigueFlag: boolean
}

interface SessionLogProps {
  sets: SetLog[]
}

export function SessionLog({ sets }: SessionLogProps) {
  if (sets.length === 0) {
    return (
      <div className="p-3 border border-border bg-card/50 text-center">
        <p className="text-xs font-semibold uppercase text-muted-foreground">
          NO SETS LOGGED
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-1">
      <h3 className="text-xs font-bold uppercase tracking-wide text-muted-foreground flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 bg-primary" />
        SESSION LOG
      </h3>
      
      <div className="border border-border bg-card overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-6 gap-1 px-2 py-1 bg-secondary/50 border-b border-border text-[8px] font-bold uppercase tracking-wider text-muted-foreground">
          <span>SET</span>
          <span>REPS</span>
          <span>PEAK</span>
          <span>AVG</span>
          <span>LOSS</span>
          <span className="text-right">OK</span>
        </div>
        
        {/* Rows */}
        {sets.map((set) => (
          <div
            key={set.set}
            className={cn(
              "grid grid-cols-6 gap-1 px-2 py-1 border-b border-border last:border-0 items-center",
              "text-xs font-semibold transition-colors",
              set.fatigueFlag && "bg-warning/5"
            )}
          >
            <span className="text-sm font-black">{set.set}</span>
            <span className="text-sm">{set.reps}</span>
            <span className="text-xs scoreboard-number text-primary">{set.peakVelocity.toFixed(2)}</span>
            <span className="text-xs scoreboard-number">{set.avgVelocity.toFixed(2)}</span>
            <span
              className={cn(
                "text-xs scoreboard-number",
                set.velocityLoss > 20 ? "text-warning" : set.velocityLoss > 10 ? "text-warning/70" : "text-success"
              )}
            >
              {set.velocityLoss.toFixed(0)}%
            </span>
            <span className="flex justify-end items-center">
              {set.fatigueFlag ? (
                <AlertTriangle className="h-3 w-3 text-warning" />
              ) : (
                <CheckCircle className="h-3 w-3 text-success" />
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
