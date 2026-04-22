import { useMemo, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";

type MatrixCategory = "coffee" | "rideshare" | "dining" | "shopping";
type MatrixTone = "positive" | "warning" | "tradeoff";

type MatrixCell = {
  category: MatrixCategory;
  tone: MatrixTone;
  score: number;
  headline: string;
  insight: string;
};

type SpendMoment = {
  id: string;
  merchant: string;
  amount: number;
  time: string;
  note?: string;
};

type DayPatternTag =
  | "weekday-routine"
  | "after-lunch"
  | "late-night"
  | "social-spending"
  | "commute"
  | "stress-spend"
  | "reward-spend"
  | "low-spend-day";

type DailySpendRecord = {
  date: string;
  category: MatrixCategory;
  totalSpend: number;
  purchaseCount: number;
  intensity: 0 | 1 | 2 | 3 | 4 | 5;
  purchaseMoments: SpendMoment[];
  dominantWindow: string;
  patternTags: DayPatternTag[];
  lumoTakeaway: string;
};

type CategoryMonthlySummary = {
  category: MatrixCategory;
  monthLabel: string;
  totalSpend: number;
  activeDays: number;
  highestSpendDay: {
    date: string;
    amount: number;
  };
  mostCommonWindow: string;
  averageSpendPerActiveDay: number;
  topPattern: string;
  flexibilityLabel: "high" | "medium" | "low";
  nudgeStyle: MatrixTone;
  summaryInsight: string;
};

type CategoryCalendarDataset = {
  category: MatrixCategory;
  label: string;
  accentColor: string;
  summary: CategoryMonthlySummary;
  days: DailySpendRecord[];
};

type ActiveDayBlueprint = {
  day: number;
  totalSpend: number;
  intensity: 0 | 1 | 2 | 3 | 4 | 5;
  dominantWindow: string;
  patternTags: DayPatternTag[];
  lumoTakeaway: string;
  purchaseMoments: SpendMoment[];
};

type CategoryDatasetBlueprint = {
  category: MatrixCategory;
  label: string;
  accentColor: string;
  flexibilityLabel: "high" | "medium" | "low";
  nudgeStyle: MatrixTone;
  summaryInsight: string;
  days: ActiveDayBlueprint[];
};

function IntelligenceIcon({ kind }: { kind: "timeline" | "pipeline" | "matrix" }) {
  if (kind === "timeline") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12h14" />
        <path d="M8 8v8M16 9v6" />
        <circle cx="8" cy="12" r="2" />
        <circle cx="16" cy="12" r="2" />
      </svg>
    );
  }

  if (kind === "pipeline") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 5h14v14H5z" />
        <path d="M8 3v4M16 3v4M8 17h3M13 17h3M8 11h8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 6h14v12H5z" />
      <path d="M5 10h14M10 6v12M15 6v12" />
    </svg>
  );
}

const toneLabels: Record<MatrixTone, string> = {
  positive: "Positive",
  warning: "Warning",
  tradeoff: "Tradeoff",
};

const categoryLabels: Record<MatrixCategory, string> = {
  coffee: "Coffee",
  rideshare: "Rideshare",
  dining: "Dining",
  shopping: "Shopping",
};

const patternLabels: Record<DayPatternTag, string> = {
  "weekday-routine": "Weekday routine",
  "after-lunch": "After lunch",
  "late-night": "Late night",
  "social-spending": "Social spending",
  commute: "Commute spend",
  "stress-spend": "Stress spend",
  "reward-spend": "Reward spend",
  "low-spend-day": "Low-spend day",
};

