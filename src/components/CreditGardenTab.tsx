import { useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { motion, useReducedMotion } from "framer-motion";

import { creditTimeline, type CreditFactorKey } from "../data/mockData";
import { useRangedPlayback } from "../hooks/useRangedPlayback";
import { buildWhatChangedSummary, mapFactorToVisualState, scoreBand } from "../lib/creditGarden";
import { formatSignedPercent } from "../lib/format";

const factorLabels: Record<CreditFactorKey, string> = {
  paymentHistory: "Payment history",
  utilization: "Utilization",
  lengthHistory: "Length of history",
  creditMix: "Credit mix",
  newCredit: "New credit",
};

interface GardenTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload?: {
      label: string;
      score: number;
      events: string[];
    };
  }>;
}

function GardenTooltip({ active, payload }: GardenTooltipProps) {
  if (!active || !payload?.length) {
    return null;
  }

  const row = payload[0]?.payload as { label: string; score: number; events: string[] };

  return (
    <div className="chart-tooltip">
      <strong>{row.label}</strong>
      <div className="chart-tooltip-rows">
        <div className="chart-tooltip-row">
          <span>Credit score</span>
          <span>{row.score}</span>
        </div>
      </div>
      {row.events.length > 0 && (
        <div className="chart-tooltip-meta">
          <span>{row.events[0]}</span>
        </div>
      )}
    </div>
  );
}

