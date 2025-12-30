"use client"

import * as React from "react";
import { DashboardHeader, DashboardShell } from "@/components/dashboard/DashboardShell";
import { RiskVisualizer } from "@/components/dashboard/RiskVisualizer";
import { ReturnProjections } from "@/components/dashboard/ReturnProjections";
import { TimeHorizonSlider } from "@/components/dashboard/TimeHorizonSlider";
import { ASSET_TYPES } from "@/lib/constants";
import { calculateProjections, formatCurrency } from "@/lib/finance";
import { Input } from "@/components/ui/input";

export default function SavingsPage() {
  const asset = ASSET_TYPES.SAVINGS;
  const [timeHorizon, setTimeHorizon] = React.useState(5);
  // Default to 10000, but allow user input
  const [principal, setPrincipal] = React.useState(10000);
  const monthlyContribution = 500;

  const projections = React.useMemo(() => {
    return calculateProjections(
      principal,
      monthlyContribution,
      timeHorizon,
      asset.avgReturn,
      asset.volatility
    );
  }, [principal, timeHorizon, asset]);

  const handlePrincipalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setPrincipal(isNaN(val) ? 0 : val);
  };

  return (
    <DashboardShell>
      <DashboardHeader 
        heading="Savings Account" 
        text="Low risk, guaranteed returns. Ideal for emergency funds and short-term goals."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 lg:col-span-3 space-y-6">


            <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 space-y-4">
                <div className="space-y-2">
                    <label htmlFor="principal-input" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        Current Savings ($)
                    </label>
                    <Input 
                        id="principal-input"
                        type="number" 
                        value={principal} 
                        onChange={handlePrincipalChange}
                        className="text-lg"
                    />
                </div>

                <TimeHorizonSlider 
                    value={timeHorizon} 
                    onValueChange={setTimeHorizon}
                    min={1}
                    max={30}
                />
            </div>
            
            <div className="p-4 bg-muted/50 rounded-lg text-sm text-muted-foreground">
                <p><strong>Scenario:</strong> Starting with <strong>{formatCurrency(principal)}</strong> and contributing $500/month.</p>
            </div>
        </div>
        <div className="col-span-4 space-y-6">
            <RiskVisualizer 
                riskLevel={asset.riskLevel} 
                volatility={asset.volatility} 
                color={asset.color}
            />
            <ReturnProjections data={projections} color={asset.color} fillColor={asset.hex} />
        </div>
      </div>
    </DashboardShell>
  );
}
