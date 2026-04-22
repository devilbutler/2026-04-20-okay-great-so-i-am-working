import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";

import { formatCurrency } from "../lib/format";

type RecapTone = "gold" | "forest" | "clay" | "sage" | "blue" | "soft";

interface StoryCardProps {
  eyebrow: string;
  title: string;
  badge?: string;
  tone: RecapTone;
  delay?: number;
  children: ReactNode;
}

interface CategoryShift {
  label: string;
  thisMonth: number;
  lastMonth: number;
  color: string;
}

interface SaveMoment {
  label: string;
  amount: number;
  detail: string;
}

const recapSteps = ["Saved", "Win", "Tradeoff", "Streak", "Future", "Next"];

const monthlyRecap = {
  monthLabel: "April",
  totalSaved: 184,
  priorMonthSaved: 96,
  goodSaves: 11,
  overBudgetMomentsReduced: 6,
  leftoverCashDelta: 112,
  bestCategory: "Coffee",
  bestStreakDays: 9,
  debtWeeksSaved: 2,
  interestAvoided: 17,
  annualProjection: 2208,
  savingsRateDelta: 3.1,
  nextMonthSuggestion:
    "Keep coffee and shopping nudges on, then set one dining limit for weekend plans so the gains stay easy to repeat.",
  smallHabitInsight:
    "The biggest lift came from tiny decisions you made early enough to matter, not one giant sacrifice at month-end.",
};

const categoryShifts: CategoryShift[] = [
  { label: "Coffee", thisMonth: 38, lastMonth: 64, color: "#c58f5f" },
  { label: "Rideshare", thisMonth: 74, lastMonth: 103, color: "#2f6654" },
  { label: "Dining", thisMonth: 188, lastMonth: 211, color: "#bf604a" },
];

const saveMoments: SaveMoment[] = [
  {
    label: "Impulse shopping pauses",
    amount: 48,
    detail: "Skipping 6 fast purchases kept the month from drifting late.",
  },
  {
    label: "Coffee pullback",
    amount: 26,
    detail: "One fewer weekday coffee run each week added up without feeling restrictive.",
  },
  {
    label: "Rideshare swaps",
    amount: 29,
    detail: "Two planned transit swaps trimmed higher-cost late-night ride trips.",
  },
];

