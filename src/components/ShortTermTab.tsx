import { useEffect, useState } from "react";
import {
  Area,
  Brush,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ReferenceDot,
  ReferenceLine,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { motion } from "framer-motion";

import type { SpendMetricKey } from "../data/mockData";
import { formatCompactCurrency, formatCurrency, formatPercent, formatSignedPercent } from "../lib/format";
import {
  buildSpendChartData,
  getMetricLabel,
  getSpendGradientStops,
  getSpendSummary,
  getTopAnnotations,
  getTreePerformance,
  getWhatChangedCards,
  type SpendChartPoint,
} from "../lib/shortTerm";

type CompareMode = "planned" | "movingAverage";

interface LegendState {
  actual: boolean;
  planned: boolean;
  movingAverage: boolean;
}

interface ChartTooltipPayloadRow {
  value?: number;
  color?: string;
  name?: string;
  dataKey?: string | number;
  payload?: SpendChartPoint & { movingAverage: number };
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: ChartTooltipPayloadRow[];
}

function movingAverage(points: SpendChartPoint[]): number[] {
  return points.map((_, index) => {
    const slice = points.slice(Math.max(0, index - 2), index + 1);
    return slice.reduce((sum, point) => sum + point.actual, 0) / slice.length;
  });
}

function CategoryIcon({ category }: { category: "dining" | "transport" | "shopping" | "social" }) {
  if (category === "dining") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 3v8M10 3v8M8 3v18M16 3v18M16 3c2 2 2 6 0 8" />
      </svg>
    );
  }

  if (category === "transport") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 16h12l-1-7a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2l-1 7Z" />
        <path d="M7 16v2M17 16v2M8 19h8" />
      </svg>
    );
  }

  if (category === "shopping") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 8h12l-1.2 10H7.2L6 8Z" />
        <path d="M9 8a3 3 0 0 1 6 0" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
      <path d="M4 18a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3" />
    </svg>
  );
}

function SpendTooltip({
  active,
  payload,
  showMovingAverage,
}: ChartTooltipProps & {
  showMovingAverage: boolean;
}) {
  if (!active || !payload?.length) {
    return null;
  }

  const point = payload[0]?.payload;
  const rows = payload.filter((item) => item.dataKey !== "normalLow" && item.dataKey !== "normalHigh");

  return (
    <div className="chart-tooltip">
      <strong>{point?.label ?? point?.shortLabel ?? "Selected month"}</strong>
      <div className="chart-tooltip-rows">
        {rows.map((item) => (
          <div key={item.dataKey} className="chart-tooltip-row">
            <span className="chart-tooltip-key">
              <span
                className="chart-tooltip-marker"
                style={{ background: item.color ?? "#24463b" }}
              />
              {String(item.name)}
            </span>
            <span>{formatCurrency(Number(item.value ?? 0))}</span>
          </div>
        ))}
      </div>
      <div className="chart-tooltip-meta">
        <span>Actual change: {formatSignedPercent(point?.actualChangePct ?? 0)}</span>
        <span>Plan change: {formatSignedPercent(point?.plannedChangePct ?? 0)}</span>
        {showMovingAverage && <span>Moving average on</span>}
      </div>
    </div>
  );
}

