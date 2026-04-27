"use client"

import { cn } from "@/lib/utils"

interface LiveMetricsProps {
  currentSet: number
  currentRep: number
  totalSets: number
  totalReps: number
  peakVelocity: number
  avgVelocity: number
  velocityLoss: number
}

export function LiveMetrics({
  currentSet,
  currentRep,
  totalSets,
  totalReps,
  peakVelocity,
  avgVelocity,
  velocityLoss,
}: LiveMetricsProps) {
  return (
    <div className="grid grid-cols-5 gap-1.5">
      {/* Set Counter */}
      <MetricCard
        label="SET"
        value={`${currentSet}/${totalSets}`}
        variant="default"
      />
      
      {/* Rep Counter */}
      <MetricCard
        label="REP"
        value={`${currentRep}/${totalReps}`}
        variant="default"
      />
      
      {/* Peak Velocity */}
      <MetricCard
        label="PEAK"
        value={peakVelocity.toFixed(2)}
        variant="highlight"
      />
      
      {/* Average Velocity */}
      <MetricCard
        label="AVG"
        value={avgVelocity.toFixed(2)}
        variant="default"
      />
      
      {/* Velocity Loss */}
      <MetricCard
        label="LOSS"
        value={`${velocityLoss.toFixed(0)}%`}
        variant={velocityLoss > 20 ? "warning" : velocityLoss > 10 ? "caution" : "success"}
      />
    </div>
  )
}

interface MetricCardProps {
  label: string
  value: string
  variant: "default" | "highlight" | "warning" | "caution" | "success"
}

function MetricCard({ label, value, variant }: MetricCardProps) {
  return (
    <div
      className={cn(
        "px-2 py-1.5 border bg-card text-center",
        variant === "highlight" && "border-primary bg-primary/5",
        variant === "warning" && "border-warning bg-warning/5 warning-flash",
        variant === "caution" && "border-warning/50 bg-warning/5",
        variant === "success" && "border-success bg-success/5",
        variant === "default" && "border-border"
      )}
    >
      <p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <span
        className={cn(
          "text-base font-black scoreboard-number slam-in block",
          variant === "highlight" && "text-primary",
          variant === "warning" && "text-warning",
          variant === "caution" && "text-warning",
          variant === "success" && "text-success",
          variant === "default" && "text-foreground"
        )}
      >
        {value}
      </span>
    </div>
  )
}