function StoryCard({ eyebrow, title, badge, tone, delay = 0, children }: StoryCardProps) {
  return (
    <motion.section
      className={`panel-card glass-card monthly-recap-story monthly-recap-story-${tone}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.42, delay }}
    >
      <div className="section-header">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        {badge ? <span className="section-tag">{badge}</span> : null}
      </div>
      {children}
    </motion.section>
  );
}

function CountUp({
  value,
  duration = 1000,
  formatter,
}: {
  value: number;
  duration?: number;
  formatter: (value: number) => string;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let frameId = 0;
    let startTime: number | null = null;

    function tick(timestamp: number) {
      if (startTime === null) {
        startTime = timestamp;
      }

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - (1 - progress) ** 3;
      setDisplayValue(value * easedProgress);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [duration, value]);

  return <>{formatter(displayValue)}</>;
}

export function MonthlyRecapTab() {
  const deltaVsLastMonth = monthlyRecap.totalSaved - monthlyRecap.priorMonthSaved;
  const maxCategorySpend = Math.max(
    ...categoryShifts.map((item) => Math.max(item.thisMonth, item.lastMonth)),
  );

  return (
    <div className="panel-grid panel-grid-monthly-recap">
      <StoryCard
        eyebrow="Savings Wrapped"
        title={`You saved ${formatCurrency(monthlyRecap.totalSaved)} this month`}
        badge={`${monthlyRecap.monthLabel} recap`}
        tone="gold"
      >
        <div className="monthly-recap-step-row" aria-label="Monthly recap story steps">
          {recapSteps.map((step, index) => (
            <span key={step} className="monthly-recap-step-pill">
              <strong>{index + 1}</strong>
              <span>{step}</span>
            </span>
          ))}
        </div>

        <div className="monthly-recap-hero-grid">
          <div className="monthly-recap-hero-copy">
            <strong className="monthly-recap-big-amount">
              <CountUp
                value={monthlyRecap.totalSaved}
                formatter={(value) => formatCurrency(Math.round(value))}
              />
            </strong>
            <p className="monthly-recap-hero-subtext">
              That is {formatCurrency(deltaVsLastMonth)} more than last month, mostly from better
              coffee, rideshare, and shopping decisions made before spending snowballed.
            </p>
            <div className="monthly-recap-progress-row">
              <span>Good saves: {monthlyRecap.goodSaves}</span>
              <span>Best streak: {monthlyRecap.bestStreakDays} days</span>
              <span>Leftover cash: +{formatCurrency(monthlyRecap.leftoverCashDelta)}</span>
            </div>
          </div>

          <div className="monthly-recap-stat-grid">
            <article className="summary-card highlight">
              <span>Good saves</span>
              <strong>
                <CountUp
                  value={monthlyRecap.goodSaves}
                  duration={850}
                  formatter={(value) => Math.round(value).toString()}
                />
              </strong>
              <p>Timely moments where the app helped you avoid overspending.</p>
            </article>
            <article className="summary-card">
              <span>Over-budget moments reduced</span>
              <strong>
                <CountUp
                  value={monthlyRecap.overBudgetMomentsReduced}
                  duration={900}
                  formatter={(value) => Math.round(value).toString()}
                />
              </strong>
              <p>Fewer categories crossed their spending limits this month.</p>
            </article>
            <article className="summary-card">
              <span>Extra yearly pace</span>
              <strong>
                <CountUp
                  value={monthlyRecap.annualProjection}
                  duration={1100}
                  formatter={(value) => formatCurrency(Math.round(value))}
                />
              </strong>
              <p>What this month's behavior would look like across a full year.</p>
            </article>
          </div>
        </div>
      </StoryCard>

      <StoryCard
        eyebrow="Biggest Win"
        title={`${monthlyRecap.bestCategory} was your strongest improvement`}
        badge="Compared to last month"
        tone="forest"
        delay={0.05}
      >
        <p className="behavior-muted-copy">
          Coffee spending dropped without disappearing entirely, which is exactly the kind of
          behavior change that tends to stick.
        </p>

        <div className="monthly-recap-compare-grid">
          {categoryShifts.map((category) => (
            <article key={category.label} className="monthly-recap-compare-card">
              <div className="monthly-recap-compare-head">
                <strong>{category.label}</strong>
                <span>
                  {formatCurrency(category.lastMonth - category.thisMonth)} saved vs. last month
                </span>
              </div>

              <div className="monthly-recap-bar-stack">
                <div className="monthly-recap-bar-row">
                  <span>Last month</span>
                  <div className="monthly-recap-bar-track">
                    <div
                      className="monthly-recap-bar-fill previous"
                      style={{ width: `${(category.lastMonth / maxCategorySpend) * 100}%` }}
                    />
                  </div>
                  <strong>{formatCurrency(category.lastMonth)}</strong>
                </div>
                <div className="monthly-recap-bar-row">
                  <span>This month</span>
                  <div className="monthly-recap-bar-track">
                    <div
                      className="monthly-recap-bar-fill current"
                      style={{
                        width: `${(category.thisMonth / maxCategorySpend) * 100}%`,
                        background: category.color,
                      }}
                    />
                  </div>
                  <strong>{formatCurrency(category.thisMonth)}</strong>
                </div>
              </div>
            </article>
          ))}
        </div>
      </StoryCard>

      <StoryCard
        eyebrow="Smart Tradeoffs"
        title={`Skipping small impulse moments kept ${formatCurrency(48)} in your pocket`}
        badge="Small habit, big impact"
        tone="clay"
        delay={0.1}
      >
        <div className="monthly-recap-moment-grid">
          {saveMoments.map((moment) => (
            <article key={moment.label} className="monthly-recap-moment-card">
              <span>{moment.label}</span>
              <strong>{formatCurrency(moment.amount)}</strong>
              <p>{moment.detail}</p>
            </article>
          ))}
        </div>

        <p className="monthly-recap-story-note">{monthlyRecap.smallHabitInsight}</p>
      </StoryCard>

      <StoryCard
        eyebrow="Behavior Moment"
        title={`${monthlyRecap.bestStreakDays} days was your best no-drift stretch`}
        badge="Consistency win"
        tone="sage"
        delay={0.15}
      >
        <div className="monthly-recap-highlight-grid">
          <article className="monthly-recap-highlight-card">
            <span>Best streak</span>
            <strong>{monthlyRecap.bestStreakDays} days</strong>
            <p>No over-budget discretionary categories during your strongest run this month.</p>
          </article>
          <article className="monthly-recap-highlight-card">
            <span>Notification saves</span>
            <strong>4 timely nudges</strong>
            <p>Coffee and shopping reminders were the most effective before likely spend moments.</p>
          </article>
          <article className="monthly-recap-highlight-card">
            <span>Leftover cash</span>
            <strong>+{formatCurrency(monthlyRecap.leftoverCashDelta)}</strong>
            <p>More room was left at month-end because fewer quick tradeoffs turned into overspend.</p>
          </article>
        </div>
      </StoryCard>

      <StoryCard
        eyebrow="Future Impact"
        title="This month helped your longer-range picture too"
        badge="Debt + savings payoff"
        tone="blue"
        delay={0.2}
      >
        <div className="monthly-recap-impact-grid">
          <article className="monthly-recap-impact-card">
            <span>Debt payoff timeline</span>
            <strong>{monthlyRecap.debtWeeksSaved} weeks faster</strong>
            <p>Extra cash flow and fewer overspend moments shortened the path modestly but clearly.</p>
          </article>
          <article className="monthly-recap-impact-card">
            <span>Interest avoided</span>
            <strong>{formatCurrency(monthlyRecap.interestAvoided)}</strong>
            <p>Less carried balance meant less interest drag from the month's discretionary spend.</p>
          </article>
          <article className="monthly-recap-impact-card">
            <span>Savings rate change</span>
            <strong>+{monthlyRecap.savingsRateDelta.toFixed(1)} pts</strong>
            <p>Your savings share improved because more of the month stayed intentional.</p>
          </article>
        </div>
      </StoryCard>

      <StoryCard
        eyebrow="Next Month"
        title={`At this pace, you could save ${formatCurrency(monthlyRecap.annualProjection)} more this year`}
        badge="Keep the momentum"
        tone="soft"
        delay={0.25}
      >
        <div className="monthly-recap-close-grid">
          <article className="monthly-recap-close-card">
            <span>What worked</span>
            <strong>Earlier tradeoffs beat late cleanups</strong>
            <p>
              Your strongest outcomes came from making small decisions before spending drift had
              time to compound.
            </p>
          </article>
          <article className="monthly-recap-close-card">
            <span>Next move</span>
            <strong>{monthlyRecap.nextMonthSuggestion}</strong>
            <p>Keep the plan light enough to repeat, not intense enough to burn out on.</p>
          </article>
        </div>
      </StoryCard>
    </div>
  );
}
