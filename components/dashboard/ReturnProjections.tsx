"use client"

import * as React from "react"
import { formatCurrency, SimulationResult } from "@/lib/finance"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface ReturnProjectionsProps {
  data: SimulationResult[];
  color: string; // Tailwind class
  fillColor?: string; // Hex color for explicit styling
}

export function ReturnProjections({ data, color, fillColor }: ReturnProjectionsProps) {
  const finalResult = data[data.length - 1];
  const maxVal = Math.max(...data.map(d => d.optimistic));

  return (
    <Card className="h-fit w-full transition-all hover:shadow-md">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium text-muted-foreground">Projected Returns</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col space-y-4">
          <div>
            <span className="text-sm font-medium text-muted-foreground">Estimated Total Value</span>
             <p className="text-5xl font-bold tracking-tighter text-primary">
              {formatCurrency(finalResult.value)}
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
             <div className="flex flex-col space-y-1">
                <span className="text-xs uppercase text-muted-foreground font-semibold">Pessimistic</span>
                <span className="text-xl font-bold text-red-500">{formatCurrency(finalResult.pessimistic)}</span>
             </div>
             <div className="flex flex-col space-y-1">
                <span className="text-xs uppercase text-muted-foreground font-semibold">Optimistic</span>
                <span className="text-xl font-bold text-green-500">{formatCurrency(finalResult.optimistic)}</span>
             </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
