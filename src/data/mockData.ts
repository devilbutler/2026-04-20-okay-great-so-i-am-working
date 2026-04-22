export type SpendMetricKey = "total" | "dining" | "transport" | "shopping" | "social";

export type CreditFactorKey =
  | "paymentHistory"
  | "utilization"
  | "lengthHistory"
  | "creditMix"
  | "newCredit";

export interface SpendMonth {
  key: string;
  label: string;
  shortLabel: string;
  fixedPlanned: number;
  fixedActual: number;
  diningPlannedUnits: number;
  diningActualUnits: number;
  transportPlannedUnits: number;
  transportActualUnits: number;
  shoppingPlannedUnits: number;
  shoppingActualUnits: number;
  socialPlannedUnits: number;
  socialActualUnits: number;
}

export interface RetirementInputs {
  currentAge: number;
  retirementAge: number;
  startingBalance: number;
  monthlyContribution: number;
  selectedAnnualReturn: number;
  annualContributionIncrease: number;
  annualInflation: number;
  annualFeeDrag: number;
  realDollars: boolean;
}

export interface DebtInputs {
  startingBalance: number;
  annualInterestRate: number;
  minimumPayment: number;
  monthlyPayment: number;
  extraPayment: number;
  paymentStartDate: string;
  lumpSumPayment: number;
  lumpSumMonth: number;
  annualPaymentIncrease: number;
  monthlyFees: number;
  debtPreset: DebtPresetKey;
}

export type DebtPresetKey = "creditCard" | "studentLoan" | "autoLoan" | "personalLoan";

export interface CreditFactorSnapshot {
  valueLabel: string;
  health: number;
  change: number;
  helping: boolean;
  explanation: string;
}

export interface CreditMonth {
  key: string;
  label: string;
  score: number;
  factors: Record<CreditFactorKey, CreditFactorSnapshot>;
  events: string[];
}

export const categoryCosts = {
  dining: 19,
  transport: 17,
  shopping: 72,
  social: 46,
} as const;