function TreeVisual({ performance }: { performance: number }) {
  const clamped = Math.max(Math.min(performance, 0.18), -0.18);
  const normalized = (clamped + 0.18) / 0.36;
  const treeScale = 0.84 + normalized * 0.34;
  const blossomOpacity = 0.18 + normalized * 0.72;
  const leafOpacity = 0.45 + normalized * 0.55;
  const sway = 3 + normalized * 5;

  return (
    <div className="tree-panel">
      <motion.svg
        className="magnolia-svg"
        viewBox="0 0 360 280"
        animate={{ scale: treeScale }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
      >
        <ellipse cx="180" cy="250" rx="110" ry="16" fill="rgba(44, 94, 75, 0.14)" />
        <motion.g
          animate={{ rotate: [-sway, sway, -sway] }}
          transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          style={{ transformOrigin: "180px 220px" }}
        >
          <path d="M176 222 C172 178 172 124 180 84 C188 124 188 178 184 222 Z" fill="#6c4d37" />
          <path d="M180 128 C148 112 130 92 114 60" stroke="#6c4d37" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M180 142 C214 126 236 106 250 74" stroke="#6c4d37" strokeWidth="10" strokeLinecap="round" fill="none" />

          {[0, 1, 2, 3, 4, 5].map((index) => (
            <motion.ellipse
              key={`leaf-left-${index}`}
              cx={118 + index * 10}
              cy={72 + index * 12}
              rx="12"
              ry="28"
              fill={`rgba(47, 102, 84, ${leafOpacity})`}
              transform={`rotate(${-26 + index * 4} ${118 + index * 10} ${72 + index * 12})`}
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 3 + index * 0.2, repeat: Number.POSITIVE_INFINITY }}
            />
          ))}

          {[0, 1, 2, 3, 4, 5].map((index) => (
            <motion.ellipse
              key={`leaf-right-${index}`}
              cx={242 - index * 10}
              cy={82 + index * 10}
              rx="12"
              ry="28"
              fill={`rgba(47, 102, 84, ${leafOpacity})`}
              transform={`rotate(${22 - index * 4} ${242 - index * 10} ${82 + index * 10})`}
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 3.2 + index * 0.2, repeat: Number.POSITIVE_INFINITY }}
            />
          ))}

          {[
            [150, 78],
            [178, 64],
            [206, 78],
            [136, 108],
            [190, 106],
            [226, 114],
          ].map(([cx, cy], index) => (
            <motion.g
              key={`blossom-${cx}-${cy}`}
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 2.4 + index * 0.16, repeat: Number.POSITIVE_INFINITY }}
              style={{ transformOrigin: `${cx}px ${cy}px` }}
            >
              <ellipse cx={cx} cy={cy} rx="12" ry="24" fill={`rgba(244, 232, 227, ${blossomOpacity})`} />
              <ellipse cx={cx - 10} cy={cy + 6} rx="9" ry="18" fill={`rgba(218, 147, 128, ${blossomOpacity})`} transform={`rotate(-18 ${cx - 10} ${cy + 6})`} />
              <ellipse cx={cx + 10} cy={cy + 6} rx="9" ry="18" fill={`rgba(242, 206, 192, ${blossomOpacity})`} transform={`rotate(18 ${cx + 10} ${cy + 6})`} />
            </motion.g>
          ))}
        </motion.g>
      </motion.svg>
    </div>
  );
}

function GoalRing({
  baseProgress,
  dropPercent,
}: {
  baseProgress: number;
  dropPercent: number;
}) {
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const progressOffset = circumference - (baseProgress / 100) * circumference;
  const dropOffset = circumference - (dropPercent / 100) * circumference;

  return (
    <div className="tradeoff-goal-ring">
      <span className="tradeoff-goal-label">Tokyo goal pace</span>
      <svg viewBox="0 0 160 160" aria-hidden="true">
        <circle cx="80" cy="80" r={radius} fill="none" stroke="rgba(36, 70, 59, 0.12)" strokeWidth="16" />
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="#2f6654"
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={progressOffset}
          transform="rotate(-90 80 80)"
        />
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="#bf604a"
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dropOffset}
          transform={`rotate(${(baseProgress / 100) * 360 - 90} 80 80)`}
        />
      </svg>
      <div className="tradeoff-goal-copy">
        <strong>{baseProgress}%</strong>
        <span>funded</span>
      </div>
      <p className="tradeoff-drop-copy">{dropPercent}% progress at risk</p>
    </div>
  );
}

