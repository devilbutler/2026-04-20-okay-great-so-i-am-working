import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
  deriveDollarValues,
  formatBudgetDollarsForDisplay,
  formatPercentagesForDisplay,
  rebalancePercentages,
} from "../lib/budgetRebalance";
import {
  SavingsPersonalityModule,
  savingsArchetypes,
  type SavingsArchetypeId,
} from "./SavingsPersonalityModule";

type BehaviorViewKey = "spend" | "tradeoff" | "personality";

type DimensionKey =
  | "savingDiscipline"
  | "riskTolerance"
  | "spendingControl"
  | "planningHorizon"
  | "creditAwareness"
  | "investingCuriosity"
  | "financialConsistency"
  | "lifestyleFlexibility";

type ProfileId = "strategic-builder" | "free-spirited-spender" | "curious-optimizer";

type ScoreMap = Record<DimensionKey, number>;

interface SpendMetric {
  label: string;
  value: number;
  change: number;
  blurb: string;
  tone: "calm" | "growth" | "warm" | "info";
}

interface RingMetric {
  label: string;
  value: number;
  detail: string;
  tone: "safe" | "risk" | "flex";
}

interface CreditPeak {
  label: string;
  score: number;
  detail: string;
}

interface BudgetCategoryDefinition {
  id: string;
  label: string;
  baselinePercentage: number;
  color: string;
}

interface BehaviorProfile {
  id: ProfileId;
  label: string;
  catchphrase: string;
  archetype: string;
  headline: string;
  signature: string;
  monthlySpend: number;
  monthlyBudget: number;
  spendMetrics: SpendMetric[];
  ringMetrics: RingMetric[];
  creditPeaks: CreditPeak[];
  scores: ScoreMap;
  trend: Partial<Record<DimensionKey, number>>;
}

const behaviorViews: Array<{ key: BehaviorViewKey; label: string; eyebrow: string }> = [
  { key: "spend", label: "Current Spend", eyebrow: "Live monthly picture" },
  { key: "tradeoff", label: "Spending Trade-Off", eyebrow: "Percent at risk" },
  { key: "personality", label: "Money Personality", eyebrow: "Behavior-based saver type" },
];

const budgetCategories: BudgetCategoryDefinition[] = [
  { id: "housing", label: "Housing", baselinePercentage: 30, color: "#24463b" },
  { id: "food", label: "Food", baselinePercentage: 15, color: "#c58f5f" },
  { id: "transportation", label: "Transportation", baselinePercentage: 10, color: "#6f8d81" },
  { id: "utilities", label: "Utilities", baselinePercentage: 10, color: "#47688e" },
  { id: "entertainment", label: "Entertainment", baselinePercentage: 10, color: "#bf604a" },
  { id: "savings", label: "Savings", baselinePercentage: 25, color: "#d8a24a" },
];

const defaultBudgetPercentages = budgetCategories.map((category) => category.baselinePercentage);