export const spendHistory: SpendMonth[] = [
  {
    key: "2025-05",
    label: "May 2025",
    shortLabel: "May",
    fixedPlanned: 1210,
    fixedActual: 1202,
    diningPlannedUnits: 14,
    diningActualUnits: 13,
    transportPlannedUnits: 10,
    transportActualUnits: 9,
    shoppingPlannedUnits: 3,
    shoppingActualUnits: 2,
    socialPlannedUnits: 4,
    socialActualUnits: 4,
  },
  {
    key: "2025-06",
    label: "Jun 2025",
    shortLabel: "Jun",
    fixedPlanned: 1210,
    fixedActual: 1214,
    diningPlannedUnits: 15,
    diningActualUnits: 16,
    transportPlannedUnits: 10,
    transportActualUnits: 11,
    shoppingPlannedUnits: 3,
    shoppingActualUnits: 3,
    socialPlannedUnits: 4,
    socialActualUnits: 5,
  },
  {
    key: "2025-07",
    label: "Jul 2025",
    shortLabel: "Jul",
    fixedPlanned: 1220,
    fixedActual: 1234,
    diningPlannedUnits: 16,
    diningActualUnits: 18,
    transportPlannedUnits: 11,
    transportActualUnits: 14,
    shoppingPlannedUnits: 3,
    shoppingActualUnits: 4,
    socialPlannedUnits: 5,
    socialActualUnits: 6,
  },
  {
    key: "2025-08",
    label: "Aug 2025",
    shortLabel: "Aug",
    fixedPlanned: 1220,
    fixedActual: 1210,
    diningPlannedUnits: 15,
    diningActualUnits: 14,
    transportPlannedUnits: 10,
    transportActualUnits: 9,
    shoppingPlannedUnits: 3,
    shoppingActualUnits: 3,
    socialPlannedUnits: 4,
    socialActualUnits: 4,
  },
  {
    key: "2025-09",
    label: "Sep 2025",
    shortLabel: "Sep",
    fixedPlanned: 1225,
    fixedActual: 1242,
    diningPlannedUnits: 14,
    diningActualUnits: 16,
    transportPlannedUnits: 10,
    transportActualUnits: 12,
    shoppingPlannedUnits: 2,
    shoppingActualUnits: 3,
    socialPlannedUnits: 4,
    socialActualUnits: 5,
  },
  {
    key: "2025-10",
    label: "Oct 2025",
    shortLabel: "Oct",
    fixedPlanned: 1230,
    fixedActual: 1220,
    diningPlannedUnits: 15,
    diningActualUnits: 15,
    transportPlannedUnits: 10,
    transportActualUnits: 8,
    shoppingPlannedUnits: 3,
    shoppingActualUnits: 3,
    socialPlannedUnits: 4,
    socialActualUnits: 4,
  },
  {
    key: "2025-11",
    label: "Nov 2025",
    shortLabel: "Nov",
    fixedPlanned: 1235,
    fixedActual: 1248,
    diningPlannedUnits: 15,
    diningActualUnits: 17,
    transportPlannedUnits: 10,
    transportActualUnits: 12,
    shoppingPlannedUnits: 3,
    shoppingActualUnits: 4,
    socialPlannedUnits: 4,
    socialActualUnits: 5,
  },
  {
    key: "2025-12",
    label: "Dec 2025",
    shortLabel: "Dec",
    fixedPlanned: 1260,
    fixedActual: 1286,
    diningPlannedUnits: 16,
    diningActualUnits: 19,
    transportPlannedUnits: 12,
    transportActualUnits: 14,
    shoppingPlannedUnits: 4,
    shoppingActualUnits: 5,
    socialPlannedUnits: 5,
    socialActualUnits: 7,
  },
  {
    key: "2026-01",
    label: "Jan 2026",
    shortLabel: "Jan",
    fixedPlanned: 1230,
    fixedActual: 1218,
    diningPlannedUnits: 15,
    diningActualUnits: 14,
    transportPlannedUnits: 9,
    transportActualUnits: 9,
    shoppingPlannedUnits: 3,
    shoppingActualUnits: 2,
    socialPlannedUnits: 3,
    socialActualUnits: 3,
  },
  {
    key: "2026-02",
    label: "Feb 2026",
    shortLabel: "Feb",
    fixedPlanned: 1230,
    fixedActual: 1237,
    diningPlannedUnits: 15,
    diningActualUnits: 17,
    transportPlannedUnits: 10,
    transportActualUnits: 11,
    shoppingPlannedUnits: 3,
    shoppingActualUnits: 4,
    socialPlannedUnits: 4,
    socialActualUnits: 5,
  },
  {
    key: "2026-03",
    label: "Mar 2026",
    shortLabel: "Mar",
    fixedPlanned: 1240,
    fixedActual: 1252,
    diningPlannedUnits: 16,
    diningActualUnits: 18,
    transportPlannedUnits: 10,
    transportActualUnits: 12,
    shoppingPlannedUnits: 3,
    shoppingActualUnits: 3,
    socialPlannedUnits: 4,
    socialActualUnits: 6,
  },
  {
    key: "2026-04",
    label: "Apr 2026",
    shortLabel: "Apr",
    fixedPlanned: 1240,
    fixedActual: 1266,
    diningPlannedUnits: 16,
    diningActualUnits: 19,
    transportPlannedUnits: 10,
    transportActualUnits: 13,
    shoppingPlannedUnits: 3,
    shoppingActualUnits: 4,
    socialPlannedUnits: 4,
    socialActualUnits: 5,
  },
];

export const retirementPresets: Record<
  "Conservative" | "Base" | "Aggressive",
  Omit<RetirementInputs, "selectedAnnualReturn" | "realDollars">
