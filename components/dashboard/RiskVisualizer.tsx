import * as React from "react"
import { cn } from "@/lib/utils"

interface RiskVisualizerProps {
  riskLevel: string;
  volatility: number;
  color: string; // e.g. "bg-blue-500"
}

export function RiskVisualizer({ riskLevel, volatility, color }: RiskVisualizerProps) {
  // Map volatility to a simplified percentage width for display
  const volPercent = Math.min(Math.round(volatility * 100), 100);

  return (
    <div className="space-y-4 rounded-xl border p-6 bg-card text-card-foreground shadow-sm">
      <div className="space-y-2">
        <h3 className="font-semibold leading-none tracking-tight">Risk Profile</h3>
        <p className="text-sm text-muted-foreground">
          Estimated volatility and risk tolerance required.
        </p>
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <span className="font-medium">Risk Level</span>
        <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-semibold text-white", color)}>
          {riskLevel}
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>Volatility</span>
          <span className="font-mono">{volPercent}%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-secondary">
          <div
            className={cn("h-full rounded-full transition-all", color)}
            style={{ width: `${volPercent}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          {volPercent < 10 && "Low volatility. Capital preservation is priority."}
          {volPercent >= 10 && volPercent < 20 && "Moderate volatility. Balanced growth."}
          {volPercent >= 20 && volPercent < 50 && "High volatility. Significant fluctuations expected."}
          {volPercent >= 50 && "Extreme volatility. High risk of capital loss."}
        </p>
      </div>
    </div>
  )
}