const matrixCells: MatrixCell[] = [
  {
    category: "coffee",
    tone: "positive",
    score: 5,
    headline: "Positive framing works best for coffee",
    insight: "Weekday coffee spend drops most when the reminder highlights progress already made.",
  },
  {
    category: "coffee",
    tone: "warning",
    score: 2,
    headline: "Warning language feels noisy for coffee",
    insight: "Coffee is flexible, but the user ignores strict phrasing if it feels too controlling.",
  },
  {
    category: "coffee",
    tone: "tradeoff",
    score: 4,
    headline: "Tradeoff framing is still useful for coffee",
    insight: "Specific swaps work, especially when the reminder protects one planned coffee later in the week.",
  },
  {
    category: "rideshare",
    tone: "positive",
    score: 3,
    headline: "Positive framing helps rideshare a little",
    insight: "Encouragement works, but rideshare still needs tighter timing because the decision is fast.",
  },
  {
    category: "rideshare",
    tone: "warning",
    score: 4,
    headline: "Warning framing gets attention for rideshare",
    insight: "High-cost convenience categories respond better when the user sees pace versus usual behavior.",
  },
  {
    category: "rideshare",
    tone: "tradeoff",
    score: 5,
    headline: "Tradeoff framing works best for rideshare",
    insight: "The user responds when Lumo suggests one concrete swap, like sharing one ride or taking transit one way.",
  },
  {
    category: "dining",
    tone: "positive",
    score: 2,
    headline: "Positive-only reminders are too soft for dining",
    insight: "Dining overspend usually follows social stacking, so a gentle tone alone arrives too weak.",
  },
  {
    category: "dining",
    tone: "warning",
    score: 3,
    headline: "Warnings help dining when timing is early",
    insight: "Dining alerts work better if they land before plans are locked in, not during the meal window.",
  },
  {
    category: "dining",
    tone: "tradeoff",
    score: 5,
    headline: "Tradeoff framing works best for dining",
    insight: "The best dining messages preserve the social plan while showing what to trim elsewhere.",
  },
  {
    category: "shopping",
    tone: "positive",
    score: 3,
    headline: "Positive framing helps shopping if it is immediate",
    insight: "Shopping nudges work when they feel like a quick win, not a lecture.",
  },
  {
    category: "shopping",
    tone: "warning",
    score: 4,
    headline: "Warnings are effective for shopping bursts",
    insight: "Late-night shopping responds when the user sees that the category is already running hot.",
  },
  {
    category: "shopping",
    tone: "tradeoff",
    score: 4,
    headline: "Tradeoff framing also works for shopping",
    insight: "Shopping improves when Lumo frames a 24-hour pause as protecting another priority.",
  },
];

const feedbackLoop = [
  "User activity",
  "Richer profile",
  "Smarter nudges",
  "Better outcomes",
  "More trust",
];

const microSpendMonth = "2026-04";

