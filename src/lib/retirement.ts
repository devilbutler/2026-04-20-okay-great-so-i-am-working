import type { RetirementInputs } from "../data/mockData";

export interface RetirementPoint {
  monthIndex: number;
  age: number;
  label: string;
  nominalBalance: number;
  displayBalance: number;
  cumulativeContributions: number;
  cumulativeGains: number;
}

export interface RetirementSeriesPoint {
  monthIndex: number;
  age: number;
  label: string;
  [key: string]: number | string;
}

function toMonthlyRate(annualReturn: number, annualFeeDrag: number): number {
  const netAnnualReturn = (1 + annualReturn / 100) * (1 - annualFeeDrag / 100) - 1;
  return Math.pow(1 + netAnnualReturn, 1 / 12) - 1;
}

function inflationDiscount(annualInflation: number, monthIndex: number): number {
  return Math.pow(1 + annualInflation / 100, monthIndex / 12);
}

// The calculator is simulated month-by-month so every visible point can be audited.
export function simulateRetirement(
  inputs: RetirementInputs,
  annualReturn: number,
): RetirementPoint[] {
  const months = Math.max(Math.round((inputs.retirementAge - inputs.currentAge) * 12), 1);
  const monthlyRate = toMonthlyRate(annualReturn, inputs.annualFeeDrag);
  let balance = inputs.startingBalance;
  let contribution = inputs.monthlyContribution;
  let cumulativeContributions = 0;
  const points: RetirementPoint[] = [];

  for (let monthIndex = 0; monthIndex <= months; monthIndex += 1) {
    if (monthIndex > 0) {
      const growth = balance * monthlyRate;
      balance += growth;

      if (monthIndex % 12 === 1 && monthIndex > 1) {
        contribution *= 1 + inputs.annualContributionIncrease / 100;
      }

      balance += contribution;
      cumulativeContributions += contribution;
    }

    const discount = inputs.realDollars
      ? inflationDiscount(inputs.annualInflation, monthIndex)
      : 1;
    const displayBalance = balance / discount;
    const cumulativeGains = balance - inputs.startingBalance - cumulativeContributions;

    points.push({
      monthIndex,
      age: inputs.currentAge + monthIndex / 12,
      label: monthIndex % 12 === 0 ? `Age ${Math.floor(inputs.currentAge + monthIndex / 12)}` : "",
      nominalBalance: balance,
      displayBalance,
      cumulativeContributions,
      cumulativeGains,
    });
  }

  return points;
}
