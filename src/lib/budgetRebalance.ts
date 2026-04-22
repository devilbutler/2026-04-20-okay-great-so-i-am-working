const EPSILON = 0.000001;

interface RebalanceOptions {
  percentages: number[];
  changedIndex: number;
  nextPercentage: number;
  fallbackPercentages?: number[];
  total?: number;
}

function sum(values: number[]): number {
  return values.reduce((running, value) => running + value, 0);
}

function normalizeToTotal(values: number[], total: number, preferredIndex = 0): number[] {
  const safeValues = values.map((value) => Math.max(value, 0));
  const currentTotal = sum(safeValues);

  if (currentTotal <= EPSILON) {
    const equalShare = total / Math.max(safeValues.length, 1);
    return safeValues.map(() => equalShare);
  }

  const normalized = [...safeValues];
  const difference = total - currentTotal;
  normalized[preferredIndex] = Math.max(0, normalized[preferredIndex] + difference);

  return normalized.map((value) => Number(value.toFixed(6)));
}

function apportionWithLargestRemainder(values: number[], targetUnits: number, scale: number): number[] {
  const rawUnits = values.map((value) => Math.max(value, 0) * scale);
  const flooredUnits = rawUnits.map((value) => Math.floor(value));
  const resultUnits = [...flooredUnits];
  let unitsLeft = targetUnits - sum(flooredUnits);

  const fractions = rawUnits
    .map((value, index) => ({
      index,
      fraction: value - flooredUnits[index],
    }))
    .sort((left, right) => right.fraction - left.fraction || left.index - right.index);

  let cursor = 0;
  while (unitsLeft > 0 && fractions.length > 0) {
    resultUnits[fractions[cursor % fractions.length].index] += 1;
    unitsLeft -= 1;
    cursor += 1;
  }

  cursor = 0;
  while (unitsLeft < 0 && fractions.length > 0) {
    const index = fractions[fractions.length - 1 - (cursor % fractions.length)].index;
    if (resultUnits[index] > 0) {
      resultUnits[index] -= 1;
      unitsLeft += 1;
    }
    cursor += 1;
  }

  return resultUnits.map((value) => value / scale);
}

export function rebalancePercentages({
  percentages,
  changedIndex,
  nextPercentage,
  fallbackPercentages,
  total = 100,
}: RebalanceOptions): number[] {
  if (!percentages.length) {
    return [];
  }

  if (percentages.length === 1) {
    return [total];
  }

  const clampedTarget = Math.min(Math.max(nextPercentage, 0), total);
  const otherIndexes = percentages
    .map((_, index) => index)
    .filter((index) => index !== changedIndex);
  const remainingTotal = total - clampedTarget;

  // The changed category is treated as locked. The remaining total is then
  // redistributed across every other category in proportion to their previous
  // shares, so the relative balance between the untouched categories is preserved.
  let weights = otherIndexes.map((index) => Math.max(percentages[index], 0));
  let weightTotal = sum(weights);

  if (weightTotal <= EPSILON) {
    weights = otherIndexes.map((index) => Math.max(fallbackPercentages?.[index] ?? 1, 0));
    weightTotal = sum(weights);
  }

  if (weightTotal <= EPSILON) {
    weights = otherIndexes.map(() => 1);
    weightTotal = sum(weights);
  }

  const nextValues = [...percentages];
  nextValues[changedIndex] = clampedTarget;

  otherIndexes.forEach((index, position) => {
    nextValues[index] = remainingTotal * (weights[position] / weightTotal);
  });

  return normalizeToTotal(nextValues, total, changedIndex);
}

export function deriveDollarValues(totalBudget: number, percentages: number[]): number[] {
  return percentages.map((percentage) => (totalBudget * percentage) / 100);
}

export function formatPercentagesForDisplay(percentages: number[], decimals = 1): number[] {
  const scale = 10 ** decimals;
  return apportionWithLargestRemainder(percentages, 100 * scale, scale);
}

export function formatBudgetDollarsForDisplay(totalBudget: number, dollarValues: number[]): number[] {
  const roundedBudget = Math.max(0, Math.round(totalBudget));
  return apportionWithLargestRemainder(dollarValues, roundedBudget, 1);
}