const microSpendBlueprints: CategoryDatasetBlueprint[] = [
  {
    category: "coffee",
    label: "Coffee",
    accentColor: "#b7795e",
    flexibilityLabel: "high",
    nudgeStyle: "positive",
    summaryInsight:
      "Coffee is a frequent but flexible habit. Lumo sees repeat weekday spend, especially after lunch, and knows supportive nudges work best here.",
    days: [
      {
        day: 3,
        totalSpend: 6.75,
        intensity: 2,
        dominantWindow: "2 PM - 3 PM",
        patternTags: ["weekday-routine", "after-lunch"],
        lumoTakeaway: "Single afternoon coffee purchase, consistent with a weekday reset pattern.",
        purchaseMoments: [{ id: "coffee-03-1", merchant: "Blue Bottle", amount: 6.75, time: "14:10" }],
      },
      {
        day: 8,
        totalSpend: 11.8,
        intensity: 3,
        dominantWindow: "8 AM + 2 PM",
        patternTags: ["weekday-routine", "after-lunch"],
        lumoTakeaway: "Two coffee moments in one day suggest a fatigue-driven top-up pattern.",
        purchaseMoments: [
          { id: "coffee-08-1", merchant: "Starbucks", amount: 5.9, time: "08:20" },
          { id: "coffee-08-2", merchant: "Joe Coffee", amount: 5.9, time: "14:05" },
        ],
      },
      {
        day: 10,
        totalSpend: 7.2,
        intensity: 2,
        dominantWindow: "1 PM - 2 PM",
        patternTags: ["weekday-routine", "after-lunch"],
        lumoTakeaway: "Coffee spend lands in the same afternoon window again, reinforcing a routine cue.",
        purchaseMoments: [{ id: "coffee-10-1", merchant: "Gregorys", amount: 7.2, time: "13:22" }],
      },
      {
        day: 14,
        totalSpend: 23.4,
        intensity: 5,
        dominantWindow: "1 PM - 3 PM",
        patternTags: ["weekday-routine", "after-lunch", "reward-spend"],
        lumoTakeaway:
          "This is a high-intensity coffee day. Repeat afternoon spend suggests a flexible category where a well-timed reminder could help.",
        purchaseMoments: [
          { id: "coffee-14-1", merchant: "Blue Bottle", amount: 6.8, time: "08:10" },
          { id: "coffee-14-2", merchant: "La Colombe", amount: 7.2, time: "13:18" },
          { id: "coffee-14-3", merchant: "Starbucks", amount: 9.4, time: "15:07", note: "Pastry add-on included" },
        ],
      },
      {
        day: 15,
        totalSpend: 5.9,
        intensity: 2,
        dominantWindow: "8 AM - 9 AM",
        patternTags: ["weekday-routine"],
        lumoTakeaway: "A morning-only coffee day usually stays low risk for this user.",
        purchaseMoments: [{ id: "coffee-15-1", merchant: "Blue Bottle", amount: 5.9, time: "08:12" }],
      },
      {
        day: 21,
        totalSpend: 9.45,
        intensity: 3,
        dominantWindow: "2 PM - 4 PM",
        patternTags: ["after-lunch", "stress-spend"],
        lumoTakeaway: "The later afternoon timing suggests a slump pattern rather than a planned morning routine.",
        purchaseMoments: [
          { id: "coffee-21-1", merchant: "Blank Street", amount: 4.85, time: "14:12" },
          { id: "coffee-21-2", merchant: "Joe Coffee", amount: 4.6, time: "15:41" },
        ],
      },
      {
        day: 23,
        totalSpend: 6.6,
        intensity: 2,
        dominantWindow: "1 PM - 2 PM",
        patternTags: ["after-lunch", "weekday-routine"],
        lumoTakeaway: "Another repeat lunch-hour coffee confirms this as a visible micro-spend rhythm.",
        purchaseMoments: [{ id: "coffee-23-1", merchant: "Pret", amount: 6.6, time: "13:27" }],
      },
      {
        day: 24,
        totalSpend: 13.15,
        intensity: 4,
        dominantWindow: "8 AM + 2 PM",
        patternTags: ["weekday-routine", "after-lunch", "reward-spend"],
        lumoTakeaway: "Double-coffee days usually happen before busier afternoons and are good nudge candidates.",
        purchaseMoments: [
          { id: "coffee-24-1", merchant: "Blue Bottle", amount: 6.25, time: "08:06" },
          { id: "coffee-24-2", merchant: "La Colombe", amount: 6.9, time: "14:18" },
        ],
      },
      {
        day: 28,
        totalSpend: 8.7,
        intensity: 3,
        dominantWindow: "3 PM - 4 PM",
        patternTags: ["after-lunch", "stress-spend"],
        lumoTakeaway: "The category stays small in dollars, but the repetition makes it behaviorally important.",
        purchaseMoments: [{ id: "coffee-28-1", merchant: "Starbucks", amount: 8.7, time: "15:11" }],
      },
    ],
  },
  {
    category: "rideshare",
    label: "Rideshare",
    accentColor: "#567891",
    flexibilityLabel: "medium",
    nudgeStyle: "tradeoff",
    summaryInsight:
      "Rideshare is less frequent than coffee, but it spikes in predictable Friday and Saturday clusters. Lumo learns that earlier tradeoff nudges outperform generic warnings.",
    days: [
      {
        day: 4,
        totalSpend: 18.5,
        intensity: 3,
        dominantWindow: "8 PM - 10 PM",
        patternTags: ["social-spending", "commute"],
        lumoTakeaway: "A typical Friday evening ride cluster starts to form here.",
        purchaseMoments: [{ id: "ride-04-1", merchant: "Uber", amount: 18.5, time: "20:42" }],
      },
      {
        day: 5,
        totalSpend: 22.4,
        intensity: 3,
        dominantWindow: "11 PM - 12 AM",
        patternTags: ["social-spending", "late-night"],
        lumoTakeaway: "Weekend rides get more expensive later at night, especially after dining spend.",
        purchaseMoments: [{ id: "ride-05-1", merchant: "Uber", amount: 22.4, time: "23:18" }],
      },
      {
        day: 11,
        totalSpend: 31.2,
        intensity: 4,
        dominantWindow: "7 PM - 11 PM",
        patternTags: ["social-spending", "commute"],
        lumoTakeaway: "Two ride purchases in one night is where the category starts running hot.",
        purchaseMoments: [
          { id: "ride-11-1", merchant: "Uber", amount: 13.8, time: "19:14" },
          { id: "ride-11-2", merchant: "Lyft", amount: 17.4, time: "22:57" },
        ],
      },
      {
        day: 17,
        totalSpend: 16.8,
        intensity: 2,
        dominantWindow: "7 PM - 8 PM",
        patternTags: ["commute"],
        lumoTakeaway: "A single convenience ride is less risky on its own than when it stacks with dining.",
        purchaseMoments: [{ id: "ride-17-1", merchant: "Uber", amount: 16.8, time: "19:03" }],
      },
      {
        day: 18,
        totalSpend: 27.6,
        intensity: 4,
        dominantWindow: "10 PM - 11 PM",
        patternTags: ["social-spending", "late-night"],
        lumoTakeaway: "Late-night rides have a stronger overspend pattern than weekday rides.",
        purchaseMoments: [{ id: "ride-18-1", merchant: "Lyft", amount: 27.6, time: "22:16" }],
      },
      {
        day: 24,
        totalSpend: 35.2,
        intensity: 5,
        dominantWindow: "8 PM - 11 PM",
        patternTags: ["social-spending", "commute"],
        lumoTakeaway: "This is the clearest Friday-night cluster in the month and the strongest predictor of weekly drift.",
        purchaseMoments: [
          { id: "ride-24-1", merchant: "Uber", amount: 15.4, time: "20:11" },
          { id: "ride-24-2", merchant: "Uber", amount: 19.8, time: "23:02" },
        ],
      },
      {
        day: 25,
        totalSpend: 12.5,
        intensity: 2,
        dominantWindow: "1 PM - 2 PM",
        patternTags: ["commute"],
        lumoTakeaway: "Daytime rides tend to be lower-cost and less behaviorally sticky.",
        purchaseMoments: [{ id: "ride-25-1", merchant: "Lyft", amount: 12.5, time: "13:29" }],
      },
    ],
  },
  {
    category: "dining",
    label: "Dining",
    accentColor: "#c18c65",
    flexibilityLabel: "medium",
    nudgeStyle: "tradeoff",
    summaryInsight:
      "Dining spend is social and clustered. Lumo does not treat each meal as a problem, but it learns when two social outings in a row usually tip the month off track.",
    days: [
      {
        day: 2,
        totalSpend: 14.2,
        intensity: 2,
        dominantWindow: "12 PM - 1 PM",
        patternTags: ["weekday-routine"],
        lumoTakeaway: "Lunch-only dining usually stays controlled and does not signal risk by itself.",
        purchaseMoments: [{ id: "dine-02-1", merchant: "Sweetgreen", amount: 14.2, time: "12:21" }],
      },
      {
        day: 6,
        totalSpend: 28.9,
        intensity: 3,
        dominantWindow: "7 PM - 9 PM",
        patternTags: ["social-spending"],
        lumoTakeaway: "Dinner spend tends to rise on early social nights and can set up the next outing.",
        purchaseMoments: [{ id: "dine-06-1", merchant: "Osteria", amount: 28.9, time: "19:34" }],
      },
      {
        day: 12,
        totalSpend: 34.6,
        intensity: 4,
        dominantWindow: "11 AM - 1 PM",
        patternTags: ["social-spending", "reward-spend"],
        lumoTakeaway: "Weekend brunches are one of the main ways dining starts to run above baseline.",
        purchaseMoments: [{ id: "dine-12-1", merchant: "Milktooth", amount: 34.6, time: "11:42" }],
      },
      {
        day: 13,
        totalSpend: 22.1,
        intensity: 3,
        dominantWindow: "7 PM - 8 PM",
        patternTags: ["social-spending"],
        lumoTakeaway: "Back-to-back social meals are more predictive than any one meal on its own.",
        purchaseMoments: [{ id: "dine-13-1", merchant: "Bluebeard", amount: 22.1, time: "19:11" }],
      },
      {
        day: 19,
        totalSpend: 41.7,
        intensity: 4,
        dominantWindow: "7 PM - 10 PM",
        patternTags: ["social-spending", "reward-spend"],
        lumoTakeaway: "When dining jumps this high, it usually lands in the same week as rideshare drift.",
        purchaseMoments: [{ id: "dine-19-1", merchant: "Livery", amount: 41.7, time: "20:08" }],
      },
      {
        day: 20,
        totalSpend: 18.4,
        intensity: 2,
        dominantWindow: "12 PM - 1 PM",
        patternTags: ["weekday-routine"],
        lumoTakeaway: "A lower-cost lunch day helps separate everyday dining from social splurge behavior.",
        purchaseMoments: [{ id: "dine-20-1", merchant: "Cava", amount: 18.4, time: "12:16" }],
      },
      {
        day: 26,
        totalSpend: 48.3,
        intensity: 5,
        dominantWindow: "7 PM - 10 PM",
        patternTags: ["social-spending", "reward-spend"],
        lumoTakeaway: "This is the clearest example of a social night that pushes dining above its usual monthly pace.",
        purchaseMoments: [{ id: "dine-26-1", merchant: "Bodhi", amount: 48.3, time: "20:42" }],
      },
      {
        day: 27,
        totalSpend: 16.2,
        intensity: 2,
        dominantWindow: "12 PM - 1 PM",
        patternTags: ["weekday-routine"],
        lumoTakeaway: "The category resets quickly when the user returns to lower-cost weekday meals.",
        purchaseMoments: [{ id: "dine-27-1", merchant: "Mendocino Farms", amount: 16.2, time: "12:08" }],
      },
    ],
  },
  {
    category: "shopping",
    label: "Shopping",
    accentColor: "#8c6c9c",
    flexibilityLabel: "high",
    nudgeStyle: "warning",
    summaryInsight:
      "Shopping is more episodic and emotional than routine. Lumo sees the strongest signal in late-night browsing bursts and learns to flag those moments before a second purchase lands.",
    days: [
      {
        day: 7,
        totalSpend: 19.9,
        intensity: 2,
        dominantWindow: "9 PM - 10 PM",
        patternTags: ["late-night", "reward-spend"],
        lumoTakeaway: "A small late-night order is easy to rationalize, which is why this category needs visibility more than shame.",
        purchaseMoments: [{ id: "shop-07-1", merchant: "Amazon", amount: 19.9, time: "21:17" }],
      },
      {
        day: 9,
        totalSpend: 12.4,
        intensity: 2,
        dominantWindow: "8 PM - 9 PM",
        patternTags: ["reward-spend"],
        lumoTakeaway: "Lower-cost reward shopping stays manageable until it repeats within the same week.",
        purchaseMoments: [{ id: "shop-09-1", merchant: "Target", amount: 12.4, time: "20:23" }],
      },
      {
        day: 14,
        totalSpend: 38.7,
        intensity: 4,
        dominantWindow: "9 PM - 11 PM",
        patternTags: ["late-night", "stress-spend"],
        lumoTakeaway: "Two shopping moments in one evening point to a reactive pattern rather than a planned purchase.",
        purchaseMoments: [
          { id: "shop-14-1", merchant: "Amazon", amount: 24.8, time: "21:11" },
          { id: "shop-14-2", merchant: "Sephora", amount: 13.9, time: "22:37" },
        ],
      },
      {
        day: 16,
        totalSpend: 15.3,
        intensity: 2,
        dominantWindow: "6 PM - 7 PM",
        patternTags: ["reward-spend"],
        lumoTakeaway: "Early-evening browsing is lower risk than late-night shopping, but it can still compound quickly.",
        purchaseMoments: [{ id: "shop-16-1", merchant: "Target", amount: 15.3, time: "18:12" }],
      },
      {
        day: 22,
        totalSpend: 24.5,
        intensity: 3,
        dominantWindow: "10 PM - 11 PM",
        patternTags: ["late-night", "stress-spend"],
        lumoTakeaway: "Late-night orders are one of the clearest moments where Lumo can interrupt the behavior in time.",
        purchaseMoments: [{ id: "shop-22-1", merchant: "Amazon", amount: 24.5, time: "22:04" }],
      },
      {
        day: 23,
        totalSpend: 11.9,
        intensity: 2,
        dominantWindow: "8 PM - 9 PM",
        patternTags: ["reward-spend"],
        lumoTakeaway: "A second low-dollar purchase right after a bigger night often matters more than the individual ticket size.",
        purchaseMoments: [{ id: "shop-23-1", merchant: "Etsy", amount: 11.9, time: "20:48" }],
      },
      {
        day: 29,
        totalSpend: 42.8,
        intensity: 5,
        dominantWindow: "9 PM - 11 PM",
        patternTags: ["late-night", "stress-spend", "reward-spend"],
        lumoTakeaway: "This is the strongest shopping spike of the month and a classic example of how micro-decisions accumulate into a bigger behavior pattern.",
        purchaseMoments: [
          { id: "shop-29-1", merchant: "Amazon", amount: 27.6, time: "21:14" },
          { id: "shop-29-2", merchant: "Target", amount: 15.2, time: "22:09" },
        ],
      },
    ],
  },
];

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function formatCurrency(amount: number) {
  return currencyFormatter.format(amount);
}

