"use client"

import { useState, useEffect, useCallback } from "react"
import { VelocityChart } from "./velocity-chart"
import { LiveMetrics } from "./live-metrics"
import { SessionLog } from "./session-log"
import { ProgressBanner } from "./progress-banner"
import { FatigueAlert } from "./fatigue-alert"
import { SessionResult } from "./session-result"
import { cn } from "@/lib/utils"
import { ArrowLeft, Play, CheckSquare, RotateCcw } from "lucide-react"

interface TrainingConfig {
  exercise: string
  weight: number
  unit: "kg" | "lbs"
  sets: number
  reps: number
}

interface VelocityDataPoint {
  rep: number
  velocity: number
  set: number
}

interface SetLog {
  set: number
  reps: number
  peakVelocity: number
  avgVelocity: number
  velocityLoss: number
  fatigueFlag: boolean
}

interface TrainingDashboardProps {
  config: TrainingConfig
  onBack: () => void
  onAddWeight: (increase: number, unit: "kg" | "lbs") => void
  weightIncrease?: number | null
  onClearWeightIncrease?: () => void
}

export function TrainingDashboard({ config, onBack, onAddWeight }: TrainingDashboardProps) {
  const triggerHaptic = () => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate([200, 100, 200, 100, 400])
    }
  }
  const [velocityData, setVelocityData] = useState<VelocityDataPoint[]>([])
  const [setLogs, setSetLogs] = useState<SetLog[]>([])
  const [currentSet, setCurrentSet] = useState(1)
  const [currentRep, setCurrentRep] = useState(0)
  const [isActive, setIsActive] = useState(false)
  const [showFatigueAlert, setShowFatigueAlert] = useState(false)
  const [currentVelocityLoss, setCurrentVelocityLoss] = useState(0)
  const [showProgressBanner, setShowProgressBanner] = useState(false)
  const [autoEnding, setAutoEnding] = useState(false)

  // Calculate metrics
  const peakVelocity = velocityData.length > 0 
    ? Math.max(...velocityData.map(d => d.velocity)) 
    : 0
  
  const currentSetData = velocityData.filter(d => d.set === currentSet)
  const currentSetPeak = currentSetData.length > 0 
    ? Math.max(...currentSetData.map(d => d.velocity))
    : 0
  
  const avgVelocity = velocityData.length > 0
    ? velocityData.reduce((sum, d) => sum + d.velocity, 0) / velocityData.length
    : 0

  // Simulate accelerometer data
  const simulateRep = useCallback(() => {
    if (!isActive || currentRep >= config.reps) return

    const newRep = currentRep + 1
    
    // Generate realistic velocity with fatigue simulation
    const baseFatigue = (currentSet - 1) * 0.05 + (newRep - 1) * 0.03
    const randomVariation = (Math.random() - 0.5) * 0.15
    const baseVelocity = 0.8 - baseFatigue + randomVariation
    const velocity = Math.max(0.3, Math.min(1.2, baseVelocity))

    const newDataPoint: VelocityDataPoint = {
      rep: velocityData.length + 1,
      velocity,
      set: currentSet,
    }

    setVelocityData(prev => [...prev, newDataPoint])
    setCurrentRep(newRep)

    // Check for fatigue
    if (currentSetPeak > 0) {
      const loss = ((currentSetPeak - velocity) / currentSetPeak) * 100
      setCurrentVelocityLoss(Math.max(0, loss))
      
      if (loss > 20) {
        setShowFatigueAlert(true)
        triggerHaptic()
      }
    }
  }, [isActive, currentRep, config.reps, currentSet, currentSetPeak, velocityData.length])

  // Auto-simulate reps when active
  useEffect(() => {
    if (!isActive) return
    
    const interval = setInterval(() => {
      simulateRep()
    }, 1500) // Simulate a rep every 1.5 seconds

    return () => clearInterval(interval)
  }, [isActive, simulateRep])

  // Trigger fatigue alert during set 2 for bench press with weight > 20kg
  useEffect(() => {
    const weightInKg = config.unit === "kg" ? config.weight : config.weight * 0.453592
    const shouldTrigger = currentSet === 2 && config.exercise === "bench" && weightInKg > 20
    
    console.log("[v0] Fatigue check:", { 
      isActive, 
      currentSet, 
      currentRep, 
      exercise: config.exercise, 
      weightInKg, 
      shouldTrigger 
    })
    
    if (isActive && shouldTrigger && currentRep >= 2) {
      console.log("[v0] Triggering fatigue alert!")
      setCurrentVelocityLoss(25)
      setShowFatigueAlert(true)
      triggerHaptic()
    }
  }, [isActive, currentSet, currentRep, config.exercise, config.weight, config.unit])

  // Auto-complete set when all reps are done
  useEffect(() => {
    if (!isActive || currentRep < config.reps || currentRep === 0) return
    setAutoEnding(true)
    const timer = setTimeout(() => {
      completeSet()
    }, 800)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive, currentRep])

  // Complete set
  const completeSet = () => {
    if (currentSetData.length === 0) return
    setAutoEnding(false)

    const setLog: SetLog = {
      set: currentSet,
      reps: currentSetData.length,
      peakVelocity: currentSetPeak,
      avgVelocity: currentSetData.reduce((sum, d) => sum + d.velocity, 0) / currentSetData.length,
      velocityLoss: currentVelocityLoss,
      fatigueFlag: currentVelocityLoss > 20,
    }
    
    setSetLogs(prev => [...prev, setLog])
    setCurrentSet(prev => prev + 1)
    setCurrentRep(0)
    setIsActive(false)
    setCurrentVelocityLoss(0)

    // Check for progress banner after 3 good sets
    if (setLogs.length >= 2 && !setLogs.some(s => s.fatigueFlag) && !setLog.fatigueFlag) {
      setShowProgressBanner(true)
    }
  }

  const resetSession = () => {
    setVelocityData([])
    setSetLogs([])
    setCurrentSet(1)
    setCurrentRep(0)
    setIsActive(false)
    setCurrentVelocityLoss(0)
    setShowProgressBanner(false)
  }

  const exerciseNames: Record<string, string> = {
    bench: "BENCH PRESS",
    squat: "SQUAT",
    deadlift: "DEADLIFT",
    ohp: "OVERHEAD PRESS",
  }

  // Show session result when all sets are complete
  const sessionComplete = setLogs.length >= config.sets

  if (sessionComplete) {
    return (
      <SessionResult
        exercise={config.exercise}
        weight={config.weight}
        unit={config.unit}
        sets={setLogs}
        onNewSession={onBack}
        onRepeat={resetSession}
        onAddWeight={(increase) => onAddWeight(increase, config.unit)}
      />
    )
  }

  return (
    <div className="h-[100dvh] bg-background noise-overlay overflow-hidden flex flex-col">
      {/* Fatigue Alert Modal */}
      <FatigueAlert
        show={showFatigueAlert}
        velocityLoss={currentVelocityLoss}
        onDismiss={() => setShowFatigueAlert(false)}
      />

      <div className="flex-1 max-w-7xl mx-auto px-3 py-2 flex flex-col min-h-0">
        {/* Header */}
        <header className="flex-shrink-0 flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <button
              onClick={onBack}
              className="p-1.5 border-2 border-border hover:border-primary hover:bg-primary/10 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            
            <div>
              <h1 className="text-lg font-black uppercase tracking-tight leading-tight">
                {exerciseNames[config.exercise] || config.exercise.toUpperCase()}
              </h1>
              <p className="text-xs font-semibold text-muted-foreground">
                {config.weight}{config.unit.toUpperCase()} • {config.sets}×{config.reps}
              </p>
            </div>
          </div>

          <button
            onClick={resetSession}
            className="p-1.5 border-2 border-border hover:border-primary hover:bg-primary/10 transition-colors"
            title="Reset Session"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </header>

        {/* Progress Banner */}
        <ProgressBanner
          show={showProgressBanner}
          suggestedIncrease={config.unit === "kg" ? 2.5 : 5}
          unit={config.unit}
        />

        {/* Main Content - Scrollable */}
        <div className="flex-1 min-h-0 overflow-y-auto space-y-2 py-1">
          {/* Live Metrics */}
          <LiveMetrics
            currentSet={currentSet}
            currentRep={currentRep}
            totalSets={config.sets}
            totalReps={config.reps}
            peakVelocity={peakVelocity}
            avgVelocity={avgVelocity}
            velocityLoss={currentVelocityLoss}
          />

          {/* Velocity Chart */}
          <div className="border-2 border-border bg-card p-2">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-xs font-bold uppercase tracking-wide text-muted-foreground flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-primary" />
                VELOCITY
              </h2>
              <span className="text-[10px] font-bold uppercase text-muted-foreground">
                LIVE
              </span>
            </div>
            
            <div className="h-32">
              {velocityData.length > 0 ? (
                <VelocityChart
                  data={velocityData}
                  peakVelocity={currentSetPeak > 0 ? currentSetPeak : peakVelocity}
                  fatigueThreshold={20}
                />
              ) : (
                <div className="h-full flex items-center justify-center border border-dashed border-border">
                  <p className="text-xs font-semibold uppercase text-muted-foreground">
                    START SET TO SEE DATA
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Session Log */}
          <SessionLog sets={setLogs} />
        </div>

        {/* Control Buttons - Fixed at bottom */}
        <div className="flex-shrink-0 pt-2 pb-1 space-y-2">
          {/* Rep Progress Indicator */}
          {isActive && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold uppercase text-muted-foreground">
                <span>REP PROGRESS</span>
                <span>{currentRep}/{config.reps}</span>
              </div>
              <div className="h-2 bg-secondary border border-border overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${(currentRep / config.reps) * 100}%` }}
                />
              </div>
              {autoEnding && (
                <p className="text-[10px] font-black uppercase tracking-widest text-warning animate-pulse text-center">
                  AUTO ENDING SET...
                </p>
              )}
            </div>
          )}

          <div className="flex gap-2">
            {!isActive ? (
              <button
                onClick={() => setIsActive(true)}
                disabled={currentSet > config.sets}
                className={cn(
                  "flex-1 py-3 text-lg font-black uppercase tracking-wide",
                  "border-2 transition-all duration-150",
                  "flex items-center justify-center gap-2",
                  currentSet > config.sets
                    ? "bg-secondary border-border text-muted-foreground cursor-not-allowed"
                    : "bg-primary border-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98]"
                )}
              >
                <Play className="h-5 w-5" fill="currentColor" />
                {currentSet > config.sets ? "COMPLETE" : `START SET ${currentSet}`}
              </button>
            ) : (
              <button
                onClick={completeSet}
                title="End current set and log results"
                className={cn(
                  "flex-1 py-3 text-lg font-black uppercase tracking-wide",
                  "border-2 border-warning bg-warning text-warning-foreground",
                  "hover:bg-warning/90 active:scale-[0.98] transition-all duration-150",
                  "flex items-center justify-center gap-2"
                )}
              >
                <CheckSquare className="h-5 w-5" fill="currentColor" />
                END SET
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