export function ShortTermTab() {
  const [metric, setMetric] = useState<SpendMetricKey>("total");
  const [dateRange, setDateRange] = useState<6 | 12>(12);
  const [compareMode, setCompareMode] = useState<CompareMode>("planned");
  const [showMovingAverage, setShowMovingAverage] = useState(true);
  const [legendState, setLegendState] = useState<LegendState>({
    actual: false,
    planned: false,
    movingAverage: false,
  });
  const [loading, setLoading] = useState(true);
  const [brushRange, setBrushRange] = useState<{ startIndex: number; endIndex: number } | null>(
    null,
  );
  const [selectedTradeoff, setSelectedTradeoff] = useState<"dining" | "transport" | "shopping" | "social">(
    "dining",
  );

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setLoading(false);
    }, 320);

    return () => window.clearTimeout(timeout);
  }, [metric, dateRange, compareMode]);

  const allPoints = buildSpendChartData(metric, dateRange);
  const maValues = movingAverage(allPoints);
  const points = allPoints.map((point, index) => ({
    ...point,
    movingAverage: maValues[index],
  }));
  const zoomedPoints =
    brushRange !== null ? points.slice(brushRange.startIndex, brushRange.endIndex + 1) : points;
  const summary = getSpendSummary(zoomedPoints);
  const changeCards = getWhatChangedCards(dateRange);
  const annotations = getTopAnnotations(zoomedPoints);
  const gradientStops = getSpendGradientStops(zoomedPoints);
  const targetValue = zoomedPoints.reduce((sum, point) => sum + point.planned, 0) / Math.max(zoomedPoints.length, 1);
  const treePerformance = getTreePerformance(zoomedPoints);
  const tradeoffSource = changeCards.find((card) => card.key === selectedTradeoff);
  const dropPercent = Math.max(
    Math.min(
      Math.round(
        (((tradeoffSource?.deltaUnits ?? 0) * 14) / 2800) * 100,
      ),
      18,
    ),
    2,
  );
  const latestTradeoffSpend = Math.max((tradeoffSource?.deltaUnits ?? 0) * 14, 28);

  if (loading) {
    return (
      <div className="panel-card glass-card loading-card">
        <div className="loading-copy">Loading short-term spend experience...</div>
      </div>
    );
  }

  if (!points.length) {
    return (
      <div className="panel-card glass-card empty-card">
        <h2>No spend data available</h2>
        <p>Add a linked account to populate the short-term spend chart.</p>
      </div>
    );
  }

  return (
    <div className="panel-grid panel-grid-short-term">
      <section className="panel-card glass-card short-main-panel">
        <div className="section-header">
          <div>
            <p className="eyebrow">Short Term Spend</p>
            <h2>Actual spend versus plan</h2>
          </div>
          <span className="section-tag">Graph first</span>
        </div>

        <div className="summary-card-row">
          <article className="summary-card highlight">
            <span>Latest actual</span>
            <strong>{formatCurrency(summary.latestActual)}</strong>
            <p>Current month actual spend.</p>
          </article>
          <article className="summary-card">
            <span>Plan gap</span>
            <strong>{formatSignedPercent((summary.latestVariance / summary.latestPlanned) * 100)}</strong>
            <p>Under target stays green. Over target warms toward red.</p>
          </article>
          <article className="summary-card">
            <span>Average variance</span>
            <strong>{formatCompactCurrency(summary.avgVariance)}</strong>
            <p>Average over or under performance across the visible range.</p>
          </article>
          <article className="summary-card">
            <span>Short-term score</span>
            <strong>{summary.score}</strong>
            <p>Blend of pace, stability, and recovery strength.</p>
          </article>
        </div>

        <div className="control-row">
          <div className="button-group">
            {[6, 12].map((range) => (
              <button
                key={range}
                className={`control-pill${dateRange === range ? " active" : ""}`}
                type="button"
                onClick={() => {
                  setDateRange(range as 6 | 12);
                  setBrushRange(null);
                }}
              >
                {range}M
              </button>
            ))}
          </div>

          <label className="select-control">
            <span>Metric</span>
            <select value={metric} onChange={(event) => setMetric(event.target.value as SpendMetricKey)}>
              <option value="total">Total spend</option>
              <option value="dining">Dining</option>
              <option value="transport">Transport</option>
              <option value="shopping">Shopping</option>
              <option value="social">Social</option>
            </select>
          </label>

          <label className="select-control">
            <span>Compare</span>
            <select value={compareMode} onChange={(event) => setCompareMode(event.target.value as CompareMode)}>
              <option value="planned">Planned spend</option>
              <option value="movingAverage">Moving average</option>
            </select>
          </label>

          <label className="toggle-control">
            <input
              checked={showMovingAverage}
              type="checkbox"
              onChange={(event) => setShowMovingAverage(event.target.checked)}
            />
            <span>Show moving average</span>
          </label>

          <button
            className="control-pill"
            type="button"
            onClick={() => setBrushRange(null)}
          >
            Reset zoom
          </button>
        </div>

        <div className="legend-strip">
          {[
            { key: "actual", label: "Actual", color: "#24463b" },
            { key: "planned", label: compareMode === "planned" ? "Planned" : "Target", color: "#c58f5f" },
            { key: "movingAverage", label: "3M average", color: "#8da59a" },
          ].map((item) => (
            <button
              key={item.key}
              className={`legend-button${legendState[item.key as keyof LegendState] ? " muted" : ""}`}
              type="button"
              onClick={() =>
                setLegendState((current) => ({
                  ...current,
                  [item.key]: !current[item.key as keyof LegendState],
                }))
              }
              onDoubleClick={() =>
                setLegendState({
                  actual: item.key !== "actual",
                  planned: item.key !== "planned",
                  movingAverage: item.key !== "movingAverage",
                })
              }
            >
              <span className="legend-swatch" style={{ background: item.color }} />
              {item.label}
            </button>
          ))}
        </div>

        <div className="chart-panel">
          <ResponsiveContainer width="100%" height={480}>
            <ComposedChart data={zoomedPoints}>
              <defs>
                <linearGradient id="actualVarianceGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  {gradientStops.map((stop) => (
                    <stop
                      key={`${stop.offset}-${stop.color}`}
                      offset={`${stop.offset}%`}
                      stopColor={stop.color}
                    />
                  ))}
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(36, 70, 59, 0.08)" vertical={false} />
              <XAxis
                dataKey="shortLabel"
                tickLine={false}
                axisLine={false}
                label={{ value: "Month", position: "insideBottom", offset: -6 }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => formatCompactCurrency(Number(value))}
                label={{ value: getMetricLabel(metric), angle: -90, position: "insideLeft" }}
              />
              <Tooltip
                content={
                  <SpendTooltip
                    showMovingAverage={showMovingAverage && compareMode === "movingAverage"}
                  />
                }
              />
              <Legend content={() => <span />} />
              <ReferenceArea
                y1={targetValue * 0.94}
                y2={targetValue * 1.06}
                fill="rgba(47, 102, 84, 0.08)"
                strokeOpacity={0}
              />
              <ReferenceLine
                y={targetValue}
                stroke="#7c9386"
                strokeDasharray="4 4"
                label={{ value: "Target", position: "insideTopRight" }}
              />
              {!legendState.actual && (
                <Area
                  dataKey="actual"
                  fill="url(#actualVarianceGradient)"
                  fillOpacity={0.08}
                  stroke="none"
                  isAnimationActive
                  animationDuration={260}
                />
              )}
              {!legendState.actual && (
                <Line
                  type="monotone"
                  dataKey="actual"
                  name="Actual"
                  stroke="url(#actualVarianceGradient)"
                  strokeWidth={4}
                  dot={{ r: 3.5 }}
                  activeDot={{ r: 6 }}
                  isAnimationActive
                  animationDuration={260}
                />
              )}
              {!legendState.planned && (
                <Line
                  type="monotone"
                  dataKey="planned"
                  name={compareMode === "planned" ? "Planned" : "Target"}
                  stroke="#c58f5f"
                  strokeWidth={3}
                  strokeDasharray={compareMode === "planned" ? "0" : "6 6"}
                  dot={false}
                  isAnimationActive
                  animationDuration={260}
                />
              )}
              {showMovingAverage && compareMode === "movingAverage" && !legendState.movingAverage && (
                <Line
                  type="monotone"
                  dataKey="movingAverage"
                  name="3M average"
                  stroke="#8da59a"
                  strokeWidth={3}
                  dot={false}
                  isAnimationActive
                  animationDuration={260}
                />
              )}

              {annotations.map((annotation) => (
                <ReferenceDot
                  key={annotation.key}
                  x={zoomedPoints.find((point) => point.key === annotation.key)?.shortLabel}
                  y={annotation.value}
                  r={5}
                  fill={annotation.kind === "spike" ? "#bf604a" : "#2f6654"}
                  label={{
                    value: annotation.label,
                    position: "top",
                    fill: annotation.kind === "spike" ? "#bf604a" : "#2f6654",
                    fontSize: 11,
                  }}
                />
              ))}

              <Brush
                dataKey="shortLabel"
                height={28}
                stroke="#24463b"
                travellerWidth={12}
                startIndex={brushRange?.startIndex ?? 0}
                endIndex={brushRange?.endIndex ?? Math.max(points.length - 1, 0)}
                onChange={(nextRange) => {
                  if (
                    typeof nextRange?.startIndex === "number" &&
                    typeof nextRange?.endIndex === "number"
                  ) {
                    setBrushRange({
                      startIndex: nextRange.startIndex,
                      endIndex: nextRange.endIndex,
                    });
                  }
                }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="panel-card glass-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">What Changed</p>
            <h2>Categories shown as real-life units</h2>
          </div>
        </div>

        <div className="change-visual-grid">
          {changeCards.map((card) => (
            <article
              key={card.key}
              className={`change-visual-card ${card.colorTone}`}
            >
              <div className="change-visual-icon">
                <CategoryIcon category={card.key} />
              </div>
              <div>
                <strong>{card.title}</strong>
                <p>
                  {card.deltaUnits >= 0 ? "+" : ""}
                  {card.deltaUnits} {card.unitLabel} vs last month
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel-card glass-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Streak + Recovery</p>
            <h2>Tree growth tracks spend discipline</h2>
          </div>
          <span className="section-tag">{formatPercent(treePerformance * 100, 1)} avg variance</span>
        </div>

        <TreeVisual performance={treePerformance} />
        <p className="section-footnote">
          The magnolia scales with the average over or under performance of actual
          spend versus target spend across the visible date range.
        </p>
      </section>

      <section className="panel-card glass-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Future Self Tradeoff</p>
            <h2>Extra spending linked to a trip goal</h2>
          </div>
          <span className="section-tag">Example goal: Tokyo trip</span>
        </div>

        <div className="tradeoff-layout">
          <div className="tradeoff-node-list">
            {changeCards.map((card) => {
              const spending = Math.max(card.deltaUnits * 14, 0);
              const active = selectedTradeoff === card.key;

              return (
                <button
                  key={card.key}
                  className={`tradeoff-node${active ? " active" : ""}`}
                  type="button"
                  onClick={() => setSelectedTradeoff(card.key)}
                >
                  <div className="tradeoff-node-icon">
                    <CategoryIcon category={card.key} />
                  </div>
                  <div>
                    <strong>{card.title}</strong>
                    <p>{formatCurrency(spending)} over plan</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="tradeoff-visual">
            <GoalRing baseProgress={64} dropPercent={dropPercent} />
            <div className="tradeoff-visual-copy">
              <strong>{selectedTradeoff} overage</strong>
              <p>
                The latest overspend in this category is worth about {formatCurrency(latestTradeoffSpend)}.
                If repeated, it trims roughly {dropPercent}% from the current trip goal pace.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
