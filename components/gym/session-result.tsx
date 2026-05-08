"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { Trophy, TrendingUp, ArrowUp, RotateCcw, Check, AlertTriangle, HelpCircle } from "lucide-react"
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"

interface SetLog {
  set: number
  reps: number
  peakVelocity: number
  avgVelocity: number
  velocityLoss: number
  fatigueFlag: boolean
}

interface SessionResultProps {
  exercise: string
  weight: number
  unit: "kg" | "lbs"
  sets: SetLog[]
  onNewSession: () => void
  onRepeat: () => void
  onAddWeight: (increase: number) => void
}

export function SessionResult({
  exercise,
  weight,
  unit,
  sets,
  onNewSession,
  onRepeat,
  onAddWeight
}: SessionResultProps) {
  const [firstSessionBanner, setFirstSessionBanner] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem('hci-first-session-seen')) {
      setFirstSessionBanner(true)
    }
  }, [])

  const dismissFirstSessionBanner = () => {
    localStorage.setItem('hci-first-session-seen', '1')
    setFirstSessionBanner(false)
  }

  const totalReps = sets.reduce((sum, s) => sum + s.reps, 0)
  const avgPeakVelocity = sets.length > 0 
    ? sets.reduce((sum, s) => sum + s.peakVelocity, 0) / sets.length 
    : 0
  const avgVelocityLoss = sets.length > 0 
    ? sets.reduce((sum, s) => sum + s.velocityLoss, 0) / sets.length 
    : 0
  const fatigueCount = sets.filter(s => s.fatigueFlag).length
  
  // Check for consistent performance (no fatigue flags and low velocity loss)
  const isConsistent = fatigueCount === 0 && avgVelocityLoss < 15
  const suggestedIncrease = unit === "kg" ? 2.5 : 5
  
  const exerciseNames: Record<string, string> = {
    bench: "BENCH PRESS",
    squat: "SQUAT",
    deadlift: "DEADLIFT",
    ohp: "OVERHEAD PRESS",
  }

  return (
    <div className="h-[100dvh] bg-background noise-overlay overflow-hidden flex flex-col">
      <div className="flex-1 max-w-lg mx-auto px-4 py-4 flex flex-col min-h-0">
        {/* Header */}
        <header className="flex-shrink-0 text-center space-y-2 mb-4">
          <div className="flex items-center justify-center gap-2">
            <div className="w-6 h-0.5 bg-primary" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              SESSION COMPLETE
            </span>
            <div className="w-6 h-0.5 bg-primary" />
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tight">
            {exerciseNames[exercise] || exercise.toUpperCase()}
          </h1>
          <p className="text-sm font-semibold text-muted-foreground">
            {weight}{unit.toUpperCase()} • {sets.length} SETS • {totalReps} REPS
          </p>
        </header>

          {/* First session banner */}
        {firstSessionBanner && (
          <div className="flex-shrink-0 flex items-center justify-between gap-2 px-3 py-2 mb-2 border-2 border-primary bg-primary/10">
            <p className="text-xs font-semibold text-foreground">
              First session complete! Tap ? icons to learn what each metric means.
            </p>
            <button
              onClick={dismissFirstSessionBanner}
              className="text-[10px] font-black uppercase tracking-wide border border-border px-2 py-1 hover:bg-secondary transition-colors flex-shrink-0"
            >
              DISMISS
            </button>
          </div>
        )}

        {/* Main Stats */}
        <div className="flex-1 min-h-0 overflow-y-auto space-y-3 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {/* Performance Consistency Banner */}
          {isConsistent ? (
            <div
              className={cn(
                "relative overflow-hidden p-4 border-2 border-success bg-success/10",
                "noise-overlay"
              )}
            >
              <div className="relative z-10 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-success/20 border-2 border-success flex-shrink-0">
                    <TrendingUp className="h-6 w-6 text-success" strokeWidth={2} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-success">
                      CONSISTENT PERFORMANCE
                    </p>
                    <p className="text-lg font-black uppercase text-foreground">
                      {"YOU'VE EARNED IT"}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-success mb-1">
                    YOUR NEXT MOVE:
                  </p>
                  <button
                    onClick={() => onAddWeight(suggestedIncrease)}
                    className="w-full py-4 text-xl font-black uppercase tracking-wide flex items-center justify-center gap-2 bg-success text-success-foreground hover:bg-success/90 active:scale-[0.98] transition-all"
                  >
                    <ArrowUp className="h-6 w-6" strokeWidth={3} />
                    +{suggestedIncrease}{unit.toUpperCase()}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div
              className={cn(
                "relative overflow-hidden p-4 border-2 border-warning bg-warning/10",
                "noise-overlay"
              )}
            >
              <div className="relative z-10 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-warning/20 border-2 border-warning flex-shrink-0">
                    <AlertTriangle className="h-6 w-6 text-warning" strokeWidth={2} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-warning">
                      FATIGUE DETECTED
                    </p>
                    <p className="text-lg font-black uppercase text-foreground">
                      RECOVERY RECOMMENDED
                    </p>
                  </div>
                </div>

                <div className="pl-[52px] space-y-2">
                  {/* Primary action — highlighted */}
                  <div className="flex items-center gap-2 p-2 border border-warning bg-warning/10">
                    <span className="w-1.5 h-1.5 bg-warning flex-shrink-0" />
                    <p className="text-sm font-black text-foreground uppercase">
                      Lower weight by {suggestedIncrease}-{suggestedIncrease * 2}{unit.toUpperCase()} next session
                    </p>
                  </div>
                  {/* Secondary action */}
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-warning/50 flex-shrink-0" />
                    <p className="text-sm font-semibold text-muted-foreground">
                      Take 48-72 hours rest before training this muscle group
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-2">
            <div className="p-3 border bg-card text-center">
              <p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                AVG PEAK
              </p>
              <span className="text-xl font-black scoreboard-number text-primary block">
                {avgPeakVelocity.toFixed(2)}
              </span>
              <span className="text-[10px] text-muted-foreground">M/S</span>
            </div>
            
            <div className="p-3 border bg-card text-center">
              <p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground flex items-center justify-center gap-0.5">
                AVG LOSS
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="cursor-pointer">
                      <HelpCircle className="h-2.5 w-2.5 inline ml-0.5" />
                    </span>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-[220px] text-center">
                    Velocity loss measures how much slower your last rep was vs your fastest rep in each set. Under 10% = excellent, 10-20% = normal fatigue, over 20% = too heavy or too tired.
                  </TooltipContent>
                </Tooltip>
              </p>
              <span className={cn(
                "text-xl font-black scoreboard-number block",
                avgVelocityLoss > 20 ? "text-warning" : avgVelocityLoss > 10 ? "text-warning/70" : "text-success"
              )}>
                {avgVelocityLoss.toFixed(0)}%
              </span>
            </div>
            
            <div className="p-3 border bg-card text-center">
              <p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                QUALITY
              </p>
              <span className={cn(
                "text-xl font-black block",
                isConsistent ? "text-success" : "text-warning"
              )}>
                {isConsistent ? "GREAT" : "OK"}
              </span>
            </div>
          </div>

          {/* Set Breakdown */}
          <div className="border border-border bg-card">
            <div className="px-3 py-2 bg-secondary/50 border-b border-border">
              <h3 className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                SET BREAKDOWN
              </h3>
            </div>
            
            {sets.map((set) => (
              <div
                key={set.set}
                className={cn(
                  "flex items-center justify-between px-3 py-2 border-b border-border last:border-0",
                  set.fatigueFlag && "bg-warning/5"
                )}
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black w-6">#{set.set}</span>
                  <span className="text-xs text-muted-foreground">{set.reps} reps</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-xs scoreboard-number text-primary">
                    {set.peakVelocity.toFixed(2)} m/s
                  </span>
                  <span className={cn(
                    "text-xs scoreboard-number w-10 text-right",
                    set.velocityLoss > 20 ? "text-warning" : set.velocityLoss > 10 ? "text-warning/70" : "text-success"
                  )}>
                    -{set.velocityLoss.toFixed(0)}%
                  </span>
                  {set.fatigueFlag ? (
                    <AlertTriangle className="h-3 w-3 text-warning" />
                  ) : (
                    <Check className="h-3 w-3 text-success" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex-shrink-0 pt-3 space-y-2">
          <button
            onClick={onRepeat}
            className={cn(
              "w-full py-3 text-lg font-black uppercase tracking-wide",
              "border-2 border-primary bg-primary text-primary-foreground",
              "hover:bg-primary/90 active:scale-[0.98] transition-all duration-150",
              "flex items-center justify-center gap-2"
            )}
          >
            <RotateCcw className="h-5 w-5" />
            REPEAT SESSION
          </button>
          
          <button
            onClick={onNewSession}
            className={cn(
              "w-full py-2.5 text-sm font-bold uppercase tracking-wide",
              "border-2 border-border bg-secondary text-foreground",
              "hover:border-primary hover:bg-primary/10 active:scale-[0.98] transition-all duration-150"
            )}
          >
            NEW EXERCISE
          </button>
        </div>
      </div>
    </div>
  )
}
