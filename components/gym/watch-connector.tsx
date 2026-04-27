"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Watch, Bluetooth, BluetoothConnected, BluetoothSearching, X, Check, Zap } from "lucide-react"

type ConnectionStatus = "disconnected" | "searching" | "connecting" | "connected" | "error"

interface WatchDevice {
  id: string
  name: string
  battery: number
}

interface WatchConnectorProps {
  onConnectionChange?: (connected: boolean, device?: WatchDevice) => void
}

export function WatchConnector({ onConnectionChange }: WatchConnectorProps) {
  const [status, setStatus] = useState<ConnectionStatus>("disconnected")
  const [device, setDevice] = useState<WatchDevice | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [foundDevices, setFoundDevices] = useState<WatchDevice[]>([])

  // Simulate device scanning
  useEffect(() => {
    if (status === "searching") {
      const timer1 = setTimeout(() => {
        setFoundDevices([
          { id: "velocity-pro-1", name: "VELOCITY PRO", battery: 87 },
        ])
      }, 1500)
      
      const timer2 = setTimeout(() => {
        setFoundDevices(prev => [
          ...prev,
          { id: "velocity-band-2", name: "VELOCITY BAND", battery: 65 },
        ])
      }, 2500)

      return () => {
        clearTimeout(timer1)
        clearTimeout(timer2)
      }
    }
  }, [status])

  const startScan = () => {
    setShowModal(true)
    setStatus("searching")
    setFoundDevices([])
  }

  const connectToDevice = (selectedDevice: WatchDevice) => {
    setStatus("connecting")
    
    // Simulate connection
    setTimeout(() => {
      setStatus("connected")
      setDevice(selectedDevice)
      setShowModal(false)
      onConnectionChange?.(true, selectedDevice)
    }, 1500)
  }

  const disconnect = () => {
    setStatus("disconnected")
    setDevice(null)
    onConnectionChange?.(false)
  }

  const closeModal = () => {
    setShowModal(false)
    if (status !== "connected") {
      setStatus("disconnected")
    }
  }

  const getStatusIcon = () => {
    switch (status) {
      case "connected":
        return <BluetoothConnected className="h-3 w-3 text-[#22c55e]" />
      case "searching":
      case "connecting":
        return <BluetoothSearching className="h-3 w-3 text-primary animate-pulse" />
      case "error":
        return <Bluetooth className="h-3 w-3 text-primary" />
      default:
        return <Bluetooth className="h-3 w-3 text-muted-foreground" />
    }
  }

  return (
    <>
      {/* Connection Button */}
      <button
        onClick={status === "connected" ? disconnect : startScan}
        className={cn(
          "flex items-center gap-2 px-2 py-1.5 border-2 transition-all duration-150",
          "hover:scale-[1.02] active:scale-[0.98]",
          status === "connected"
            ? "border-[#22c55e] bg-[#22c55e]/10"
            : "border-border hover:border-primary hover:bg-primary/5"
        )}
      >
        <div className="relative">
          <Watch className="h-4 w-4" />
          <div
            className={cn(
              "absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full border border-background",
              status === "connected" ? "bg-[#22c55e]" : "bg-muted-foreground"
            )}
          />
        </div>
        
        <span className="text-[10px] font-bold uppercase tracking-wide">
          {status === "connected" ? device?.name : "PAIR"}
        </span>

        {getStatusIcon()}
      </button>

      {/* Connection Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-background/90 backdrop-blur-sm"
            onClick={closeModal}
          />
          
          {/* Modal */}
          <div className="relative w-full max-w-md border-2 border-border bg-card p-6 space-y-6 noise-overlay">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 hover:bg-secondary transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header */}
            <div className="text-center space-y-2">
              <div className="inline-flex p-4 bg-secondary border-2 border-border">
                {status === "searching" || status === "connecting" ? (
                  <BluetoothSearching className="h-10 w-10 text-primary animate-pulse" />
                ) : (
                  <Bluetooth className="h-10 w-10 text-primary" />
                )}
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tight">
                {status === "searching" && "SCANNING..."}
                {status === "connecting" && "CONNECTING..."}
                {status === "disconnected" && "FIND TRACKER"}
              </h2>
              <p className="text-sm text-muted-foreground uppercase">
                {status === "searching" && "LOOKING FOR NEARBY DEVICES"}
                {status === "connecting" && "ESTABLISHING CONNECTION"}
                {status === "disconnected" && "SELECT A DEVICE TO PAIR"}
              </p>
            </div>

            {/* Device List */}
            <div className="space-y-3">
              {status === "searching" && foundDevices.length === 0 && (
                <div className="py-8 text-center">
                  <div className="inline-flex items-center gap-2 text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
                    <span className="text-sm font-semibold uppercase">SEARCHING</span>
                  </div>
                </div>
              )}

              {foundDevices.map((foundDevice) => (
                <button
                  key={foundDevice.id}
                  onClick={() => connectToDevice(foundDevice)}
                  disabled={status === "connecting"}
                  className={cn(
                    "w-full flex items-center justify-between p-4 border-2 border-border",
                    "hover:border-primary hover:bg-primary/5 transition-all duration-150",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
                    status === "connecting" && "animate-pulse"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-secondary">
                      <Watch className="h-6 w-6" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold uppercase tracking-wide">{foundDevice.name}</p>
                      <p className="text-xs text-muted-foreground">
                        BATTERY: {foundDevice.battery}%
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-primary">
                    <Zap className="h-4 w-4" />
                    <span className="text-sm font-bold uppercase">PAIR</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Status Info */}
            {status === "connecting" && (
              <div className="flex items-center justify-center gap-3 py-4 border-2 border-primary/30 bg-primary/5">
                <div className="relative">
                  <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                </div>
                <span className="text-sm font-bold uppercase text-primary">
                  PAIRING IN PROGRESS
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
