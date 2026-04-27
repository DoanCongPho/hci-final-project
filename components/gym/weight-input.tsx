"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

interface WeightInputProps {
  value: number
  onChange: (value: number) => void
  unit: "kg" | "lbs"
  onUnitChange: (unit: "kg" | "lbs") => void
}

export function WeightInput({ value, onChange, unit, onUnitChange }: WeightInputProps) {
  const increment = unit === "kg" ? 2.5 : 5
  
  const handleIncrement = () => onChange(value + increment)
  const handleDecrement = () => onChange(Math.max(0, value - increment))
  
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          WEIGHT
        </span>
        <div className="flex gap-0.5">
          <button
            onClick={() => onUnitChange("kg")}
            className={cn(
              "px-2 py-0.5 text-xs font-bold uppercase transition-colors",
              unit === "kg" 
                ? "bg-primary text-primary-foreground" 
                : "bg-secondary text-muted-foreground hover:text-foreground"
            )}
          >
            KG
          </button>
          <button
            onClick={() => onUnitChange("lbs")}
            className={cn(
              "px-2 py-0.5 text-xs font-bold uppercase transition-colors",
              unit === "lbs" 
                ? "bg-primary text-primary-foreground" 
                : "bg-secondary text-muted-foreground hover:text-foreground"
            )}
          >
            LBS
          </button>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={handleDecrement}
          className="h-10 w-10 border-2 border-border hover:border-primary hover:bg-primary/10 flex-shrink-0"
        >
          <Minus className="h-5 w-5" />
        </Button>
        
        <div className="flex-1 relative">
          <input
            type="number"
            value={value}
            onChange={(e) => onChange(Math.max(0, Number(e.target.value)))}
            className={cn(
              "w-full bg-card border-2 border-border text-center py-2",
              "text-4xl font-black scoreboard-number",
              "focus:border-primary focus:outline-none transition-colors",
              "appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            )}
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground uppercase">
            {unit}
          </span>
        </div>
        
        <Button
          variant="outline"
          size="icon"
          onClick={handleIncrement}
          className="h-10 w-10 border-2 border-border hover:border-primary hover:bg-primary/10 flex-shrink-0"
        >
          <Plus className="h-5 w-5" />
        </Button>
      </div>
      
      {/* Quick select weight plates */}
      <div className="flex flex-wrap gap-1.5">
        {(unit === "kg" ? [20, 60, 100, 140, 180] : [45, 135, 225, 315, 405]).map((w) => (
          <button
            key={w}
            onClick={() => onChange(w)}
            className={cn(
              "px-2.5 py-1 text-sm font-bold border-2 transition-colors",
              value === w
                ? "border-primary bg-primary/10 text-foreground"
                : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
            )}
          >
            {w}
          </button>
        ))}
      </div>
    </div>
  )
}
