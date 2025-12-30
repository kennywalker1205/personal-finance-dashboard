export const ASSET_TYPES = {
  SAVINGS: {
    id: "savings",
    name: "High Yield Savings",
    avgReturn: 0.02, // 2%
    volatility: 0.0, // 0%
    riskLevel: "Low",
    color: "bg-blue-500",
    hex: "#3b82f6",
  },
  BONDS: {
    id: "bonds",
    name: "Government Bonds",
    avgReturn: 0.045, // 4.5%
    volatility: 0.05, // 5%
    riskLevel: "Low-Medium",
    color: "bg-green-500",
    hex: "#22c55e",
  },
  INDEX_FUNDS: {
    id: "index-funds",
    name: "S&P 500 Index Fund",
    avgReturn: 0.10, // 10% historical
    volatility: 0.15, // 15%
    riskLevel: "Medium-High",
    color: "bg-yellow-500",
    hex: "#eab308",
  },
  CRYPTO: {
    id: "crypto",
    name: "Blue-Chip Crypto",
    avgReturn: 0.25, // 25% speculative
    volatility: 0.60, // 60%
    riskLevel: "Very High",
    color: "bg-purple-500",
    hex: "#a855f7",
  },
} as const;

export type AssetType = keyof typeof ASSET_TYPES;
