import { useState } from "react";

import {
  deriveDollarValues,
  formatBudgetDollarsForDisplay,
  formatPercentagesForDisplay,
  rebalancePercentages,
} from "../lib/budgetRebalance";
import { formatCurrency } from "../lib/format";

interface BudgetCategoryDefinition {
  id: string;
  label: string;
  baselinePercentage: number;
  color: string;
}

const budgetCategories: BudgetCategoryDefinition[] = [
  { id: "housing", label: "Housing", baselinePercentage: 30, color: "#24463b" },
  { id: "food", label: "Food", baselinePercentage: 15, color: "#c58f5f" },
  { id: "transportation", label: "Transportation", baselinePercentage: 10, color: "#6f8d81" },
  { id: "utilities", label: "Utilities", baselinePercentage: 10, color: "#47688e" },
  { id: "entertainment", label: "Entertainment", baselinePercentage: 10, color: "#bf604a" },
  { id: "savings", label: "Savings", baselinePercentage: 25, color: "#d8a24a" },
];

const defaultBudgetPercentages = budgetCategories.map((category) => category.baselinePercentage);

export function BudgetSimulatorTab() {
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
      // The changed category stays locked at the user's chosen percentage.
      // Everything else absorbs the difference based on its prior relative share.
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
            <p className="eyebrow">Budget Simulator</p>
            <h2>Interactive spending trade-off tool with live proportional rebalancing</h2>
          </div>
          <span className="section-tag">Total always stays fixed</span>
        </div>

        <p className="behavior-muted-copy">
          Start with one projected monthly budget. Move any category slider and Lumo locks that
          category to the new percentage while the remaining categories rebalance proportionally so
          the full budget always stays at 100%.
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
              Baseline allocations begin at fixed weights for housing, food, transportation,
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
              <p>Largest-remainder rounding keeps displayed dollars fully reconciled.</p>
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
                    {displayPercentages[index].toFixed(1)}% • {formatCurrency(displayDollars[index])}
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
            <h2>Move one slider and the rest absorb the change</h2>
          </div>
          <span className="section-tag">Proportional redistribution</span>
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
                  This category locks to the new target while the other categories rebalance using
                  their prior relative shares.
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