> = {
  Conservative: {
    currentAge: 23,
    retirementAge: 67,
    startingBalance: 6500,
    monthlyContribution: 280,
    annualContributionIncrease: 2,
    annualInflation: 2.3,
    annualFeeDrag: 0.4,
  },
  Base: {
    currentAge: 23,
    retirementAge: 67,
    startingBalance: 6500,
    monthlyContribution: 450,
    annualContributionIncrease: 3,
    annualInflation: 2.3,
    annualFeeDrag: 0.35,
  },
  Aggressive: {
    currentAge: 23,
    retirementAge: 67,
    startingBalance: 6500,
    monthlyContribution: 700,
    annualContributionIncrease: 4,
    annualInflation: 2.3,
    annualFeeDrag: 0.25,
  },
};

export const debtPresets: Record<DebtPresetKey, Partial<DebtInputs>> = {
  creditCard: {
    startingBalance: 7800,
    annualInterestRate: 24.9,
    minimumPayment: 155,
    monthlyPayment: 220,
    extraPayment: 45,
    annualPaymentIncrease: 2,
    monthlyFees: 0,
  },
  studentLoan: {
    startingBalance: 16400,
    annualInterestRate: 5.8,
    minimumPayment: 145,
    monthlyPayment: 210,
    extraPayment: 35,
    annualPaymentIncrease: 2,
    monthlyFees: 0,
  },
  autoLoan: {
    startingBalance: 11900,
    annualInterestRate: 6.3,
    minimumPayment: 290,
    monthlyPayment: 340,
    extraPayment: 30,
    annualPaymentIncrease: 1,
    monthlyFees: 0,
  },
  personalLoan: {
    startingBalance: 9600,
    annualInterestRate: 12.7,
    minimumPayment: 255,
    monthlyPayment: 315,
    extraPayment: 40,
    annualPaymentIncrease: 2,
    monthlyFees: 5,
  },
};

