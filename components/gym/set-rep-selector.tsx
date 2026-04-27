"use client"

import { cn } from "@/lib/utils"

interface SetRepSelectorProps {
  sets: number
  reps: number
  onSetsChange: (sets: number) => void
  onRepsChange: (reps: number) => void
}

export function SetRepSelector({ sets, reps, onSetsChange, onRepsChange }: SetRepSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {/* Sets */}
      <div className="space-y-1.5">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          SETS
        </span>
        <div className="flex gap-1.5">
          {[3, 4, 5, 6].map((s) => (
            <button
              key={s}
              onClick={() => onSetsChange(s)}
              className={cn(
                "flex-1 py-2 text-lg font-black transition-colors border-2",
                sets === s
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      
      {/* Reps */}
      <div className="space-y-1.5">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          REPS
        </span>
        <div className="flex gap-1.5">
          {[1, 3, 5, 8].map((r) => (
            <button
              key={r}
              onClick={() => onRepsChange(r)}
              className={cn(
                "flex-1 py-2 text-lg font-black transition-colors border-2",
                reps === r
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