function formatCompactCurrency(amount: number) {
  if (amount <= 0) {
    return "—";
  }

  return amount >= 10 ? `$${Math.round(amount)}` : `$${amount.toFixed(0)}`;
}

function toIsoDate(monthKey: string, day: number) {
  const [year, month] = monthKey.split("-").map(Number);
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function getMonthLabel(monthKey: string) {
  const [year, month] = monthKey.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(
    new Date(year, month - 1, 1),
  );
}

function formatDisplayDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" }).format(
    new Date(year, month - 1, day),
  );
}

function countBy<T extends string>(items: T[]) {
  return items.reduce<Record<T, number>>((accumulator, item) => {
    accumulator[item] = (accumulator[item] ?? 0) + 1;
    return accumulator;
  }, {} as Record<T, number>);
}

function getMostFrequentValue<T extends string>(items: T[], fallback: T) {
  if (items.length === 0) {
    return fallback;
  }

  const counts = countBy(items);
  return items.reduce((best, current) => {
    return (counts[current] ?? 0) > (counts[best] ?? 0) ? current : best;
  }, items[0] ?? fallback);
}

function buildCategoryDays(monthKey: string, category: MatrixCategory, activeDays: ActiveDayBlueprint[]) {
  const [year, month] = monthKey.split("-").map(Number);
  const daysInMonth = new Date(year, month, 0).getDate();
  const activeLookup = new Map(activeDays.map((entry) => [entry.day, entry]));

  const records: DailySpendRecord[] = [];

  for (let day = 1; day <= daysInMonth; day += 1) {
    const activeRecord = activeLookup.get(day);

    if (activeRecord) {
      records.push({
        date: toIsoDate(monthKey, day),
        category,
        totalSpend: activeRecord.totalSpend,
        purchaseCount: activeRecord.purchaseMoments.length,
        intensity: activeRecord.intensity,
        purchaseMoments: activeRecord.purchaseMoments,
        dominantWindow: activeRecord.dominantWindow,
        patternTags: activeRecord.patternTags,
        lumoTakeaway: activeRecord.lumoTakeaway,
      });
      continue;
    }

    records.push({
      date: toIsoDate(monthKey, day),
      category,
      totalSpend: 0,
      purchaseCount: 0,
      intensity: 0,
      purchaseMoments: [],
      dominantWindow: "No activity",
      patternTags: ["low-spend-day"],
      lumoTakeaway:
        "No spend here. Quiet days are just as useful because they help Lumo separate routines from spikes.",
    });
  }

  return records;
}

