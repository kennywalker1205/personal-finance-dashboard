export interface SimulationResult {
  year: number;
  value: number;
  optimistic: number;
  pessimistic: number;
}

export function calculateProjections(
  principal: number,
  monthlyContribution: number,
  years: number,
  annualReturn: number,
  volatility: number
): SimulationResult[] {
  const results: SimulationResult[] = [];
  let currentBalance = principal;
  
  // Simple Monte Carlo-ish bounds or just standard dev bounds
  // For simplicity, we'll use Mean +/- 1 StdDev for pessimistic/optimistic
  
  for (let year = 0; year <= years; year++) {
    if (year === 0) {
      results.push({ year, value: principal, optimistic: principal, pessimistic: principal });
      continue;
    }

    // Compound interest formula with monthly contributions
    // FV = P * (1 + r)^t + PMT * (((1 + r)^t - 1) / r)
    // where r is monthly rate?
    // Let's stick to annual compounding for simplicity of display, or monthly.
    
    const monthlyRate = annualReturn / 12;
    const months = year * 12;
    
    // Future value of Principal
    const fvPrincipal = principal * Math.pow(1 + monthlyRate, months);
    
    // Future value of Contributions
    const fvContribs = monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
    
    const totalValue = fvPrincipal + fvContribs;
    
    // Volatility impact: +/- volatility * sqrt(year) roughly?
    // Standard deviation of returns usually scales with sqrt(time).
    // Total Return Risk = Value * Volatility * sqrt(year)
    
    const riskRange = totalValue * volatility * Math.sqrt(year);
    
    results.push({
      year,
      value: Math.round(totalValue),
      optimistic: Math.round(totalValue + riskRange),
      pessimistic: Math.round(totalValue - riskRange),
    });
  }
  
  return results;
}

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
};
