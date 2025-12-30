"use client"

import * as React from "react";
import { DashboardHeader, DashboardShell } from "@/components/dashboard/DashboardShell";
import { RiskVisualizer } from "@/components/dashboard/RiskVisualizer";
import { ReturnProjections } from "@/components/dashboard/ReturnProjections";
import { TimeHorizonSlider } from "@/components/dashboard/TimeHorizonSlider";
import { ASSET_TYPES } from "@/lib/constants";
import { calculateProjections } from "@/lib/finance";

export default function BondsPage() {
  const asset = ASSET_TYPES.BONDS;
  const [timeHorizon, setTimeHorizon] = React.useState(10);
  const principal = 10000;
  const monthlyContribution = 500;

  const projections = React.useMemo(() => {
    return calculateProjections(
      principal,
      monthlyContribution,
      timeHorizon,
      asset.avgReturn,
      asset.volatility
    );
  }, [timeHorizon, asset]);

  return (
    <DashboardShell>
      <DashboardHeader 
        heading="Government Bonds" 
        text="Moderate stability with better returns than savings. Good for medium-term goals."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 lg:col-span-3 space-y-4">

            <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6">
                <TimeHorizonSlider 
                    value={timeHorizon} 
                    onValueChange={setTimeHorizon}
                    min={1}
                    max={30}
                />
            </div>
            <div className="p-4 bg-muted/50 rounded-lg text-sm text-muted-foreground">
                <p><strong>Scenario:</strong> Starting with $10,000 and contributing $500/month.</p>
            </div>
        </div>
        <div className="col-span-4 space-y-4">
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
