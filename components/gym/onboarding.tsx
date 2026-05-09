"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Zap, TrendingDown, AlertTriangle } from "lucide-react"

interface OnboardingProps {
  onComplete: () => void
}

const steps = [
  {
    id: 1,
    title: "WHAT IS VELOCITY?",
    Icon: Zap,
    iconColor: "text-primary",
    body: "This app uses your smartwatch accelerometer to measure how fast you lift each rep, in meters per second (m/s). Faster reps = more power output.",
    extra: null,
  },
  {
    id: 2,
    title: "WHAT IS VELOCITY LOSS?",
    Icon: TrendingDown,
    iconColor: "text-warning",
    body: "Velocity loss = (peak velocity − current rep velocity) ÷ peak velocity × 100. It measures how much slower each rep is compared to the fastest (peak) rep in the same set. Example: peak rep 0.80 m/s, last rep 0.63 m/s → 21% loss — a sign of fatigue.",
    extra: "loss-visual",
  },
  {
    id: 3,
    title: "WHAT DOES 'RACK IT' MEAN?",
    Icon: AlertTriangle,
    iconColor: "text-[#dc2626]",
    body: "When your velocity loss exceeds 20%, the app shows a full-screen warning. This means: STOP the current set and put the weight back on the rack. Continuing when fatigued risks injury.",
    extra: "rack-mock",
  },
]

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1)

  const current = steps[step - 1]
  const { Icon } = current
  const isLast = step === steps.length

  const handleNext = () => {
    if (isLast) {
      onComplete()
    } else {
      setStep(s => s + 1)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4">
      <div className="w-full max-w-sm border-2 border-border bg-[#0a0a0a] flex flex-col">
        {/* Step dots */}
        <div className="flex items-center justify-center gap-2 pt-5 pb-1">
          {steps.map(s => (
            <span
              key={s.id}
              className={cn(
                "w-2 h-2 rounded-full border border-border transition-all",
                s.id === step ? "bg-primary border-primary" : "bg-secondary"
              )}
            />
          ))}
        </div>

        {/* Content */}
        <div className="flex flex-col items-center text-center px-6 py-5 space-y-4">
          <Icon className={cn("h-12 w-12", current.iconColor)} strokeWidth={2.5} />

          <h2 className="text-xl font-black uppercase tracking-tight text-foreground">
            {current.title}
          </h2>

          <p className="text-sm font-semibold text-muted-foreground leading-relaxed">
            {current.body}
          </p>

          {/* Step 2 visual */}
          {current.extra === "loss-visual" && (
            <div className="w-full space-y-1.5 border border-border bg-card px-4 py-3">
              <div className="flex items-center justify-between text-xs font-black uppercase">
                <span className="text-muted-foreground">REP 1:</span>
                <span className="text-success scoreboard-number">0.80 m/s</span>
              </div>
              <div className="flex items-center justify-between text-xs font-black uppercase">
                <span className="text-muted-foreground">REP 5:</span>
                <span className="text-warning scoreboard-number">0.63 m/s <span className="text-[10px]">(-21%)</span></span>
              </div>
            </div>
          )}

          {/* Step 3 mock alert */}
          {current.extra === "rack-mock" && (
            <div className="w-full border-2 border-[#dc2626] bg-[#dc2626]/10 px-4 py-3 flex flex-col items-center space-y-1">
              <p className="text-sm font-black uppercase tracking-tight text-[#dc2626]">
                STOP LIFTING
              </p>
              <p className="text-xs font-black uppercase text-foreground tracking-wide">
                RACK THE WEIGHT NOW
              </p>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between gap-2 px-6 pb-6">
          <button
            onClick={onComplete}
            className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors px-2 py-1"
          >
            SKIP
          </button>

          <button
            onClick={handleNext}
            className={cn(
              "flex-1 py-3 text-sm font-black uppercase tracking-wide",
              "border-2 border-primary bg-primary text-primary-foreground",
              "hover:bg-primary/90 active:scale-[0.98] transition-all duration-150"
            )}
          >
            {isLast ? "START TRAINING" : "NEXT"}
          </button>
        </div>
      </div>
    </div>
  )
}
