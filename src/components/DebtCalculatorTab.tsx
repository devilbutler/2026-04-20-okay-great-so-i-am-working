import { useState } from "react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { debtPresets, type DebtInputs, type DebtPresetKey } from "../data/mockData";
import { useRangedPlayback } from "../hooks/useRangedPlayback";
import { formatCompactCurrency, formatCurrency } from "../lib/format";
import { simulateDebt } from "../lib/debt";

type ViewMode = "month" | "year";

const debtPresetLabels: Record<DebtPresetKey, string> = {
  creditCard: "Credit Card",
  studentLoan: "Student Loan",
  autoLoan: "Auto Loan",
  personalLoan: "Personal Loan",
};

interface DebtTooltipRow {
  payload?: {
    displayLabel: string;
    currentRemaining: number;
    currentInterest: number;
    currentPrincipal: number;
    currentPayments: number;
  };
}

interface DebtTooltipProps {
  active?: boolean;
  payload?: DebtTooltipRow[];
}

function DebtTooltip({
  active,
  payload,
}: DebtTooltipProps) {
  if (!active || !payload?.length) {
    return null;
  }

  const row = payload[0]?.payload as {
    displayLabel: string;
    currentRemaining: number;
    currentInterest: number;
    currentPrincipal: number;
    currentPayments: number;
  };

  return (
    <div className="chart-tooltip">
      <strong>{row.displayLabel}</strong>
      <div className="chart-tooltip-rows">
        <div className="chart-tooltip-row">
          <span>Remaining balance</span>
          <span>{formatCurrency(row.currentRemaining)}</span>
        </div>
        <div className="chart-tooltip-row">
          <span>Cumulative principal</span>
          <span>{formatCurrency(row.currentPrincipal)}</span>
        </div>
        <div className="chart-tooltip-row">
          <span>Cumulative interest</span>
          <span>{formatCurrency(row.currentInterest)}</span>
        </div>
        <div className="chart-tooltip-row">
          <span>Total paid</span>
          <span>{formatCurrency(row.currentPayments)}</span>
        </div>
      </div>
    </div>
  );
}