function deriveCategorySummary(
  category: MatrixCategory,
  monthLabel: string,
  days: DailySpendRecord[],
  blueprint: CategoryDatasetBlueprint,
): CategoryMonthlySummary {
  const activeDays = days.filter((day) => day.totalSpend > 0);
  const totalSpend = activeDays.reduce((sum, day) => sum + day.totalSpend, 0);
  const highestSpendDay =
    activeDays.reduce(
      (highest, current) => (current.totalSpend > highest.totalSpend ? current : highest),
      activeDays[0] ?? days[0],
    ) ?? days[0];
  const mostCommonWindow = getMostFrequentValue(
    activeDays.map((day) => day.dominantWindow),
    "No activity",
  );
  const topPattern = getMostFrequentValue(
    activeDays
      .flatMap((day) => day.patternTags)
      .filter((tag): tag is Exclude<DayPatternTag, "low-spend-day"> => tag !== "low-spend-day"),
    "weekday-routine",
  );

  return {
    category,
    monthLabel,
    totalSpend,
    activeDays: activeDays.length,
    highestSpendDay: {
      date: highestSpendDay.date,
      amount: highestSpendDay.totalSpend,
    },
    mostCommonWindow,
    averageSpendPerActiveDay: activeDays.length > 0 ? totalSpend / activeDays.length : 0,
    topPattern: patternLabels[topPattern],
    flexibilityLabel: blueprint.flexibilityLabel,
    nudgeStyle: blueprint.nudgeStyle,
    summaryInsight: blueprint.summaryInsight,
  };
}