const profiles: BehaviorProfile[] = [
  {
    id: "strategic-builder",
    label: "Strategic Builder",
    catchphrase: "The Saver",
    archetype: "Strategic Builder",
    headline: "Long-view planner with structure-first habits and a selective appetite for upside.",
    signature: "You build stability first, then look for intelligent growth.",
    monthlySpend: 4680,
    monthlyBudget: 5200,
    spendMetrics: [
      {
        label: "Essentials",
        value: 38,
        change: -1,
        blurb: "Core bills are steady and easy to predict month to month.",
        tone: "calm",
      },
      {
        label: "Future Self",
        value: 19,
        change: 2,
        blurb: "Savings and investing usually get funded before the month gets crowded.",
        tone: "growth",
      },
      {
        label: "Lifestyle",
        value: 17,
        change: -2,
        blurb: "Optional spending is present, but it rarely overwhelms the plan.",
        tone: "warm",
      },
      {
        label: "Debt + Credit",
        value: 11,
        change: 0,
        blurb: "Obligations are manageable and not creating much drag right now.",
        tone: "info",
      },
      {
        label: "Flex Buffer",
        value: 15,
        change: 1,
        blurb: "You keep some room for noise without fully loosening the system.",
        tone: "calm",
      },
    ],
    ringMetrics: [
      {
        label: "Protected Cash Flow",
        value: 74,
        detail: "Most recurring obligations are supported by stable income and repeatable habits.",
        tone: "safe",
      },
      {
        label: "Percent At Risk",
        value: 18,
        detail: "Only a thin slice of the month becomes exposed if cash flow tightens suddenly.",
        tone: "risk",
      },
      {
        label: "Easy To Re-route",
        value: 42,
        detail: "You have some optional spend to redirect, though not unlimited freedom to do it.",
        tone: "flex",
      },
    ],
    creditPeaks: [
      { label: "Payment Rhythm", score: 89, detail: "On-time behavior is the strongest part of this terrain." },
      { label: "Utilization Slope", score: 63, detail: "Balances are mostly controlled, but there is still room to tighten." },
      { label: "Account Age Ridge", score: 74, detail: "Patience is helping the file look more seasoned." },
      { label: "Inquiry Pressure", score: 41, detail: "Recent activity adds a little turbulence to the profile." },
      { label: "Credit Mix", score: 68, detail: "The mix is credible without looking overextended." },
    ],
    scores: {
      savingDiscipline: 82,
      riskTolerance: 61,
      spendingControl: 44,
      planningHorizon: 78,
      creditAwareness: 73,
      investingCuriosity: 67,
      financialConsistency: 55,
      lifestyleFlexibility: 39,
    },
    trend: {
      savingDiscipline: 4,
      spendingControl: -3,
      planningHorizon: 2,
      creditAwareness: 5,
    },
  },
  {
    id: "free-spirited-spender",
    label: "Free-Spirited Spender",
    catchphrase: "The Experience Seeker",
    archetype: "Free-Spirited Spender",
    headline: "Flexible, fast-moving, and highly motivated by experience, freedom, and the present moment.",
    signature: "You adapt quickly, but the current month often gets a louder voice than the future one.",
    monthlySpend: 5410,
    monthlyBudget: 5200,
    spendMetrics: [
      {
        label: "Essentials",
        value: 34,
        change: 1,
        blurb: "Fixed costs are not overwhelming, which leaves more room for discretionary drift.",
        tone: "calm",
      },
      {
        label: "Future Self",
        value: 9,
        change: -2,
        blurb: "Saving often starts later than you intend and competes with real-time wants.",
        tone: "growth",
      },
      {
        label: "Lifestyle",
        value: 29,
        change: 4,
        blurb: "Experiences, convenience, and impulse categories expand quickly.",
        tone: "warm",
      },
      {
        label: "Debt + Credit",
        value: 13,
        change: 2,
        blurb: "Short-term flexibility leans on credit more often than ideal.",
        tone: "info",
      },
      {
        label: "Flex Buffer",
        value: 15,
        change: -3,
        blurb: "The month feels open until a surprise lands in it.",
        tone: "calm",
      },
    ],
    ringMetrics: [
      {
        label: "Protected Cash Flow",
        value: 49,
        detail: "Some of the month is secure, but your margin gets thin when plans stack up.",
        tone: "safe",
      },
      {
        label: "Percent At Risk",
        value: 36,
        detail: "A meaningful share of spending is vulnerable if income or priorities shift quickly.",
        tone: "risk",
      },
      {
        label: "Easy To Re-route",
        value: 58,
        detail: "You can cut back quickly, but mostly by hitting lifestyle categories first.",
        tone: "flex",
      },
    ],
    creditPeaks: [
      { label: "Payment Rhythm", score: 66, detail: "Payment behavior is decent, but not yet fully automatic." },
      { label: "Utilization Slope", score: 38, detail: "Balances can climb fast when lifestyle spending spikes." },
      { label: "Account Age Ridge", score: 52, detail: "The file has some maturity, but not much depth." },
      { label: "Inquiry Pressure", score: 34, detail: "New account curiosity adds friction to the landscape." },
      { label: "Credit Mix", score: 45, detail: "Limited variety means each account move matters more." },
    ],
    scores: {
      savingDiscipline: 34,
      riskTolerance: 72,
      spendingControl: 29,
      planningHorizon: 41,
      creditAwareness: 46,
      investingCuriosity: 54,
      financialConsistency: 37,
      lifestyleFlexibility: 84,
    },
    trend: {
      lifestyleFlexibility: 3,
      spendingControl: -5,
      savingDiscipline: -4,
      creditAwareness: -2,
    },
  },
  {
    id: "curious-optimizer",
    label: "Curious Optimizer",
    catchphrase: "The Entrepreneur",
    archetype: "Curious Optimizer",
    headline: "Balanced, growth-minded, and always looking for a smarter or more efficient system.",
    signature: "You are pragmatic enough to stay grounded and curious enough to keep iterating.",
    monthlySpend: 4895,
    monthlyBudget: 5400,
    spendMetrics: [
      {
        label: "Essentials",
        value: 36,
        change: 0,
        blurb: "Baseline costs are tidy and generally well understood.",
        tone: "calm",
      },
      {
        label: "Future Self",
        value: 15,
        change: 3,
        blurb: "Savings and investing stay active even while you experiment.",
        tone: "growth",
      },
      {
        label: "Lifestyle",
        value: 22,
        change: 1,
        blurb: "Optional spending is present, but usually attached to a reason.",
        tone: "warm",
      },
      {
        label: "Debt + Credit",
        value: 10,
        change: -1,
        blurb: "Credit tends to be used strategically rather than reactively.",
        tone: "info",
      },
      {
        label: "Flex Buffer",
        value: 17,
        change: 2,
        blurb: "You keep enough slack to pivot when a better plan appears.",
        tone: "calm",
      },
    ],
    ringMetrics: [
      {
        label: "Protected Cash Flow",
        value: 63,
        detail: "Your base is solid, even while you explore new ways to grow.",
        tone: "safe",
      },
      {
        label: "Percent At Risk",
        value: 24,
        detail: "Risk is present, but it is usually intentional rather than accidental.",
        tone: "risk",
      },
      {
        label: "Easy To Re-route",
        value: 48,
        detail: "You retain enough optionality to pivot without derailing the month.",
        tone: "flex",
      },
    ],
    creditPeaks: [
      { label: "Payment Rhythm", score: 82, detail: "Repayment behavior is stable and confidence-building." },
      { label: "Utilization Slope", score: 58, detail: "Utilization responds well when you actively manage it." },
      { label: "Account Age Ridge", score: 61, detail: "The profile is maturing into something more resilient." },
      { label: "Inquiry Pressure", score: 48, detail: "Healthy curiosity still needs a little pacing." },
      { label: "Credit Mix", score: 71, detail: "You are building breadth without looking reckless." },
    ],
    scores: {
      savingDiscipline: 69,
      riskTolerance: 66,
      spendingControl: 59,
      planningHorizon: 71,
      creditAwareness: 64,
      investingCuriosity: 81,
      financialConsistency: 62,
      lifestyleFlexibility: 57,
    },
    trend: {
      investingCuriosity: 6,
      savingDiscipline: 2,
      financialConsistency: 3,
      riskTolerance: 1,
    },
  },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

function getToneClass(tone: SpendMetric["tone"] | RingMetric["tone"]) {
  const classes = {
    calm: "tone-calm",
    growth: "tone-growth",
    warm: "tone-warm",
    info: "tone-info",
    safe: "tone-safe",
    risk: "tone-risk",
    flex: "tone-flex",
  } as const;

  return classes[tone];
}

function getTrendClass(change: number) {
  if (change > 0) {
    return "trend-up";
  }

  if (change < 0) {
    return "trend-down";
  }

  return "trend-flat";
}

function getMountainPalette(score: number) {
  const hue = 5 + score * 1.18;
  return {
    fill: `hsl(${hue} 46% 58%)`,
    stroke: `hsl(${hue} 38% 40%)`,
    tree: `hsl(${clamp(hue - 16, 10, 130)} 34% 28%)`,
    glow: `hsla(${hue} 54% 70% / 0.24)`,
  };
}

function SpendBar({ metric }: { metric: SpendMetric }) {
  return (
    <article className={`behavior-metric-card ${getToneClass(metric.tone)}`}>
      <div className="behavior-metric-card-head">
        <div>
          <strong>{metric.label}</strong>
          <p>{metric.blurb}</p>
        </div>
        <span className={`behavior-trend-pill ${getTrendClass(metric.change)}`}>
          {metric.change > 0 ? `+${metric.change}` : metric.change} pts
        </span>
      </div>

      <div className="behavior-progress-meta">
        <span>Share of spend</span>
        <strong>{metric.value}%</strong>
      </div>

      <div className="behavior-progress-track">
        <motion.div
          className="behavior-progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${metric.value}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>
    </article>
  );
}

function CurrentSpendView({ profile }: { profile: BehaviorProfile }) {
  const usedPercent = clamp((profile.monthlySpend / profile.monthlyBudget) * 100, 0, 100);
  const remaining = profile.monthlyBudget - profile.monthlySpend;

  return (
    <div className="behavior-section-grid behavior-section-grid-spend">
      <section className="behavior-card behavior-card-hero">
        <div className="behavior-card-header">
          <div>
            <p className="eyebrow">Current spend</p>
            <h2>Where the month is going right now</h2>
          </div>
          <span className="section-tag">Budget pulse</span>
        </div>

        <div className="behavior-money-row">
          <div>
            <strong className="behavior-big-amount">{formatCurrency(profile.monthlySpend)}</strong>
            <p className="behavior-muted-copy">
              This view blends essentials, future-self funding, debt load, and optional categories
              into one cleaner monthly read.
            </p>
          </div>
          <article className="summary-card">
            <span>Monthly budget</span>
            <strong>{formatCurrency(profile.monthlyBudget)}</strong>
            <p>Live target for the current cycle.</p>
          </article>
        </div>

        <div className="behavior-progress-meta">
          <span>Budget used</span>
          <strong>{Math.round(usedPercent)}%</strong>
        </div>
        <div className="behavior-progress-track behavior-progress-track-large">
          <motion.div
            className="behavior-progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${usedPercent}%` }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        </div>

        <div className="summary-card-row">
          <article className="summary-card highlight">
            <span>Left to flex</span>
            <strong>{remaining >= 0 ? formatCurrency(remaining) : `-${formatCurrency(Math.abs(remaining))}`}</strong>
            <p>{remaining >= 0 ? "Still available before the plan is stressed." : "Running past the current target."}</p>
          </article>
          <article className="summary-card">
            <span>Finance type</span>
            <strong>{profile.catchphrase}</strong>
            <p>{profile.signature}</p>
          </article>
        </div>
      </section>

      <section className="behavior-card">
        <div className="behavior-card-header">
          <div>
            <p className="eyebrow">Monthly mix</p>
            <h2>Spending layers with clearer hierarchy</h2>
          </div>
        </div>

        <div className="behavior-stack">
          {profile.spendMetrics.map((metric) => (
            <SpendBar key={metric.label} metric={metric} />
          ))}
        </div>
      </section>
    </div>
  );
}

function TradeoffView() {
  const [totalBudget, setTotalBudget] = useState(4200);
  const [percentages, setPercentages] = useState<number[]>(defaultBudgetPercentages);

  const dollarValues = deriveDollarValues(totalBudget, percentages);
  const displayPercentages = formatPercentagesForDisplay(percentages, 1);
  const displayDollars = formatBudgetDollarsForDisplay(totalBudget, dollarValues);
  const totalAllocated = displayDollars.reduce((running, value) => running + value, 0);
  const remainingDifference = Math.round(totalBudget) - totalAllocated;
  const totalDisplayedPercentage = displayPercentages.reduce((running, value) => running + value, 0);

  function handleBudgetChange(nextValue: string) {
    const parsedValue = Number(nextValue);
    if (!Number.isFinite(parsedValue)) {
      setTotalBudget(0);
      return;
    }

    setTotalBudget(Math.max(0, parsedValue));
  }

  function handleSliderChange(index: number, nextValue: number) {
    setPercentages((current) =>
      rebalancePercentages({
        percentages: current,
        changedIndex: index,
        nextPercentage: nextValue,
        fallbackPercentages: defaultBudgetPercentages,
      }),
    );
  }

  return (
    <div className="behavior-stack behavior-stack-lg">
      <section className="behavior-card behavior-card-hero budget-simulator-hero">
        <div className="behavior-card-header">
          <div>
            <p className="eyebrow">Spending trade-off</p>
            <h2>Interactive budgeting simulator with live proportional rebalancing</h2>
          </div>
          <span className="section-tag">Total always reconciles</span>
        </div>

        <p className="behavior-muted-copy">
          Start with a projected monthly budget, then move any category slider. The category you
          change is treated as locked, and every other category automatically absorbs the difference
          in proportion to its previous share so the total always stays at 100%.
        </p>

        <div className="budget-simulator-hero-grid">
          <div className="budget-simulator-budget-panel">
            <strong className="behavior-big-amount">{formatCurrency(totalBudget)}</strong>
            <label className="field-control budget-input-control">
              <span>Total projected monthly budget</span>
              <input
                min={0}
                step={25}
                type="number"
                value={totalBudget}
                onChange={(event) => handleBudgetChange(event.target.value)}
              />
            </label>
            <p className="behavior-muted-copy">
              Base allocations start at fixed baseline weights for housing, food, transportation,
              utilities, entertainment, and savings.
            </p>
          </div>

          <div className="summary-card-row budget-summary-row">
            <article className="summary-card highlight">
              <span>Total budget</span>
              <strong>{formatCurrency(totalBudget)}</strong>
              <p>Projected amount for the full month.</p>
            </article>
            <article className="summary-card">
              <span>Total allocated</span>
              <strong>{formatCurrency(totalAllocated)}</strong>
              <p>{totalDisplayedPercentage.toFixed(1)}% of the budget is assigned.</p>
            </article>
            <article className="summary-card">
              <span>Remaining difference</span>
              <strong>{formatCurrency(remainingDifference)}</strong>
              <p>Largest-remainder rounding keeps the displayed dollars fully reconciled.</p>
            </article>
          </div>
        </div>

        <div className="budget-visual-card">
          <div className="budget-visual-head">
            <div>
              <p className="eyebrow">Allocation overview</p>
              <h3>Horizontal stacked budget view</h3>
            </div>
            <span className="budget-visual-total">{totalDisplayedPercentage.toFixed(1)}%</span>
          </div>

          <div className="budget-stack-bar" aria-label="Budget allocation stacked bar">
            {budgetCategories.map((category, index) => (
              <div
                key={category.id}
                className="budget-stack-segment"
                style={{
                  width: `${percentages[index]}%`,
                  background: category.color,
                }}
                title={`${category.label}: ${displayPercentages[index].toFixed(1)}%`}
              />
            ))}
          </div>

          <div className="budget-legend-grid">
            {budgetCategories.map((category, index) => (
              <article key={category.id} className="budget-legend-item">
                <span className="budget-legend-swatch" style={{ background: category.color }} />
                <div>
                  <strong>{category.label}</strong>
                  <p>
                    {displayPercentages[index].toFixed(1)}% · {formatCurrency(displayDollars[index])}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="behavior-card">
        <div className="behavior-card-header">
          <div>
            <p className="eyebrow">Category controls</p>
            <h2>Move one slider and the rest rebalance proportionally</h2>
          </div>
          <span className="section-tag">Baseline-aware logic</span>
        </div>

        <div className="budget-category-stack">
          {budgetCategories.map((category, index) => (
            <article key={category.id} className="budget-category-card">
              <div className="budget-category-head">
                <div className="budget-category-title">
                  <span className="budget-legend-swatch" style={{ background: category.color }} />
                  <div>
                    <strong>{category.label}</strong>
                    <p>Baseline {category.baselinePercentage}%</p>
                  </div>
                </div>

                <div className="budget-category-values">
                  <strong>{formatCurrency(displayDollars[index])}</strong>
                  <span>{displayPercentages[index].toFixed(1)}%</span>
                </div>
              </div>

              <input
                className="range-slider budget-slider"
                max={100}
                min={0}
                step={0.1}
                type="range"
                value={percentages[index]}
                onChange={(event) => handleSliderChange(index, Number(event.target.value))}
              />

              <div className="budget-category-meta">
                <span>0%</span>
                <p>
                  This category locks to the new target while all other categories absorb the change
                  by their prior relative shares.
                </p>
                <span>100%</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function CreditTerrainView({ profile }: { profile: BehaviorProfile }) {
  return (
    <div className="behavior-stack behavior-stack-lg">
      <section className="behavior-card behavior-card-hero">
        <div className="behavior-card-header">
          <div>
            <p className="eyebrow">Credit terrain</p>
            <h2>Mountains shift from red to green as performance improves</h2>
          </div>
          <span className="section-tag">Red = weaker • Green = stronger</span>
        </div>

        <p className="behavior-muted-copy">
          Each ridge represents one credit factor. Lower scores lean red and flatter. Stronger scores
          rise greener with more tree coverage to make the terrain read instantly.
        </p>

        <div className="behavior-credit-landscape">
          <svg viewBox="0 0 920 340" aria-hidden="true">
            <defs>
              <linearGradient id="behaviorSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f6faf7" />
                <stop offset="100%" stopColor="#eee8dd" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="920" height="340" rx="28" fill="url(#behaviorSky)" />
            <circle cx="760" cy="74" r="36" fill="rgba(231, 184, 108, 0.42)" />
            <path
              d="M 0 265 C 120 232 238 236 382 274 C 548 316 714 302 920 252 L 920 340 L 0 340 Z"
              fill="rgba(141, 165, 154, 0.18)"
            />

            {profile.creditPeaks.map((peak, index) => {
              const x = 30 + index * 176;
              const width = 160;
              const baseY = 252 - (index % 2) * 10;
              const height = 88 + peak.score * 1.05;
              const palette = getMountainPalette(peak.score);
              const treeCount = Math.max(2, Math.round(peak.score / 24));
              const mountainPath = `M ${x} ${baseY} L ${x + width / 2} ${baseY - height} L ${x + width} ${baseY} Z`;
              const ridgePath = `M ${x + width / 2} ${baseY - height} L ${x + width * 0.7} ${baseY - height * 0.34} L ${x + width} ${baseY}`;

              return (
                <g key={peak.label}>
                  <ellipse
                    cx={x + width / 2}
                    cy={baseY + 10}
                    rx={width * 0.42}
                    ry="16"
                    fill={palette.glow}
                  />
                  <motion.path
                    d={mountainPath}
                    fill={palette.fill}
                    stroke={palette.stroke}
                    strokeWidth="2.5"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, delay: index * 0.05 }}
                  />
                  <path d={ridgePath} fill="rgba(255,255,255,0.26)" />

                  {Array.from({ length: treeCount }).map((_, treeIndex) => {
                    const treeX = x + 24 + treeIndex * 20;
                    const treeBaseY = baseY - 6 - (treeIndex % 2) * 6;

                    return (
                      <g key={`${peak.label}-tree-${treeIndex}`}>
                        <rect x={treeX + 4} y={treeBaseY + 12} width="4" height="10" rx="2" fill="#6a5546" />
                        <path
                          d={`M ${treeX} ${treeBaseY + 14} L ${treeX + 6} ${treeBaseY} L ${treeX + 12} ${treeBaseY + 14} Z`}
                          fill={palette.tree}
                        />
                      </g>
                    );
                  })}

                  <foreignObject x={x + 18} y={baseY + 12} width="126" height="68">
                    <div className="behavior-credit-peak-card">
                      <span>{peak.label}</span>
                      <strong>{peak.score}</strong>
                    </div>
                  </foreignObject>
                </g>
              );
            })}
          </svg>
        </div>
      </section>

      <div className="behavior-credit-grid">
        {profile.creditPeaks.map((peak) => {
          const palette = getMountainPalette(peak.score);

          return (
            <motion.article
              key={peak.label}
              className="behavior-card behavior-credit-card"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.18 }}
            >
              <div className="behavior-credit-card-head">
                <div>
                  <strong>{peak.label}</strong>
                  <p>{peak.detail}</p>
                </div>
                <span className="behavior-score-badge" style={{ background: palette.stroke }}>
                  {peak.score}
                </span>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

void CreditTerrainView;

export function FinancialBehaviorTabs() {
  const [activeView, setActiveView] = useState<BehaviorViewKey>("personality");
  const [activeProfileId, setActiveProfileId] = useState<ProfileId>("strategic-builder");
  const [activeArchetypeId, setActiveArchetypeId] = useState<SavingsArchetypeId>("system-saver");

  const activeProfile = profiles.find((profile) => profile.id === activeProfileId) ?? profiles[0];
  const activeArchetype =
    savingsArchetypes.find((archetype) => archetype.id === activeArchetypeId) ?? savingsArchetypes[0];
  const isPersonalityView = activeView === "personality";
  const leadingTrait = [...activeArchetype.traitGraph].sort((left, right) => right.value - left.value)[0];

  return (
    <div className="panel-grid behavior-shell">
      <section className="panel-card glass-card behavior-overview-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Behavioral finance dashboard</p>
            <h2>Current spend, trade-offs, credit, and personality in one premium flow</h2>
          </div>
          <span className="section-tag">
            {isPersonalityView ? activeArchetype.tagline : activeProfile.catchphrase}
          </span>
        </div>

        <p className="behavior-muted-copy">
          {isPersonalityView
            ? "The personality view is now a savings-focused archetype system: behavior-based, visually distinct, and structured so it can later become a quiz result or onboarding module."
            : "This keeps the wider behavioral dashboard intact, with current-spend, trade-off, and credit views still tied to a live profile selection."}
        </p>

        <div className="summary-card-row">
          <article className="summary-card highlight">
            <span>{isPersonalityView ? "Selected saver type" : "Active archetype"}</span>
            <strong>{isPersonalityView ? activeArchetype.archetypeName : activeProfile.archetype}</strong>
            <p>{isPersonalityView ? activeArchetype.shortSummary : activeProfile.headline}</p>
          </article>
          <article className="summary-card">
            <span>{isPersonalityView ? "Core motivation" : "Saving + planning"}</span>
            <strong>
              {isPersonalityView
                ? activeArchetype.coreMotivation
                : `${activeProfile.scores.savingDiscipline} / ${activeProfile.scores.planningHorizon}`}
            </strong>
            <p>
              {isPersonalityView
                ? "Behavioral driver behind the saving pattern."
                : "Core long-term planning signal."}
            </p>
          </article>
          <article className="summary-card">
            <span>{isPersonalityView ? "Leading trait" : "Control + flexibility"}</span>
            <strong>
              {isPersonalityView
                ? leadingTrait.label
                : `${activeProfile.scores.spendingControl} / ${activeProfile.scores.lifestyleFlexibility}`}
            </strong>
            <p>
              {isPersonalityView
                ? "The strongest signal in the selected trait graph."
                : "How rigid or improvisational the month tends to feel."}
            </p>
          </article>
        </div>
      </section>

      <nav className="behavior-nav">
        {behaviorViews.map((view) => (
          <button
            key={view.key}
            className={`behavior-nav-pill${activeView === view.key ? " active" : ""}`}
            type="button"
            onClick={() => setActiveView(view.key)}
          >
            <span>{view.eyebrow}</span>
            <strong>{view.label}</strong>
          </button>
        ))}
      </nav>

      {!isPersonalityView ? (
        <div className="button-group">
          {profiles.map((candidate) => (
            <button
              key={candidate.id}
              className={`behavior-profile-pill${candidate.id === activeProfile.id ? " active" : ""}`}
              type="button"
              onClick={() => setActiveProfileId(candidate.id)}
            >
              <strong>{candidate.label}</strong>
              <span>{candidate.catchphrase}</span>
            </button>
          ))}
        </div>
      ) : null}

      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeView}-${isPersonalityView ? activeArchetype.id : activeProfile.id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="behavior-stage"
        >
          {activeView === "spend" ? <CurrentSpendView profile={activeProfile} /> : null}
          {activeView === "tradeoff" ? <TradeoffView /> : null}
          {activeView === "personality" ? (
            <SavingsPersonalityModule
              selectedId={activeArchetypeId}
              onSelect={setActiveArchetypeId}
              hierarchy="primary"
            />
          ) : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
