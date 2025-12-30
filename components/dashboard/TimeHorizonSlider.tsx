"use client"

import * as React from "react"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"

interface TimeHorizonSliderProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

export function TimeHorizonSlider({
  value,
  onValueChange,
  min = 1,
  max = 30,
  step = 1,
}: TimeHorizonSliderProps) {
  return (
    <div className="grid gap-4 py-4">
      <div className="flex items-center justify-between">
        <Label htmlFor="time-horizon" className="text-lg font-semibold">Time Horizon</Label>
        <span className="text-sm font-mono bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
          {value} Years
        </span>
      </div>
      <Slider
        id="time-horizon"
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={(vals) => onValueChange(vals[0])}
        className="[&_[role=slider]]:h-5 [&_[role=slider]]:w-5"
        aria-label="Time Horizon Slider"
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{min} Year</span>
        <span>{max} Years</span>
      </div>
    </div>
  )
}
