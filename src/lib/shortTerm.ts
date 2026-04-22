import {
  categoryCosts,
  spendHistory,
  type SpendMetricKey,
  type SpendMonth,
} from "../data/mockData";
import { clamp } from "./format";

export interface SpendChartPoint {
  key: string;
  label: string;
  shortLabel: string;
  actual: number;
  planned: number;
  target: number;
  normalLow: number;
  normalHigh: number;
  variance: number;
  actualChangePct: number;
  plannedChangePct: number;
}

export interface ChangeVisualCard {
  key: "dining" | "transport" | "shopping" | "social";
  title: string;
  deltaUnits: number;
  unitLabel: string;
  colorTone: "under" | "over";
}

export interface SpikeAnnotation {
  key: string;
  label: string;
  value: number;
  kind: "spike" | "drop";
}

export function getMetricLabel(metric: SpendMetricKey): string {
  switch (metric) {
    case "dining":
      return "Dining";
    case "transport":
      return "Transport";
    case "shopping":
      return "Shopping";
    case "social":
      return "Social";
    case "total":
    default:
      return "Total spend";
  }
}

function getMetricValue(month: SpendMonth, metric: SpendMetricKey, mode: "actual" | "planned"): number {
  if (metric === "total") {
    const fixed = mode === "actual" ? month.fixedActual : month.fixedPlanned;
    return (
      fixed +
      getMetricValue(month, "dining", mode) +
      getMetricValue(month, "transport", mode) +
      getMetricValue(month, "shopping", mode) +
      getMetricValue(month, "social", mode)
    );
  }

  const units =
    mode === "actual"
      ? month[`${metric}ActualUnits` as const]
      : month[`${metric}PlannedUnits` as const];

  return units * categoryCosts[metric];
}

function getPctChange(current: number, previous: number): number {
  if (previous === 0) {
    return 0;
  }

  return ((current - previous) / previous) * 100;
}

export function buildSpendChartData(
  metric: SpendMetricKey,
  dateRange: 6 | 12,
): SpendChartPoint[] {
  const source = spendHistory.slice(-dateRange);

  return source.map((month, index) => {
    const actual = getMetricValue(month, metric, "actual");
    const planned = getMetricValue(month, metric, "planned");
    const previousMonth = source[index - 1];
    const previousActual = previousMonth ? getMetricValue(previousMonth, metric, "actual") : actual;
    const previousPlanned = previousMonth ? getMetricValue(previousMonth, metric, "planned") : planned;

    return {
      key: month.key,
      label: month.label,
      shortLabel: month.shortLabel,
      actual,
      planned,
      target: planned,
      normalLow: planned * 0.94,
      normalHigh: planned * 1.06,
      variance: actual - planned,
      actualChangePct: getPctChange(actual, previousActual),
      plannedChangePct: getPctChange(planned, previousPlanned),
    };
  });
}

export function getWhatChangedCards(dateRange: 6 | 12): ChangeVisualCard[] {
  const visible = spendHistory.slice(-dateRange);
  const current = visible[visible.length - 1];
  const previous = visible[visible.length - 2];

  if (!current || !previous) {
    return [];
  }

  return [
    {
      key: "dining",
      title: "Dining",
      deltaUnits: current.diningActualUnits - previous.diningActualUnits,
      unitLabel: "meals",
      colorTone:
        current.diningActualUnits <= current.diningPlannedUnits ? "under" : "over",
    },
    {
      key: "transport",
      title: "Transport",
      deltaUnits: current.transportActualUnits - previous.transportActualUnits,
      unitLabel: "rides",
      colorTone:
        current.transportActualUnits <= current.transportPlannedUnits ? "under" : "over",
    },
    {
      key: "shopping",
      title: "Shopping",
      deltaUnits: current.shoppingActualUnits - previous.shoppingActualUnits,
      unitLabel: "orders",
      colorTone:
        current.shoppingActualUnits <= current.shoppingPlannedUnits ? "under" : "over",
    },
    {
      key: "social",
      title: "Social",
      deltaUnits: current.socialActualUnits - previous.socialActualUnits,
      unitLabel: "nights",
      colorTone:
        current.socialActualUnits <= current.socialPlannedUnits ? "under" : "over",
    },
  ];
}

export function getSpendSummary(points: SpendChartPoint[]) {
  const latest = points[points.length - 1];
  const avgVariance =
    points.reduce((sum, point) => sum + point.variance, 0) / Math.max(points.length, 1);
  const averagePerformance =
    points.reduce((sum, point) => sum + (point.planned - point.actual) / point.planned, 0) /
    Math.max(points.length, 1);
  const score = clamp(Math.round(74 + averagePerformance * 100), 52, 96);

  return {
    latestActual: latest?.actual ?? 0,
    latestPlanned: latest?.planned ?? 0,
    latestVariance: latest?.variance ?? 0,
    avgVariance,
    averagePerformance,
    score,
  };
}

export function getTreePerformance(points: SpendChartPoint[]): number {
  const averagePerformance =
    points.reduce((sum, point) => sum + (point.planned - point.actual) / point.planned, 0) /
    Math.max(points.length, 1);

  return clamp(averagePerformance, -0.18, 0.18);
}

export function getSpendGradientStops(points: SpendChartPoint[]) {
  return points.map((point, index) => {
    const offset = (index / Math.max(points.length - 1, 1)) * 100;
    const ratio = point.variance / Math.max(point.planned, 1);
    const hue = ratio <= 0 ? "#2f6654" : ratio < 0.05 ? "#7a7050" : ratio < 0.12 ? "#a96b54" : "#bf604a";

    return {
      offset,
      color: hue,
    };
  });
}

export function getTopAnnotations(points: SpendChartPoint[]): SpikeAnnotation[] {
  return points
    .slice(1)
    .map((point) => ({
      key: point.key,
      label: point.actualChangePct >= 0 ? "Spike" : "Drop",
      value: point.actual,
      magnitude: Math.abs(point.actualChangePct),
      kind: (point.actualChangePct >= 0 ? "spike" : "drop") as "spike" | "drop",
    }))
    .sort((left, right) => right.magnitude - left.magnitude)
    .slice(0, 3);
}
