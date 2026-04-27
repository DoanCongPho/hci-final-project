"use client"

import { useState } from "react"
import { ExerciseCard } from "./exercise-card"
import { WeightInput } from "./weight-input"
import { SetRepSelector } from "./set-rep-selector"
import { WatchConnector } from "./watch-connector"
import { cn } from "@/lib/utils"
import { Zap } from "lucide-react"

const exercises = [
  { id: "bench", name: "BENCH PRESS", icon: "bench" as const },
  { id: "squat", name: "SQUAT", icon: "squat" as const },
  { id: "deadlift", name: "DEADLIFT", icon: "deadlift" as const },
  { id: "ohp", name: "OVERHEAD PRESS", icon: "ohp" as const },
]

interface ExerciseSetupProps {
  onStart: (config: {
    exercise: string
    weight: number
    unit: "kg" | "lbs"
    sets: number
    reps: number
  }) => void
}

export function ExerciseSetup({ onStart }: ExerciseSetupProps) {
  const [selectedExercise, setSelectedExercise] = useState<string | null>(null)
  const [weight, setWeight] = useState(100)
  const [unit, setUnit] = useState<"kg" | "lbs">("kg")
  const [sets, setSets] = useState(5)
  const [reps, setReps] = useState(5)
  const [watchConnected, setWatchConnected] = useState(false)

  const canStart = selectedExercise && weight > 0

  const handleStart = () => {
    if (canStart) {
      onStart({
        exercise: selectedExercise,
        weight,
        unit,
        sets,
        reps,
      })
    }
  }

  return (
    <div className="h-[100dvh] bg-background noise-overlay overflow-hidden">
      <div className="h-full max-w-4xl mx-auto px-3 py-2 flex flex-col">
        {/* Header */}
        <header className="flex-shrink-0 space-y-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-0.5 bg-primary" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                VELOCITY TRACKING
              </span>
            </div>
            <WatchConnector 
              onConnectionChange={(connected) => setWatchConnected(connected)}
            />
          </div>
        </header>

        {/* Main Content - Scrollable area if needed but designed to fit */}
        <div className="flex-1 flex flex-col gap-3 min-h-0 overflow-y-auto py-2">
          {/* Exercise Selection */}
          <section className="flex-shrink-0">
            <h2 className="text-xs font-bold uppercase tracking-wide text-muted-foreground flex items-center gap-1.5 mb-2">
              <span className="w-1.5 h-1.5 bg-primary" />
              SELECT EXERCISE
            </h2>
            <div className="grid grid-cols-4 gap-2">
              {exercises.map((exercise) => (
                <ExerciseCard
                  key={exercise.id}
                  exercise={exercise}
                  selected={selectedExercise === exercise.id}
                  onSelect={() => setSelectedExercise(exercise.id)}
                />
              ))}
            </div>
          </section>

          {/* Weight Input */}
          <section className="flex-shrink-0">
            <WeightInput
              value={weight}
              onChange={setWeight}
              unit={unit}
              onUnitChange={setUnit}
            />
          </section>

          {/* Set/Rep Selector */}
          <section className="flex-shrink-0">
            <SetRepSelector
              sets={sets}
              reps={reps}
              onSetsChange={setSets}
              onRepsChange={setReps}
            />
          </section>
        </div>

        {/* Start Button - Fixed at bottom */}
        <div className="flex-shrink-0 pt-2 pb-1">
          <button
            onClick={handleStart}
            disabled={!canStart}
            className={cn(
              "w-full py-3 text-xl font-black uppercase tracking-wide",
              "border-2 transition-all duration-150",
              "flex items-center justify-center gap-3",
              canStart
                ? "bg-primary border-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98]"
                : "bg-secondary border-border text-muted-foreground cursor-not-allowed"
            )}
          >
            <Zap className="h-5 w-5" strokeWidth={2.5} />
            {canStart ? (
              <span className="text-sm">
                {exercises.find((e) => e.id === selectedExercise)?.name} • {weight}{unit.toUpperCase()} • {sets}×{reps}
              </span>
            ) : (
              "SELECT EXERCISE"
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
