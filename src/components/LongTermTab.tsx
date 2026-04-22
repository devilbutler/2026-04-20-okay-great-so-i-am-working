import { useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { retirementPresets, type RetirementInputs } from "../data/mockData";
import { useRangedPlayback } from "../hooks/useRangedPlayback";
import {
  formatCompactCurrency,
  formatCurrency,
  formatSignedPercent,
} from "../lib/format";
import { simulateRetirement } from "../lib/retirement";

type PresetName = keyof typeof retirementPresets;
type AxisMode = "age" | "year";

interface RetirementTooltipRow {
  value?: number;
  color?: string;
  name?: string;
  payload?: {
    displayLabel: string;
    selectedContributions: number;
    selectedGains: number;
  };
  dataKey?: string | number;
}

interface RetirementTooltipProps {
  active?: boolean;
  payload?: RetirementTooltipRow[];
}

function rateKey(rate: number): string {
  return `rate${String(rate).replace(".", "_")}`;
}

function RetirementTooltip({
  active,
  payload,
}: RetirementTooltipProps) {
  if (!active || !payload?.length) {
    return null;
  }

  const row = payload[0]?.payload;

  return (
    <div className="chart-tooltip">
      <strong>{row?.displayLabel}</strong>
      <div className="chart-tooltip-rows">
        {payload.map((item: RetirementTooltipRow) => (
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
        <span>Contributions: {formatCurrency(row?.selectedContributions ?? 0)}</span>
        <span>Growth: {formatCurrency(row?.selectedGains ?? 0)}</span>
      </div>
    </div>
  );
}

export function LongTermTab() {
  const [inputs, setInputs] = useState<RetirementInputs>({
    ...retirementPresets.Base,
    selectedAnnualReturn: 8,
    realDollars: false,
  });
  const [axisMode, setAxisMode] = useState<AxisMode>("age");
  const [hiddenKeys, setHiddenKeys] = useState<string[]>([]);
  const playback = useRangedPlayback({
    min: 0,
    max: 2000,
    step: 25,
    value: inputs.monthlyContribution,
    durationMs: 7000,
    onValueChange: (value) => {
      setInputs((current) => ({
        ...current,
        monthlyContribution: value,
      }));
    },
  });

  const baseRates = [4, 6, 8, 10];
  const selectedRate = Number(inputs.selectedAnnualReturn.toFixed(1));
  const rates = Array.from(new Set([...baseRates, selectedRate])).sort((left, right) => left - right);
  const simulations = Object.fromEntries(
    rates.map((rate) => [rateKey(rate), simulateRetirement(inputs, rate)]),
  ) as Record<string, ReturnType<typeof simulateRetirement>>;
  const selectedSimulation = simulateRetirement(inputs, inputs.selectedAnnualReturn);
  const selectedKey = rateKey(selectedRate);
  const finalPoint = selectedSimulation[selectedSimulation.length - 1];
  const inflationAdjustedFinal =
    finalPoint.displayBalance !== finalPoint.nominalBalance ? finalPoint.displayBalance : null;

  const chartData = selectedSimulation.map((point, index) => {
    const row: Record<string, number | string> = {
      monthIndex: point.monthIndex,
      age: Number(point.age.toFixed(2)),
      year: Number((2026 + point.monthIndex / 12).toFixed(2)),
      displayLabel:
        axisMode === "age"
          ? `Age ${point.age.toFixed(1)}`
          : `Year ${Math.round(2026 + point.monthIndex / 12)}`,
      selectedContributions: point.cumulativeContributions,
      selectedGains: point.cumulativeGains,
    };

    rates.forEach((rate) => {
      row[rateKey(rate)] = simulations[rateKey(rate)][index].displayBalance;
    });

    return row;
  });

  const colorMap: Record<string, string> = {
    [rateKey(4)]: "#7e9c8d",
    [rateKey(6)]: "#24463b",
    [rateKey(8)]: "#c58f5f",
    [rateKey(10)]: "#bf604a",
    [selectedKey]: "#24463b",
  };

  function applyPreset(name: PresetName) {
    const preset = retirementPresets[name];
    setInputs({
      ...preset,
      selectedAnnualReturn:
        name === "Conservative" ? 4 : name === "Base" ? 8 : 10,
      realDollars: false,
    });
    playback.stop();
  }

  return (
    <div className="panel-grid panel-grid-long-term">
      <section className="panel-card glass-card long-form-panel">
        <div className="section-header">
          <div>
            <p className="eyebrow">Long Term Savings Path</p>
            <h2>Interactive retirement calculator</h2>
          </div>
          <span className="section-tag">Month-by-month simulation</span>
        </div>

        <div className="summary-card-row">
          <article className="summary-card highlight">
            <span>Final portfolio</span>
            <strong>{formatCompactCurrency(finalPoint.displayBalance)}</strong>
            <p>Value at retirement under the selected return.</p>
          </article>
          <article className="summary-card">
            <span>Total contributions</span>
            <strong>{formatCompactCurrency(finalPoint.cumulativeContributions)}</strong>
            <p>Every monthly contribution plus annual increases.</p>
          </article>
          <article className="summary-card">
            <span>Total gains</span>
            <strong>{formatCompactCurrency(finalPoint.cumulativeGains)}</strong>
            <p>Growth after compounding and fee drag.</p>
          </article>
          <article className="summary-card">
            <span>Inflation-adjusted</span>
            <strong>
              {inflationAdjustedFinal !== null
                ? formatCompactCurrency(inflationAdjustedFinal)
                : "Nominal view"}
            </strong>
            <p>Shown when real-dollar mode is turned on.</p>
          </article>
        </div>

        <div className="control-card-grid">
          <div className="control-card">
            <p className="eyebrow">Presets</p>
            <div className="button-group">
              {(["Conservative", "Base", "Aggressive"] as PresetName[]).map((preset) => (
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
                <p className="eyebrow">Monthly savings</p>
                <strong>{formatCurrency(inputs.monthlyContribution)}</strong>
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
              max={2000}
              min={0}
              step={25}
              type="range"
              value={inputs.monthlyContribution}
              onChange={(event) => {
                playback.stop();
                setInputs((current) => ({
                  ...current,
                  monthlyContribution: Number(event.target.value),
                }));
              }}
            />
          </div>

          <div className="control-card">
            <div className="slider-header">
              <div>
                <p className="eyebrow">Selected return</p>
                <strong>{formatSignedPercent(inputs.selectedAnnualReturn, 1)}</strong>
              </div>
            </div>
            <input
              className="range-slider"
              max={12}
              min={2}
              step={0.25}
              type="range"
              value={inputs.selectedAnnualReturn}
              onChange={(event) =>
                setInputs((current) => ({
                  ...current,
                  selectedAnnualReturn: Number(event.target.value),
                }))
              }
            />
          </div>
        </div>

        <div className="field-grid">
          <label className="field-control">
            <span>Current age</span>
            <input
              type="number"
              value={inputs.currentAge}
              onChange={(event) =>
                setInputs((current) => ({
                  ...current,
                  currentAge: Number(event.target.value),
                }))
              }
            />
          </label>
          <label className="select-control">
            <span>X-axis</span>
            <select value={axisMode} onChange={(event) => setAxisMode(event.target.value as AxisMode)}>
              <option value="age">Age</option>
              <option value="year">Year</option>
            </select>
          </label>
          <label className="toggle-control">
            <input
              checked={inputs.realDollars}
              type="checkbox"
              onChange={(event) =>
                setInputs((current) => ({
                  ...current,
                  realDollars: event.target.checked,
                }))
              }
            />
            <span>Show real dollars</span>
          </label>
        </div>

        <div className="legend-strip">
          {rates.map((rate) => {
            const key = rateKey(rate);
            const isSelected = key === selectedKey;
            return (
              <button
                key={key}
                className={`legend-button${hiddenKeys.includes(key) ? " muted" : ""}${
                  isSelected ? " selected" : ""
                }`}
                type="button"
                onClick={() =>
                  setHiddenKeys((current) =>
                    current.includes(key)
                      ? current.filter((entry) => entry !== key)
                      : [...current, key],
                  )
                }
              >
                <span className="legend-swatch" style={{ background: colorMap[key] }} />
                {rate}% return
              </button>
            );
          })}
        </div>

        <div className="chart-panel tall">
          <ResponsiveContainer width="100%" height={520}>
            <LineChart data={chartData}>
              <CartesianGrid stroke="rgba(36, 70, 59, 0.08)" vertical={false} />
              <XAxis
                dataKey={axisMode === "age" ? "age" : "year"}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) =>
                  axisMode === "age" ? Number(value).toFixed(0) : Number(value).toFixed(0)
                }
                label={{ value: axisMode === "age" ? "Age" : "Year", position: "insideBottom", offset: -6 }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => formatCompactCurrency(Number(value))}
                label={{ value: "Portfolio value", angle: -90, position: "insideLeft" }}
              />
              <Tooltip content={<RetirementTooltip />} />
              <Legend content={() => <span />} />
              <ReferenceLine
                stroke="#7c9386"
                strokeDasharray="5 5"
                x={axisMode === "age" ? inputs.retirementAge : 2026 + (inputs.retirementAge - inputs.currentAge)}
                label={{ value: "Retirement", position: "top" }}
              />
              {rates.map((rate) => {
                const key = rateKey(rate);

                if (hiddenKeys.includes(key)) {
                  return null;
                }

                return (
                  <Line
                    key={key}
                    type="monotone"
                    dataKey={key}
                    name={`${rate}% return`}
                    dot={false}
                    stroke={colorMap[key]}
                    strokeWidth={key === selectedKey ? 4 : 2.6}
                    strokeOpacity={key === selectedKey ? 1 : 0.72}
                    isAnimationActive
                    animationDuration={280}
                  />
                );
              })}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
