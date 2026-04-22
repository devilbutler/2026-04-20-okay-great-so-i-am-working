import type { DebtInputs } from "../data/mockData";

export interface DebtPoint {
  monthIndex: number;
  label: string;
  remainingBalance: number;
  cumulativeInterest: number;
  cumulativePrincipalPaid: number;
  cumulativePayments: number;
  willAmortize: boolean;
}

export interface DebtSummary {
  payoffMonthIndex: number | null;
  monthsToPayoff: number | null;
  totalPaid: number;
  totalInterest: number;
  totalPrincipalPaid: number;
  willAmortize: boolean;
}

export interface DebtScenarioResult {
  points: DebtPoint[];
  summary: DebtSummary;
}

function getMonthlyRate(annualInterestRate: number): number {
  return annualInterestRate / 100 / 12;
}

// The debt engine follows the amortization order exactly:
// interest accrues, fees land, payment applies, then any extra is applied.
export function simulateDebt(
  inputs: DebtInputs,
  monthlyPayment: number,
  extraPayment: number,
): DebtScenarioResult {
  const monthlyRate = getMonthlyRate(inputs.annualInterestRate);
  const maxMonths = 720;
  const points: DebtPoint[] = [];
  let balance = inputs.startingBalance;
  let cumulativeInterest = 0;
  let cumulativePayments = 0;
  let cumulativePrincipalPaid = 0;
  let payoffMonthIndex: number | null = null;
  let willAmortize = true;

  for (let monthIndex = 0; monthIndex <= maxMonths; monthIndex += 1) {
    points.push({
      monthIndex,
      label: monthIndex < 12 ? `M${monthIndex}` : `Y${(monthIndex / 12).toFixed(1)}`,
      remainingBalance: Math.max(balance, 0),
      cumulativeInterest,
      cumulativePrincipalPaid,
      cumulativePayments,
      willAmortize,
    });

    if (balance <= 0) {
      payoffMonthIndex = monthIndex;
      break;
    }

    const effectivePayment =
      monthlyPayment * Math.pow(1 + inputs.annualPaymentIncrease / 100, Math.floor(monthIndex / 12));
    const interest = balance * monthlyRate;
    balance += interest;
    cumulativeInterest += interest;

    balance += inputs.monthlyFees;
    const lumpSum = monthIndex === inputs.lumpSumMonth ? inputs.lumpSumPayment : 0;
    const scheduledPayment = effectivePayment + extraPayment + lumpSum;

    if (scheduledPayment <= interest + inputs.monthlyFees && lumpSum === 0) {
      willAmortize = false;
    }

    const appliedPayment = Math.min(balance, scheduledPayment);
    balance -= appliedPayment;
    cumulativePayments += appliedPayment;

    const principalPaid = Math.max(appliedPayment - interest - inputs.monthlyFees, 0);
    cumulativePrincipalPaid += principalPaid;
  }

  if (balance > 0 && payoffMonthIndex === null) {
    willAmortize = false;
  }

  return {
    points,
    summary: {
      payoffMonthIndex,
      monthsToPayoff: payoffMonthIndex,
      totalPaid: cumulativePayments,
      totalInterest: cumulativeInterest,
      totalPrincipalPaid: cumulativePrincipalPaid,
      willAmortize,
    },
  };
}