function payoffDate(startDate: string, monthOffset: number | null): string {
  if (monthOffset === null) {
    return "Not reached";
  }

  const date = new Date(`${startDate}-01T00:00:00`);
  date.setMonth(date.getMonth() + monthOffset);
  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

export function DebtCalculatorTab() {
  const [inputs, setInputs] = useState<DebtInputs>({
    debtPreset: "studentLoan",
    paymentStartDate: "2026-04",
    lumpSumPayment: 300,
    lumpSumMonth: 6,
    ...debtPresets.studentLoan,
  } as DebtInputs);
  const [viewMode, setViewMode] = useState<ViewMode>("month");
  const [showComparison, setShowComparison] = useState(true);
  const [hiddenKeys, setHiddenKeys] = useState<string[]>([]);
  const paymentPlayback = useRangedPlayback({
    min: inputs.minimumPayment,
    max: 900,
    step: 10,
    value: inputs.monthlyPayment,
    durationMs: 6500,
    onValueChange: (value) => {
      setInputs((current) => ({
        ...current,
        monthlyPayment: value,
      }));
    },
  });

  const minimumScenario = simulateDebt(inputs, inputs.minimumPayment, 0);
  const currentScenario = simulateDebt(inputs, inputs.monthlyPayment, inputs.extraPayment);
  const aggressiveScenario = simulateDebt(
    inputs,
    inputs.monthlyPayment + 120,
    inputs.extraPayment + 60,
  );

  const basePoints = currentScenario.points;
  const chartData = basePoints
    .filter((point) => (viewMode === "month" ? true : point.monthIndex % 12 === 0 || point.monthIndex === currentScenario.summary.payoffMonthIndex))
    .map((point, index) => {
      const minimumPoint = minimumScenario.points[Math.min(point.monthIndex, minimumScenario.points.length - 1)];
      const aggressivePoint = aggressiveScenario.points[Math.min(point.monthIndex, aggressiveScenario.points.length - 1)];

      return {
        key: point.monthIndex,
        displayLabel: viewMode === "month" ? `Month ${point.monthIndex}` : `Year ${index}`,
        xValue: viewMode === "month" ? point.monthIndex : index,
        currentRemaining: point.remainingBalance,
        currentInterest: point.cumulativeInterest,
        currentPrincipal: point.cumulativePrincipalPaid,
        currentPayments: point.cumulativePayments,
        minimumRemaining: minimumPoint.remainingBalance,
        aggressiveRemaining: aggressivePoint.remainingBalance,
      };
    });

  const interestSavings = minimumScenario.summary.totalInterest - currentScenario.summary.totalInterest;
  const timeSaved =
    (minimumScenario.summary.monthsToPayoff ?? currentScenario.summary.monthsToPayoff ?? 0) -
    (currentScenario.summary.monthsToPayoff ?? 0);

  function applyPreset(name: "Minimum only" | "Moderate payoff" | "Aggressive payoff") {
    paymentPlayback.stop();

    if (name === "Minimum only") {
      setInputs((current) => ({
        ...current,
        monthlyPayment: current.minimumPayment,
        extraPayment: 0,
      }));
      return;
    }

    if (name === "Moderate payoff") {
      setInputs((current) => ({
        ...current,
        monthlyPayment: current.minimumPayment + 70,
        extraPayment: 45,
      }));
      return;
    }

    setInputs((current) => ({
      ...current,
      monthlyPayment: current.minimumPayment + 180,
      extraPayment: 120,
    }));
  }

  function applyDebtPreset(nextPreset: DebtPresetKey) {
    const preset = debtPresets[nextPreset];
    setInputs((current) => ({
      ...current,
      debtPreset: nextPreset,
      startingBalance: preset.startingBalance ?? current.startingBalance,
      annualInterestRate: preset.annualInterestRate ?? current.annualInterestRate,
      minimumPayment: preset.minimumPayment ?? current.minimumPayment,
      monthlyPayment: preset.monthlyPayment ?? current.monthlyPayment,
      extraPayment: preset.extraPayment ?? current.extraPayment,
      annualPaymentIncrease: preset.annualPaymentIncrease ?? current.annualPaymentIncrease,
      monthlyFees: preset.monthlyFees ?? current.monthlyFees,
    }));
  }

  return (
    <div className="panel-grid panel-grid-debt">
      <section className="panel-card glass-card long-form-panel">
        <div className="section-header">
          <div>
            <p className="eyebrow">Debt Melt Calculator</p>
            <h2>Payoff speed, interest, and amortization in one place</h2>
          </div>
          <span className="section-tag">Month-by-month amortization</span>
        </div>

        <div className="summary-card-row">
          <article className="summary-card highlight">
            <span>Payoff date</span>
            <strong>{payoffDate(inputs.paymentStartDate, currentScenario.summary.payoffMonthIndex)}</strong>
            <p>Estimated date under the current payment plan.</p>
          </article>
          <article className="summary-card">
            <span>Months to payoff</span>
            <strong>{currentScenario.summary.monthsToPayoff ?? "Not reached"}</strong>
            <p>Exact amortization count from the debt engine.</p>
          </article>
          <article className="summary-card">
            <span>Total interest</span>
            <strong>{formatCompactCurrency(currentScenario.summary.totalInterest)}</strong>
            <p>Interest accrued before each monthly payment is applied.</p>
          </article>
          <article className="summary-card">
            <span>Interest saved</span>
            <strong>{formatCompactCurrency(interestSavings)}</strong>
            <p>{timeSaved} months faster than minimum-payment pace.</p>
          </article>
        </div>

        {!currentScenario.summary.willAmortize && (
          <div className="warning-banner">
            Current payments do not fully amortize this debt. Balance can grow over time.
          </div>
        )}

        <div className="control-card-grid">
          <div className="control-card">
            <p className="eyebrow">Debt type</p>
            <div className="button-group">
              {(["creditCard", "studentLoan", "autoLoan", "personalLoan"] as DebtPresetKey[]).map(
                (preset) => (
                  <button
                    key={preset}
                    className="control-pill"
                    type="button"
                    onClick={() => applyDebtPreset(preset)}
                  >
                    {debtPresetLabels[preset]}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="control-card">
            <p className="eyebrow">Payment presets</p>
            <div className="button-group">
              {(["Minimum only", "Moderate payoff", "Aggressive payoff"] as const).map((preset) => (
                <button
                  key={preset}
                  className="control-pill"
                  type="button"
                  onClick={() => applyPreset(preset)}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="control-card">
            <div className="slider-header">
              <div>
                <p className="eyebrow">Monthly payment</p>
                <strong>{formatCurrency(inputs.monthlyPayment)}</strong>
              </div>
              <div className="playback-controls">
                <button className="control-pill" type="button" onClick={paymentPlayback.play}>
                  Play
                </button>
                <button className="control-pill" type="button" onClick={paymentPlayback.pause}>
                  Pause
                </button>
                <button className="control-pill" type="button" onClick={paymentPlayback.replay}>
                  Replay
                </button>
                <button className="control-pill" type="button" onClick={paymentPlayback.reset}>
                  Reset
                </button>
              </div>
            </div>
            <input
              className="range-slider"
              max={900}
              min={inputs.minimumPayment}
              step={10}
              type="range"
              value={inputs.monthlyPayment}
              onChange={(event) => {
                paymentPlayback.stop();
                setInputs((current) => ({
                  ...current,
                  monthlyPayment: Number(event.target.value),
                }));
              }}
            />
          </div>

          <div className="control-card">
            <div className="slider-header">
              <div>
                <p className="eyebrow">Extra payment</p>
                <strong>{formatCurrency(inputs.extraPayment)}</strong>
              </div>
            </div>
            <input
              className="range-slider"
              max={500}
              min={0}
              step={10}
              type="range"
              value={inputs.extraPayment}
              onChange={(event) =>
                setInputs((current) => ({
                  ...current,
                  extraPayment: Number(event.target.value),
                }))
              }
            />
          </div>

          <div className="control-card">
            <div className="slider-header">
              <div>
                <p className="eyebrow">APR</p>
                <strong>{inputs.annualInterestRate.toFixed(1)}%</strong>
              </div>
            </div>
            <input
              className="range-slider"
              max={35}
              min={0}
              step={0.1}
              type="range"
              value={inputs.annualInterestRate}
              onChange={(event) =>
                setInputs((current) => ({
                  ...current,
                  annualInterestRate: Number(event.target.value),
                }))
              }
            />
          </div>
        </div>

        <div className="field-grid">
          <label className="field-control">
            <span>Starting balance</span>
            <input
              type="number"
              value={inputs.startingBalance}
              onChange={(event) =>
                setInputs((current) => ({
                  ...current,
                  startingBalance: Number(event.target.value),
                }))
              }
            />
          </label>
          <label className="field-control">
            <span>Minimum payment</span>
            <input
              type="number"
              value={inputs.minimumPayment}
              onChange={(event) =>
                setInputs((current) => ({
                  ...current,
                  minimumPayment: Number(event.target.value),
                }))
              }
            />
          </label>
          <label className="field-control">
            <span>Payment start date</span>
            <input
              type="month"
              value={inputs.paymentStartDate}
              onChange={(event) =>
                setInputs((current) => ({
                  ...current,
                  paymentStartDate: event.target.value,
                }))
              }
            />
          </label>
          <label className="field-control">
            <span>Lump sum payment</span>
            <input
              type="number"
              value={inputs.lumpSumPayment}
              onChange={(event) =>
                setInputs((current) => ({
                  ...current,
                  lumpSumPayment: Number(event.target.value),
                }))
              }
            />
          </label>
          <label className="field-control">
            <span>Lump sum month</span>
            <input
              type="number"
              value={inputs.lumpSumMonth}
              onChange={(event) =>
                setInputs((current) => ({
                  ...current,
                  lumpSumMonth: Number(event.target.value),
                }))
              }
            />
          </label>
          <label className="field-control">
            <span>Annual payment increase %</span>
            <input
              type="number"
              value={inputs.annualPaymentIncrease}
              onChange={(event) =>
                setInputs((current) => ({
                  ...current,
                  annualPaymentIncrease: Number(event.target.value),
                }))
              }
            />
          </label>
          <label className="field-control">
            <span>Monthly fees</span>
            <input
              type="number"
              value={inputs.monthlyFees}
              onChange={(event) =>
                setInputs((current) => ({
                  ...current,
                  monthlyFees: Number(event.target.value),
                }))
              }
            />
          </label>
          <label className="select-control">
            <span>View</span>
            <select value={viewMode} onChange={(event) => setViewMode(event.target.value as ViewMode)}>
              <option value="month">Month</option>
              <option value="year">Year</option>
            </select>
          </label>
          <label className="toggle-control">
            <input
              checked={showComparison}
              type="checkbox"
              onChange={(event) => setShowComparison(event.target.checked)}
            />
            <span>Compare scenarios</span>
          </label>
        </div>

        <div className="legend-strip">
          {[
            { key: "minimumRemaining", label: "Minimum", color: "#8da59a" },
            { key: "currentRemaining", label: "Current", color: "#24463b" },
            { key: "aggressiveRemaining", label: "Aggressive", color: "#bf604a" },
          ].map((series) => (
            <button
              key={series.key}
              className={`legend-button${hiddenKeys.includes(series.key) ? " muted" : ""}`}
              type="button"
              onClick={() =>
                setHiddenKeys((current) =>
                  current.includes(series.key)
                    ? current.filter((entry) => entry !== series.key)
                    : [...current, series.key],
                )
              }
            >
              <span className="legend-swatch" style={{ background: series.color }} />
              {series.label}
            </button>
          ))}
        </div>

        <div className="chart-panel tall">
          <ResponsiveContainer width="100%" height={520}>
            <ComposedChart data={chartData}>
              <CartesianGrid stroke="rgba(36, 70, 59, 0.08)" vertical={false} />
              <XAxis
                dataKey="xValue"
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) =>
                  viewMode === "month" ? `M${value}` : `Y${value}`
                }
                label={{ value: viewMode === "month" ? "Month" : "Year", position: "insideBottom", offset: -6 }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => formatCompactCurrency(Number(value))}
                label={{ value: "Balance", angle: -90, position: "insideLeft" }}
              />
              <Tooltip content={<DebtTooltip />} />
              <Legend content={() => <span />} />
              <ReferenceLine
                x={
                  viewMode === "month"
                    ? currentScenario.summary.payoffMonthIndex ?? undefined
                    : currentScenario.summary.payoffMonthIndex !== null
                      ? Math.floor(currentScenario.summary.payoffMonthIndex / 12)
                      : undefined
                }
                stroke="#7c9386"
                strokeDasharray="5 5"
                label={{ value: "Payoff", position: "top" }}
              />
              <Area
                type="monotone"
                dataKey="currentRemaining"
                fill="rgba(36, 70, 59, 0.12)"
                stroke="none"
                isAnimationActive
                animationDuration={260}
              />
              <Area
                type="monotone"
                dataKey="currentInterest"
                fill="rgba(191, 96, 74, 0.08)"
                stroke="none"
                isAnimationActive
                animationDuration={260}
              />
              {!hiddenKeys.includes("currentRemaining") && (
                <Line
                  dataKey="currentRemaining"
                  name="Current"
                  stroke="#24463b"
                  strokeWidth={3.8}
                  dot={false}
                  isAnimationActive
                  animationDuration={260}
                />
              )}
              {showComparison && !hiddenKeys.includes("minimumRemaining") && (
                <Line
                  dataKey="minimumRemaining"
                  name="Minimum"
                  stroke="#8da59a"
                  strokeWidth={2.4}
                  dot={false}
                  strokeDasharray="5 5"
                  isAnimationActive
                  animationDuration={260}
                />
              )}
              {showComparison && !hiddenKeys.includes("aggressiveRemaining") && (
                <Line
                  dataKey="aggressiveRemaining"
                  name="Aggressive"
                  stroke="#bf604a"
                  strokeWidth={2.8}
                  dot={false}
                  isAnimationActive
                  animationDuration={260}
                />
              )}
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
