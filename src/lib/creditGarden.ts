import type {
  CreditFactorKey,
  CreditMonth,
  CreditFactorSnapshot,
} from "../data/mockData";
import { clamp } from "./format";

export interface FactorVisualState {
  growthLevel: number;
  healthLevel: number;
  bloomLevel: number;
  saturation: number;
  motionIntensity: number;
  witherAmount: number;
}

export interface GardenAtmosphere {
  background: string;
  glow: string;
  bandLabel: string;
}

export function scoreBand(score: number): GardenAtmosphere {
  if (score < 580) {
    return {
      background: "linear-gradient(180deg, rgba(174, 160, 150, 0.75), rgba(222, 214, 205, 0.95))",
      glow: "rgba(151, 138, 130, 0.28)",
      bandLabel: "Poor",
    };
  }

  if (score < 670) {
    return {
      background: "linear-gradient(180deg, rgba(196, 186, 166, 0.72), rgba(240, 232, 217, 0.95))",
      glow: "rgba(198, 169, 124, 0.28)",
      bandLabel: "Fair",
    };
  }

  if (score < 740) {
    return {
      background: "linear-gradient(180deg, rgba(196, 209, 190, 0.72), rgba(240, 246, 236, 0.96))",
      glow: "rgba(145, 182, 142, 0.28)",
      bandLabel: "Good",
    };
  }

  if (score < 800) {
    return {
      background: "linear-gradient(180deg, rgba(180, 214, 198, 0.72), rgba(233, 247, 239, 0.96))",
      glow: "rgba(102, 175, 140, 0.28)",
      bandLabel: "Very Good",
    };
  }

  return {
    background: "linear-gradient(180deg, rgba(177, 223, 205, 0.72), rgba(233, 250, 244, 0.98))",
    glow: "rgba(71, 173, 133, 0.3)",
    bandLabel: "Exceptional",
  };
}

function utilizationHealth(snapshot: CreditFactorSnapshot): number {
  const numericValue = Number(snapshot.valueLabel.replace("%", ""));
  return clamp(100 - numericValue * 1.8 + snapshot.change * 2, 8, 100);
}

export function mapFactorToVisualState(
  factorKey: CreditFactorKey,
  snapshot: CreditFactorSnapshot,
): FactorVisualState {
  const baseHealth =
    factorKey === "utilization" ? utilizationHealth(snapshot) : snapshot.health;
  const changeBoost = clamp(snapshot.change / 12, -1, 1);
  const growthLevel = clamp(baseHealth / 100, 0.08, 1);
  const bloomLevel = clamp(
    factorKey === "paymentHistory"
      ? growthLevel * 0.95 + changeBoost * 0.18
      : growthLevel * 0.72 + changeBoost * 0.2,
    0.06,
    1,
  );
  const saturation = clamp(growthLevel * 0.9 + 0.16, 0.15, 1);
  const motionIntensity = clamp(0.14 + Math.max(snapshot.change, 0) / 24, 0.08, 0.55);
  const witherAmount = clamp(0.55 - growthLevel * 0.48 + Math.max(-snapshot.change, 0) / 18, 0.02, 0.6);

  return {
    growthLevel,
    healthLevel: growthLevel,
    bloomLevel,
    saturation,
    motionIntensity,
    witherAmount,
  };
}

export function buildWhatChangedSummary(month: CreditMonth, previousMonth?: CreditMonth) {
  const summaries = (Object.keys(month.factors) as CreditFactorKey[]).map((factorKey) => {
    const current = month.factors[factorKey];
    const previous = previousMonth?.factors[factorKey];
    const diff = previous ? current.change : 0;

    return {
      factorKey,
      label: factorKey,
      helping: current.helping,
      change: diff,
      explanation: current.explanation,
    };
  });

  return summaries;
}