export const creditTimeline: CreditMonth[] = [
  {
    key: "2025-07",
    label: "Jul 2025",
    score: 694,
    factors: {
      paymentHistory: {
        valueLabel: "99% on-time",
        health: 82,
        change: 0,
        helping: true,
        explanation: "Payment history is solid but still early in the file.",
      },
      utilization: {
        valueLabel: "42%",
        health: 44,
        change: -6,
        helping: false,
        explanation: "High card balances are the biggest drag on the score.",
      },
      lengthHistory: {
        valueLabel: "3.6 years",
        health: 54,
        change: 1,
        helping: true,
        explanation: "Age improves slowly and steadily month by month.",
      },
      creditMix: {
        valueLabel: "3 account types",
        health: 62,
        change: 0,
        helping: true,
        explanation: "Mix looks healthy enough for this stage.",
      },
      newCredit: {
        valueLabel: "4 recent pulls",
        health: 38,
        change: -5,
        helping: false,
        explanation: "Recent inquiries are creating temporary stress.",
      },
    },
    events: ["Two hard pulls landed after an apartment application."],
  },
  {
    key: "2025-08",
    label: "Aug 2025",
    score: 701,
    factors: {
      paymentHistory: {
        valueLabel: "99% on-time",
        health: 83,
        change: 1,
        helping: true,
        explanation: "Another on-time month reinforces the strongest factor.",
      },
      utilization: {
        valueLabel: "38%",
        health: 50,
        change: 6,
        helping: true,
        explanation: "Balances started to come down after a card payoff.",
      },
      lengthHistory: {
        valueLabel: "3.7 years",
        health: 55,
        change: 1,
        helping: true,
        explanation: "The file is maturing gradually.",
      },
      creditMix: {
        valueLabel: "3 account types",
        health: 62,
        change: 0,
        helping: true,
        explanation: "No major change in mix.",
      },
      newCredit: {
        valueLabel: "4 recent pulls",
        health: 39,
        change: 1,
        helping: false,
        explanation: "Inquiry pressure remains but is beginning to fade.",
      },
    },
    events: ["Credit card paid down after internship paycheck."],
  },
  {
    key: "2025-09",
    label: "Sep 2025",
    score: 709,
    factors: {
      paymentHistory: {
        valueLabel: "100% on-time",
        health: 84,
        change: 1,
        helping: true,
        explanation: "Perfect on-time history is showing up more clearly.",
      },
      utilization: {
        valueLabel: "34%",
        health: 56,
        change: 6,
        helping: true,
        explanation: "Utilization recovered again this month.",
      },
      lengthHistory: {
        valueLabel: "3.8 years",
        health: 56,
        change: 1,
        helping: true,
        explanation: "Credit age keeps adding quiet support.",
      },
      creditMix: {
        valueLabel: "3 account types",
        health: 63,
        change: 1,
        helping: true,
        explanation: "Mix remains stable.",
      },
      newCredit: {
        valueLabel: "3 recent pulls",
        health: 44,
        change: 5,
        helping: true,
        explanation: "One inquiry aged enough to hurt less.",
      },
    },
    events: ["Utilization dropped below 35%."],
  },
  {
    key: "2025-10",
    label: "Oct 2025",
    score: 714,
    factors: {
      paymentHistory: {
        valueLabel: "100% on-time",
        health: 85,
        change: 1,
        helping: true,
        explanation: "Payment history remains the strongest pillar.",
      },
      utilization: {
        valueLabel: "31%",
        health: 61,
        change: 5,
        helping: true,
        explanation: "Crossing near the 30% range visibly helps recovery.",
      },
      lengthHistory: {
        valueLabel: "3.9 years",
        health: 57,
        change: 1,
        helping: true,
        explanation: "File age continues climbing slowly.",
      },
      creditMix: {
        valueLabel: "4 account types",
        health: 68,
        change: 5,
        helping: true,
        explanation: "Opening a small builder product improved diversity.",
      },
      newCredit: {
        valueLabel: "3 recent pulls",
        health: 42,
        change: -2,
        helping: false,
        explanation: "The new account caused a mild temporary dip.",
      },
    },
    events: ["A new builder account created a small inquiry bump."],
  },
  {
    key: "2025-11",
    label: "Nov 2025",
    score: 721,
    factors: {
      paymentHistory: {
        valueLabel: "100% on-time",
        health: 86,
        change: 1,
        helping: true,
        explanation: "Another clean month strengthens payment history.",
      },
      utilization: {
        valueLabel: "27%",
        health: 68,
        change: 7,
        helping: true,
        explanation: "Lower revolving usage clearly improves stress in the garden.",
      },
      lengthHistory: {
        valueLabel: "4.0 years",
        health: 58,
        change: 1,
        helping: true,
        explanation: "Age remains a slow but reliable support.",
      },
      creditMix: {
        valueLabel: "4 account types",
        health: 69,
        change: 1,
        helping: true,
        explanation: "Mix is now helping more than before.",
      },
      newCredit: {
        valueLabel: "3 recent pulls",
        health: 44,
        change: 2,
        helping: true,
        explanation: "New credit stress is calming down.",
      },
    },
    events: ["Utilization fell below 30% for the first time."],
  },
  {
    key: "2025-12",
    label: "Dec 2025",
    score: 726,
    factors: {
      paymentHistory: {
        valueLabel: "100% on-time",
        health: 87,
        change: 1,
        helping: true,
        explanation: "Payment history remains flawless.",
      },
      utilization: {
        valueLabel: "25%",
        health: 71,
        change: 3,
        helping: true,
        explanation: "Balances held steady through the holiday period.",
      },
      lengthHistory: {
        valueLabel: "4.0 years",
        health: 59,
        change: 1,
        helping: true,
        explanation: "Age keeps compounding slowly.",
      },
      creditMix: {
        valueLabel: "4 account types",
        health: 70,
        change: 1,
        helping: true,
        explanation: "No change but still helping.",
      },
      newCredit: {
        valueLabel: "2 recent pulls",
        health: 49,
        change: 5,
        helping: true,
        explanation: "One inquiry rolled further into the background.",
      },
    },
    events: ["Holiday spending stayed controlled enough to avoid a utilization spike."],
  },
  {
    key: "2026-01",
    label: "Jan 2026",
    score: 732,
    factors: {
      paymentHistory: {
        valueLabel: "100% on-time",
        health: 88,
        change: 1,
        helping: true,
        explanation: "On-time payments continue to anchor the profile.",
      },
      utilization: {
        valueLabel: "23%",
        health: 75,
        change: 4,
        helping: true,
        explanation: "Revolving balances dropped again after autopay.",
      },
      lengthHistory: {
        valueLabel: "4.1 years",
        health: 60,
        change: 1,
        helping: true,
        explanation: "Age is helping a little more each month.",
      },
      creditMix: {
        valueLabel: "4 account types",
        health: 71,
        change: 1,
        helping: true,
        explanation: "Mix stays supportive.",
      },
      newCredit: {
        valueLabel: "2 recent pulls",
        health: 52,
        change: 3,
        helping: true,
        explanation: "Inquiry drag continues to fade.",
      },
    },
    events: ["Autopay plus a lower statement balance pushed utilization lower."],
  },
  {
    key: "2026-02",
    label: "Feb 2026",
    score: 736,
    factors: {
      paymentHistory: {
        valueLabel: "100% on-time",
        health: 89,
        change: 1,
        helping: true,
        explanation: "Payment history is nearly maxed out.",
      },
      utilization: {
        valueLabel: "21%",
        health: 78,
        change: 3,
        helping: true,
        explanation: "The profile looks calmer as balances fall.",
      },
      lengthHistory: {
        valueLabel: "4.1 years",
        health: 61,
        change: 1,
        helping: true,
        explanation: "Age remains slow but positive.",
      },
      creditMix: {
        valueLabel: "4 account types",
        health: 72,
        change: 1,
        helping: true,
        explanation: "No major change in mix.",
      },
      newCredit: {
        valueLabel: "2 recent pulls",
        health: 54,
        change: 2,
        helping: true,
        explanation: "Recent credit stress is now mild.",
      },
    },
    events: ["No new inquiries and utilization kept trending down."],
  },
  {
    key: "2026-03",
    label: "Mar 2026",
    score: 739,
    factors: {
      paymentHistory: {
        valueLabel: "100% on-time",
        health: 90,
        change: 1,
        helping: true,
        explanation: "Still the strongest factor in the file.",
      },
      utilization: {
        valueLabel: "20%",
        health: 80,
        change: 2,
        helping: true,
        explanation: "Crossing closer to the teens reduces stress further.",
      },
      lengthHistory: {
        valueLabel: "4.2 years",
        health: 62,
        change: 1,
        helping: true,
        explanation: "History length keeps maturing.",
      },
      creditMix: {
        valueLabel: "4 account types",
        health: 73,
        change: 1,
        helping: true,
        explanation: "Mix remains consistently supportive.",
      },
      newCredit: {
        valueLabel: "2 recent pulls",
        health: 56,
        change: 2,
        helping: true,
        explanation: "The new-credit zone is looking more settled.",
      },
    },
    events: ["Credit age and lower balances continued to lift the score."],
  },
  {
    key: "2026-04",
    label: "Apr 2026",
    score: 742,
    factors: {
      paymentHistory: {
        valueLabel: "100% on-time",
        health: 91,
        change: 1,
        helping: true,
        explanation: "Payment history is in excellent shape.",
      },
      utilization: {
        valueLabel: "18%",
        health: 84,
        change: 4,
        helping: true,
        explanation: "Utilization is now clearly helping instead of hurting.",
      },
      lengthHistory: {
        valueLabel: "4.2 years",
        health: 64,
        change: 2,
        helping: true,
        explanation: "Length of history keeps growing slowly and safely.",
      },
      creditMix: {
        valueLabel: "4 account types",
        health: 75,
        change: 2,
        helping: true,
        explanation: "The mix looks balanced and helpful.",
      },
      newCredit: {
        valueLabel: "2 recent pulls",
        health: 58,
        change: 2,
        helping: true,
        explanation: "Inquiry stress is now relatively light.",
      },
    },
    events: ["A card payoff pushed utilization to a strong range."],
  },
];