function GardenZone({
  factorKey,
  selected,
  reducedMotion,
  previousHealth,
  currentHealth,
  onSelect,
}: {
  factorKey: CreditFactorKey;
  selected: boolean;
  reducedMotion: boolean;
  previousHealth?: number;
  currentHealth: ReturnType<typeof mapFactorToVisualState>;
  onSelect: () => void;
}) {
  const mountainHeight = 62 + currentHealth.growthLevel * 72;
  const previousMountainHeight =
    previousHealth !== undefined ? 62 + previousHealth * 72 : mountainHeight;
  const hue = 8 + currentHealth.healthLevel * 114;
  const mountainFill = `hsl(${hue} 44% ${57 - currentHealth.witherAmount * 11}%)`;
  const mountainStroke = `hsl(${hue} 36% 38%)`;
  const ridgeFill = `rgba(255,255,255,${0.18 + currentHealth.bloomLevel * 0.16})`;
  const treeFill = `hsl(${Math.max(hue - 18, 10)} 34% 28%)`;
  const sway = reducedMotion ? 0 : 2 + currentHealth.motionIntensity * 6;
  const treeCount = Math.max(2, Math.round(2 + currentHealth.healthLevel * 3));
  const healthScore = Math.round(currentHealth.healthLevel * 100);
  const mountainPath = `M 24 148 L 90 ${148 - mountainHeight} L 156 148 Z`;
  const previousPath = `M 24 148 L 90 ${148 - previousMountainHeight} L 156 148 Z`;
  const ridgePath = `M 90 ${148 - mountainHeight} L 118 ${148 - mountainHeight * 0.38} L 156 148 Z`;

  return (
    <button
      className={`garden-zone${selected ? " selected" : ""}`}
      type="button"
      onClick={onSelect}
    >
      <div className="garden-zone-label">
        <strong>{factorLabels[factorKey]}</strong>
      </div>
      <div className="garden-zone-stage mountain-zone-stage">
        <svg viewBox="0 0 180 180" aria-hidden="true">
          <rect x="0" y="0" width="180" height="180" rx="20" fill="rgba(255, 255, 255, 0.18)" />
          <circle cx="136" cy="40" r="18" fill="rgba(231, 184, 108, 0.3)" />
          <path
            d="M 0 148 C 38 138 74 140 104 152 C 128 160 152 158 180 146 L 180 180 L 0 180 Z"
            fill="rgba(141, 165, 154, 0.14)"
          />
          <ellipse cx="90" cy="156" rx="58" ry="12" fill="rgba(36, 70, 59, 0.08)" />
          {previousHealth !== undefined && (
            <g opacity="0.18">
              <path d={previousPath} fill="rgba(124, 139, 132, 0.25)" stroke="rgba(124, 139, 132, 0.45)" strokeWidth="2" />
            </g>
          )}
          <motion.g
            animate={
              reducedMotion
                ? { rotate: 0, y: 0 }
                : { rotate: [-sway, sway * 0.45, -sway], y: [0, -2, 0] }
            }
            transition={{ duration: 5.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            style={{ transformOrigin: "90px 150px" }}
          >
            <path d={mountainPath} fill={mountainFill} stroke={mountainStroke} strokeWidth="2.5" />
            <path d={ridgePath} fill={ridgeFill} />
            {Array.from({ length: treeCount }).map((_, index) => {
              const treeX = 38 + index * 22;
              const treeBaseY = 142 - (index % 2) * 6;

              return (
                <g key={`${factorKey}-tree-${index}`}>
                  <rect x={treeX + 4} y={treeBaseY + 10} width="4" height="10" rx="2" fill="#6a5546" />
                  <path
                    d={`M ${treeX} ${treeBaseY + 12} L ${treeX + 6} ${treeBaseY} L ${treeX + 12} ${treeBaseY + 12} Z`}
                    fill={treeFill}
                  />
                </g>
              );
            })}
          </motion.g>
        </svg>
      </div>
      <div className="mountain-zone-score">
        <span>Health</span>
        <strong>{healthScore}</strong>
      </div>
    </button>
  );
}

export function CreditGardenTab() {
  const [monthIndex, setMonthIndex] = useState(creditTimeline.length - 1);
  const [selectedFactor, setSelectedFactor] = useState<CreditFactorKey>("utilization");
  const [comparePrevious, setComparePrevious] = useState(true);
  const systemReducedMotion = useReducedMotion();
  const [reduceMotion, setReduceMotion] = useState(Boolean(systemReducedMotion));
  const playback = useRangedPlayback({
    min: 0,
    max: creditTimeline.length - 1,
    step: 1,
    value: monthIndex,
    durationMs: 7200,
    onValueChange: (value) => setMonthIndex(value),
  });

  const currentMonth = creditTimeline[monthIndex];
  const previousMonth = creditTimeline[Math.max(monthIndex - 1, 0)];
  const atmosphere = scoreBand(currentMonth.score);
  const selectedFactorSnapshot = currentMonth.factors[selectedFactor];
  const whatChanged = buildWhatChangedSummary(currentMonth, previousMonth);
  const scoreHistoryData = creditTimeline.map((month, index) => ({
    index,
    label: month.label,
    score: month.score,
    events: month.events,
  }));

  return (
    <div className="panel-grid panel-grid-credit">
      <section className="panel-card glass-card credit-hero-panel">
        <div className="section-header">
          <div>
            <p className="eyebrow">Credit terrain</p>
            <h2>Mountains and trees show which factors are weak or strong</h2>
          </div>
          <span className="section-tag">{atmosphere.bandLabel}</span>
        </div>

        <div className="summary-card-row">
          <article className="summary-card highlight">
            <span>Current score</span>
            <strong>{currentMonth.score}</strong>
            <p>{currentMonth.label}</p>
          </article>
          <article className="summary-card">
            <span>Selected factor</span>
            <strong>{factorLabels[selectedFactor]}</strong>
            <p>{selectedFactorSnapshot.valueLabel}</p>
          </article>
          <article className="summary-card">
            <span>Monthly change</span>
            <strong>{formatSignedPercent(selectedFactorSnapshot.change, 0)}</strong>
            <p>{selectedFactorSnapshot.helping ? "Helping" : "Hurting"} the score.</p>
          </article>
          <article className="summary-card">
            <span>Motion</span>
            <strong>{reduceMotion ? "Reduced" : "Animated"}</strong>
            <p>Motion can be softened without losing meaning.</p>
          </article>
        </div>

        <div className="control-card-grid">
          <div className="control-card">
            <div className="slider-header">
              <div>
                <p className="eyebrow">Timeline</p>
                <strong>{currentMonth.label}</strong>
              </div>
              <div className="playback-controls">
                <button className="control-pill" type="button" onClick={playback.play}>
                  Play
                </button>
                <button className="control-pill" type="button" onClick={playback.pause}>
                  Pause
                </button>
                <button className="control-pill" type="button" onClick={playback.replay}>
                  Replay
                </button>
                <button className="control-pill" type="button" onClick={playback.reset}>
                  Reset
                </button>
              </div>
            </div>
            <input
              className="range-slider"
              max={creditTimeline.length - 1}
              min={0}
              step={1}
              type="range"
              value={monthIndex}
              onChange={(event) => {
                playback.stop();
                setMonthIndex(Number(event.target.value));
              }}
            />
          </div>

          <div className="control-card">
            <label className="toggle-control">
              <input
                checked={comparePrevious}
                type="checkbox"
                onChange={(event) => setComparePrevious(event.target.checked)}
              />
              <span>Compare previous month</span>
            </label>
            <label className="toggle-control">
              <input
                checked={reduceMotion}
                type="checkbox"
                onChange={(event) => setReduceMotion(event.target.checked)}
              />
              <span>Reduce motion</span>
            </label>
          </div>
        </div>

        <div
          className="credit-garden-stage"
          style={{
            backgroundImage: atmosphere.background,
            boxShadow: `inset 0 0 120px ${atmosphere.glow}`,
          }}
        >
          <div className="garden-zone-grid">
            {(Object.keys(currentMonth.factors) as CreditFactorKey[]).map((factorKey) => {
              const currentVisual = mapFactorToVisualState(
                factorKey,
                currentMonth.factors[factorKey],
              );
              const previousHealth = comparePrevious
                ? mapFactorToVisualState(factorKey, previousMonth.factors[factorKey]).growthLevel
                : undefined;

              return (
                <GardenZone
                  key={factorKey}
                  currentHealth={currentVisual}
                  factorKey={factorKey}
                  previousHealth={previousHealth}
                  reducedMotion={reduceMotion}
                  selected={selectedFactor === factorKey}
                  onSelect={() => setSelectedFactor(factorKey)}
                />
              );
            })}
          </div>
        </div>

        <div className="credit-score-chart">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={scoreHistoryData}>
              <CartesianGrid stroke="rgba(36, 70, 59, 0.08)" vertical={false} />
              <XAxis dataKey="label" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} domain={["dataMin - 20", "dataMax + 20"]} />
              <Tooltip content={<GardenTooltip />} />
              <ReferenceLine x={currentMonth.label} stroke="#24463b" strokeDasharray="4 4" />
              {scoreHistoryData.map((point) =>
                point.events.length > 0 ? (
                  <ReferenceDot key={point.label} x={point.label} y={point.score} r={4} fill="#bf604a" />
                ) : null,
              )}
              <Line
                type="monotone"
                dataKey="score"
                stroke="#24463b"
                strokeWidth={3}
                dot={{ r: 3 }}
                isAnimationActive
                animationDuration={260}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="panel-card glass-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Factor Detail</p>
            <h2>{factorLabels[selectedFactor]}</h2>
          </div>
        </div>

        <div className="credit-factor-detail">
          <article className="summary-item positive">
            <strong>{selectedFactorSnapshot.valueLabel}</strong>
            <p>{selectedFactorSnapshot.explanation}</p>
          </article>
          <article className={`summary-item ${selectedFactorSnapshot.helping ? "positive" : "warning"}`}>
            <strong>{selectedFactorSnapshot.helping ? "Helping" : "Hurting"}</strong>
            <p>
              Monthly movement: {formatSignedPercent(selectedFactorSnapshot.change, 0)}.
            </p>
          </article>
        </div>

        <div className="summary-list">
          {whatChanged.map((item) => (
            <article
              key={item.factorKey}
              className={`summary-item ${item.helping ? "positive" : "warning"}`}
            >
              <strong>{factorLabels[item.factorKey]}</strong>
              <p>{item.explanation}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