function buildCategoryDataset(blueprint: CategoryDatasetBlueprint): CategoryCalendarDataset {
  const monthLabel = getMonthLabel(microSpendMonth);
  const days = buildCategoryDays(microSpendMonth, blueprint.category, blueprint.days);

  return {
    category: blueprint.category,
    label: blueprint.label,
    accentColor: blueprint.accentColor,
    summary: deriveCategorySummary(blueprint.category, monthLabel, days, blueprint),
    days,
  };
}

const microSpendCalendarMock = {
  month: microSpendMonth,
  monthLabel: getMonthLabel(microSpendMonth),
  categories: microSpendBlueprints.map(buildCategoryDataset),
};

function buildCalendarCells(days: DailySpendRecord[]) {
  const [year, month, day] = days[0].date.split("-").map(Number);
  const firstWeekday = new Date(year, month - 1, day).getDay();
  const leadingEmptyCells = Array.from({ length: firstWeekday }, (_, index) => ({
    key: `empty-${index}`,
    record: null as DailySpendRecord | null,
  }));
  const dayCells = days.map((record) => ({
    key: record.date,
    record,
  }));

  return [...leadingEmptyCells, ...dayCells];
}

export function LumoIntelligenceTab() {
  const [selectedSpendCategory, setSelectedSpendCategory] = useState<MatrixCategory>("coffee");
  const [selectedSpendDate, setSelectedSpendDate] = useState("2026-04-14");
  const [selectedCell, setSelectedCell] = useState<{ category: MatrixCategory; tone: MatrixTone }>({
    category: "coffee",
    tone: "positive",
  });

  const activeSpendDataset =
    microSpendCalendarMock.categories.find((item) => item.category === selectedSpendCategory) ??
    microSpendCalendarMock.categories[0];
  const activeMatrixCell =
    matrixCells.find(
      (cell) => cell.category === selectedCell.category && cell.tone === selectedCell.tone,
    ) ?? matrixCells[0];

  const selectedSpendDay =
    activeSpendDataset.days.find((day) => day.date === selectedSpendDate) ??
    activeSpendDataset.days.find((day) => day.totalSpend > 0) ??
    activeSpendDataset.days[0];

  const matrixByCategory = useMemo(
    () =>
      (Object.keys(categoryLabels) as MatrixCategory[]).map((category) => ({
        category,
        cells: (Object.keys(toneLabels) as MatrixTone[]).map(
          (tone) => matrixCells.find((cell) => cell.category === category && cell.tone === tone)!,
        ),
      })),
    [],
  );

  const calendarCells = useMemo(() => buildCalendarCells(activeSpendDataset.days), [activeSpendDataset.days]);
  const calendarStyle = {
    "--calendar-accent": activeSpendDataset.accentColor,
  } as CSSProperties;

  return (
    <div className="panel-grid panel-grid-intelligence">
      <section className="panel-card glass-card intelligence-story-card intelligence-story-card-hero">
        <div className="section-header">
          <div>
            <p className="eyebrow">Lumo Intelligence</p>
            <h2>Lumo gets harder to replace as it learns how this user behaves with money</h2>
          </div>
          <span className="section-tag">Behavior profile moat</span>
        </div>

        <div className="intelligence-topline-row">
          <article className="intelligence-identity-card">
            <span>Current profile</span>
            <strong>Lifestyle Balancer</strong>
            <p>Responds best to positive reinforcement and early Friday tradeoff nudges.</p>
          </article>
          <article className="intelligence-identity-card">
            <span>Strongest habit</span>
            <strong>Weekday coffee control</strong>
            <p>Low-friction win that improves most when reminders feel encouraging.</p>
          </article>
          <article className="intelligence-identity-card">
            <span>Risk window</span>
            <strong>Rideshare + dining after 7 PM</strong>
            <p>Highest drift zone when social plans stack late in the week.</p>
          </article>
        </div>
      </section>

      <section className="panel-card glass-card intelligence-story-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Nudge effectiveness matrix</p>
            <h2>Lumo learns which reminder style works for each category</h2>
          </div>
          <div className="intelligence-title-icon">
            <IntelligenceIcon kind="matrix" />
          </div>
        </div>

        <div className="intelligence-matrix-layout">
          <div className="intelligence-matrix-card">
            <div className="intelligence-matrix-header">
              <span />
              {(Object.keys(toneLabels) as MatrixTone[]).map((tone) => (
                <strong key={tone}>{toneLabels[tone]}</strong>
              ))}
            </div>

            {matrixByCategory.map((row) => (
              <div key={row.category} className="intelligence-matrix-row">
                <span>{categoryLabels[row.category]}</span>
                {row.cells.map((cell) => {
                  const isActive =
                    activeMatrixCell.category === cell.category && activeMatrixCell.tone === cell.tone;

                  return (
                    <button
                      key={`${cell.category}-${cell.tone}`}
                      type="button"
                      className={`intelligence-matrix-cell intensity-${cell.score}${isActive ? " active" : ""}`}
                      onClick={() => setSelectedCell({ category: cell.category, tone: cell.tone })}
                    >
                      {cell.score}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          <motion.article
            key={`${activeMatrixCell.category}-${activeMatrixCell.tone}`}
            className="intelligence-detail-panel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
          >
            <div className="intelligence-detail-block">
              <span>Selected learning</span>
              <strong className="intelligence-detail-title">{activeMatrixCell.headline}</strong>
              <p>{activeMatrixCell.insight}</p>
            </div>
            <div className="intelligence-chip-row">
              <span className="intelligence-chip intelligence-chip-strong">
                Category: {categoryLabels[activeMatrixCell.category]}
              </span>
              <span className="intelligence-chip">Tone: {toneLabels[activeMatrixCell.tone]}</span>
              <span className="intelligence-chip">Score: {activeMatrixCell.score} / 5</span>
            </div>
          </motion.article>
        </div>
      </section>

      <section className="panel-card glass-card intelligence-story-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Behavior learning cases</p>
            <h2>Small purchases become visible when Lumo maps them across the month</h2>
          </div>
          <div className="intelligence-title-icon">
            <IntelligenceIcon kind="pipeline" />
          </div>
        </div>

        <div className="intelligence-calendar-section" style={calendarStyle}>
          <div className="intelligence-calendar-toolbar">
            <div className="intelligence-calendar-category-row" role="tablist" aria-label="Micro-spend categories">
              {microSpendCalendarMock.categories.map((category) => {
                const isActive = category.category === activeSpendDataset.category;

                return (
                  <button
                    key={category.category}
                    type="button"
                    className={`intelligence-calendar-category${isActive ? " active" : ""}`}
                    onClick={() => {
                      setSelectedSpendCategory(category.category);
                      setSelectedSpendDate(category.summary.highestSpendDay.date);
                    }}
                  >
                    <span>{category.label}</span>
                    <strong>{formatCurrency(category.summary.totalSpend)}</strong>
                  </button>
                );
              })}
            </div>

            <div className="intelligence-chip-row">
              <span className="intelligence-chip intelligence-chip-strong">
                {activeSpendDataset.summary.activeDays} active days
              </span>
              <span className="intelligence-chip">
                Most common window: {activeSpendDataset.summary.mostCommonWindow}
              </span>
              <span className="intelligence-chip">
                Top pattern: {activeSpendDataset.summary.topPattern}
              </span>
            </div>
          </div>

          <div className="intelligence-calendar-layout">
            <div className="intelligence-calendar-card">
              <div className="intelligence-calendar-card-header">
                <div>
                  <span>{microSpendCalendarMock.monthLabel}</span>
                  <strong>{activeSpendDataset.label} heatmap</strong>
                </div>
                <p>Click a day to see how repeated low-dollar spend turns into a behavioral signal.</p>
              </div>

              <div className="intelligence-calendar-legend" aria-hidden="true">
                <span>Lower</span>
                {[0, 1, 2, 3, 4, 5].map((level) => (
                  <span key={level} className={`intelligence-calendar-legend-dot intensity-${level}`} />
                ))}
                <span>Higher</span>
              </div>

              <div className="intelligence-calendar-weekdays" aria-hidden="true">
                {weekdayLabels.map((weekday) => (
                  <span key={weekday}>{weekday}</span>
                ))}
              </div>

              <div className="intelligence-calendar-grid">
                {calendarCells.map((cell) => {
                  if (!cell.record) {
                    return <div key={cell.key} className="intelligence-calendar-day intelligence-calendar-day-empty" />;
                  }

                  const isActive = cell.record.date === selectedSpendDay.date;
                  const dayNumber = Number(cell.record.date.split("-")[2]);

                  return (
                    <button
                      key={cell.key}
                      type="button"
                      className={`intelligence-calendar-day intensity-${cell.record.intensity}${isActive ? " active" : ""}`}
                      onClick={() => setSelectedSpendDate(cell.record!.date)}
                      title={`${formatDisplayDate(cell.record.date)}: ${formatCurrency(cell.record.totalSpend)}`}
                    >
                      <span className="intelligence-calendar-day-number">{dayNumber}</span>
                      <span className="intelligence-calendar-day-amount">
                        {formatCompactCurrency(cell.record.totalSpend)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.aside
              key={`${activeSpendDataset.category}-${selectedSpendDay.date}`}
              className="intelligence-calendar-detail"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24 }}
            >
              <div className="intelligence-calendar-detail-top">
                <span>Selected day</span>
                <strong>{formatDisplayDate(selectedSpendDay.date)}</strong>
                <div className="intelligence-calendar-total">{formatCurrency(selectedSpendDay.totalSpend)}</div>
                <p>
                  {selectedSpendDay.purchaseCount > 0
                    ? `${selectedSpendDay.purchaseCount} purchases, strongest activity in ${selectedSpendDay.dominantWindow}.`
                    : "No spend recorded. Quiet days help Lumo see what is routine versus what is a spike."}
                </p>
              </div>

              <div className="intelligence-calendar-summary-grid">
                <article className="intelligence-calendar-summary-card">
                  <span>Month total</span>
                  <strong>{formatCurrency(activeSpendDataset.summary.totalSpend)}</strong>
                </article>
                <article className="intelligence-calendar-summary-card">
                  <span>Highest day</span>
                  <strong>{formatCurrency(activeSpendDataset.summary.highestSpendDay.amount)}</strong>
                </article>
                <article className="intelligence-calendar-summary-card">
                  <span>Average active day</span>
                  <strong>{formatCurrency(activeSpendDataset.summary.averageSpendPerActiveDay)}</strong>
                </article>
                <article className="intelligence-calendar-summary-card">
                  <span>Nudge style</span>
                  <strong>{toneLabels[activeSpendDataset.summary.nudgeStyle]}</strong>
                </article>
              </div>

              <div className="intelligence-calendar-purchase-list">
                <span>Purchase moments</span>
                {selectedSpendDay.purchaseMoments.length > 0 ? (
                  selectedSpendDay.purchaseMoments.map((moment) => (
                    <div key={moment.id} className="intelligence-calendar-purchase-item">
                      <div>
                        <strong>{moment.merchant}</strong>
                        <p>
                          {moment.time}
                          {moment.note ? ` · ${moment.note}` : ""}
                        </p>
                      </div>
                      <span>{formatCurrency(moment.amount)}</span>
                    </div>
                  ))
                ) : (
                  <div className="intelligence-calendar-empty-state">
                    No transactions on this day. The absence of spend helps sharpen the profile too.
                  </div>
                )}
              </div>

              <div className="intelligence-calendar-insight-card">
                <span>Lumo takeaway</span>
                <strong>{selectedSpendDay.lumoTakeaway}</strong>
                <p>{activeSpendDataset.summary.summaryInsight}</p>
              </div>

              <div className="intelligence-chip-row">
                {selectedSpendDay.patternTags.map((tag) => (
                  <span key={tag} className="intelligence-chip">
                    {patternLabels[tag]}
                  </span>
                ))}
                <span className="intelligence-chip intelligence-chip-strong">
                  Flexibility: {activeSpendDataset.summary.flexibilityLabel}
                </span>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      <section className="panel-card glass-card intelligence-story-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Feedback loop</p>
            <h2>More activity creates a stronger profile and better outcomes</h2>
          </div>
          <span className="section-tag">Compounding product value</span>
        </div>

        <div className="intelligence-loop-strip" aria-label="Lumo feedback loop">
          {feedbackLoop.map((step, index) => (
            <div key={step} className="intelligence-loop-node">
              <strong>{step}</strong>
              {index < feedbackLoop.length - 1 ? <span>{"->"}</span> : null}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
