"use client"

import { useMemo } from "react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Cell,
  ReferenceLine,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface VelocityDataPoint {
  rep: number
  velocity: number
  set: number
}

interface VelocityChartProps {
  data: VelocityDataPoint[]
  peakVelocity: number
  fatigueThreshold: number
}

const chartConfig = {
  velocity: {
    label: "Velocity",
    color: "var(--chart-1)",
  },
}

interface FatigueZoneLabelProps {
  viewBox?: { x: number; y: number; width: number; height: number }
}

function FatigueZoneLabel({ viewBox }: FatigueZoneLabelProps) {
  if (!viewBox) return null
  const { x, y, width } = viewBox
  const labelX = x + width - 2
  // Pin to top of chart (chart margin-top is 20px), never let bars cover it
  const labelY = Math.max(20, y - 50)
  return (
    <g>
      <rect x={labelX - 84} y={labelY - 11} width={86} height={13} fill="rgba(0,0,0,0.85)" rx={2} />
      <text x={labelX} y={labelY} fill="#f59e0b" fontSize={10} fontWeight={700} textAnchor="end" dominantBaseline="auto">
        FATIGUE ZONE
      </text>
    </g>
  )
}

export function VelocityChart({ data, peakVelocity, fatigueThreshold }: VelocityChartProps) {
  const setColors = useMemo(() => {
    const colors = ["#dc2626", "#ef4444", "#f87171", "#fca5a5", "#fecaca"]
    const uniqueSets = [...new Set(data.map((d) => d.set))]
    return Object.fromEntries(uniqueSets.map((set, i) => [set, colors[i % colors.length]]))
  }, [data])

  const fatigueVelocity = peakVelocity * (1 - fatigueThreshold / 100)

  return (
    <div className="w-full h-full">
      <ChartContainer config={chartConfig} className="h-full w-full">
        <BarChart
          data={data}
          margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
          barCategoryGap="10%"
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#262626"
            vertical={false}
          />
          <XAxis
            dataKey="rep"
            tick={{ fill: "#737373", fontSize: 14, fontWeight: 700 }}
            axisLine={{ stroke: "#262626" }}
            tickLine={false}
            label={{
              value: "REP",
              position: "bottom",
              fill: "#737373",
              fontSize: 12,
              fontWeight: 700,
            }}
          />
          <YAxis
            tick={{ fill: "#737373", fontSize: 14, fontWeight: 700 }}
            axisLine={{ stroke: "#262626" }}
            tickLine={false}
            domain={[0, "dataMax + 0.2"]}
            tickFormatter={(value) => `${value.toFixed(1)}`}
            label={{
              value: "M/S",
              angle: -90,
              position: "insideLeft",
              fill: "#737373",
              fontSize: 12,
              fontWeight: 700,
            }}
          />
          <ChartTooltip
            content={
              <ChartTooltipContent
                formatter={(value) => [`${Number(value).toFixed(2)} m/s`, "VELOCITY"]}
              />
            }
          />
          <ReferenceLine
            y={fatigueVelocity}
            stroke="#f59e0b"
            strokeDasharray="5 5"
            strokeWidth={2}
            label={<FatigueZoneLabel />}
          />
          <Bar
            dataKey="velocity"
            radius={[4, 4, 0, 0]}
            className="transition-all duration-200"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.velocity < fatigueVelocity ? "#f59e0b" : setColors[entry.set]}
                className="transition-all duration-150 hover:opacity-80"
              />
            ))}
          </Bar>
        </BarChart>
      </ChartContainer>
    </div>
  )
}
