"use client"

import { useState, useEffect } from "react"
import { ExerciseSetup } from "@/components/gym/exercise-setup"
import { TrainingDashboard } from "@/components/gym/training-dashboard"
import { Onboarding } from "@/components/gym/onboarding"

interface TrainingConfig {
  exercise: string
  weight: number
  unit: "kg" | "lbs"
  sets: number
  reps: number
}

export default function Home() {
  const [trainingConfig, setTrainingConfig] = useState<TrainingConfig | null>(null)
  const [weightIncrease, setWeightIncrease] = useState<number | null>(null)
  const [showOnboarding, setShowOnboarding] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem('hci-onboarding-done')) {
      setShowOnboarding(true)
    }
  }, [])

  const handleAddWeight = (increase: number, unit: "kg" | "lbs") => {
    if (trainingConfig) {
      // Go to new session with increased weight and show notification
      setWeightIncrease(increase)
      setTrainingConfig({
        ...trainingConfig,
        weight: trainingConfig.weight + increase,
      })
    }
  }

  const clearWeightIncrease = () => {
    setWeightIncrease(null)
  }

  if (trainingConfig) {
    return (
      <TrainingDashboard
        config={trainingConfig}
        onBack={() => setTrainingConfig(null)}
        onAddWeight={handleAddWeight}
        weightIncrease={weightIncrease}
        onClearWeightIncrease={clearWeightIncrease}
      />
    )
  }

  return (
    <>
      {showOnboarding && (
        <Onboarding
          onComplete={() => {
            localStorage.setItem('hci-onboarding-done', '1')
            setShowOnboarding(false)
          }}
        />
      )}
      <ExerciseSetup onStart={setTrainingConfig} />
    </>
  )
}
