import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";

type IconKey = "nest" | "target" | "system" | "balance" | "sprint" | "future";

interface TraitPoint {
  label: string;
  value: number;
}

interface SavingsArchetype {
  id: SavingsArchetypeId;
  archetypeName: string;
  tagline: string;
  shortSummary: string;
  coreMotivation: string;
  coreTraits: [string, string, string];
  financialStrength: string;
  financialWeakness: string;
  bestNextStep: string;
  avatarDirection: string;
  visualCues: string[];
  toneKeywords: string[];
  icon: IconKey;
  colors: {
    accent: string;
    accentSoft: string;
    accentStrong: string;
    glow: string;
  };
  traitGraph: TraitPoint[];
}

export type SavingsArchetypeId =
  | "nest-builder"
  | "goal-hunter"
  | "system-saver"
  | "lifestyle-balancer"
  | "cash-sprinter"
  | "future-optimizer";

export const savingsArchetypes: SavingsArchetype[] = [
  {
    id: "nest-builder",
    archetypeName: "Nest Builder",
    tagline: "Security first, always.",
    shortSummary:
      "The Nest Builder saves to feel safe and protected. They are motivated by stability, emergency preparedness, and having a financial cushion before taking risks.",
    coreMotivation: "Security and peace of mind",
    coreTraits: ["Emergency-first", "Buffer-oriented", "Calm under pressure"],
    financialStrength: "Strong emergency fund mindset",
    financialWeakness: "May hold too much in cash",
    bestNextStep:
      "Keep the emergency fund strong, then gradually move excess savings into long-term investing.",
    avatarDirection: "Protective, grounded, calm, dependable",
    visualCues: ["nest", "shield", "tree roots", "safe home"],
    toneKeywords: ["stable", "careful", "reliable", "protective"],
    icon: "nest",
    colors: {
      accent: "#4f6e5f",
      accentSoft: "rgba(79, 110, 95, 0.12)",
      accentStrong: "#2f4d3f",
      glow: "rgba(141, 165, 154, 0.34)",
    },
    traitGraph: [
      { label: "Security", value: 96 },
      { label: "Goal Focus", value: 56 },
      { label: "Automation", value: 52 },
      { label: "Consistency", value: 82 },
      { label: "Lifestyle Flex", value: 36 },
      { label: "Growth Lens", value: 46 },
    ],
  },
  {
    id: "goal-hunter",
    archetypeName: "Goal Hunter",
    tagline: "Saving with a target in sight.",
    shortSummary:
      "The Goal Hunter saves aggressively when they have a clear milestone. They are energized by visible progress, deadlines, and achievement-based financial planning.",
    coreMotivation: "Winning and reaching goals",
    coreTraits: ["Milestone-driven", "Deadline-energized", "Progress-motivated"],
    financialStrength: "Highly motivated when a target is defined",
    financialWeakness: "Can be inconsistent between goals",
    bestNextStep: "Turn one-time savings pushes into a repeatable monthly system.",
    avatarDirection: "Driven, energetic, focused, competitive",
    visualCues: ["target", "flag", "mountain peak", "arrow"],
    toneKeywords: ["ambitious", "fast-moving", "competitive", "determined"],
    icon: "target",
    colors: {
      accent: "#b56d37",
      accentSoft: "rgba(181, 109, 55, 0.12)",
      accentStrong: "#8e5327",
      glow: "rgba(231, 184, 108, 0.34)",
    },
    traitGraph: [
      { label: "Security", value: 58 },
      { label: "Goal Focus", value: 96 },
      { label: "Automation", value: 48 },
      { label: "Consistency", value: 50 },
      { label: "Lifestyle Flex", value: 64 },
      { label: "Growth Lens", value: 60 },
    ],
  },
  {
    id: "system-saver",
    archetypeName: "System Saver",
    tagline: "Automation beats willpower.",
    shortSummary:
      "The System Saver builds strong financial habits through structure, automation, and consistency. They are less emotional about money and prefer repeatable systems that quietly work over time.",
    coreMotivation: "Consistency and efficiency",
    coreTraits: ["Automated", "Structured", "Repeatable"],
    financialStrength: "Very consistent",
    financialWeakness: "Can become rigid or overly mechanical",
    bestNextStep:
      "Keep the system, but review it regularly to make sure it still matches current goals.",
    avatarDirection: "Clean, organized, deliberate, efficient",
    visualCues: ["gears", "calendar", "pipeline", "clockwork"],
    toneKeywords: ["structured", "steady", "logical", "dependable"],
    icon: "system",
    colors: {
      accent: "#2c6f68",
      accentSoft: "rgba(44, 111, 104, 0.12)",
      accentStrong: "#1d524c",
      glow: "rgba(115, 180, 170, 0.28)",
    },
    traitGraph: [
      { label: "Security", value: 74 },
      { label: "Goal Focus", value: 70 },
      { label: "Automation", value: 97 },
      { label: "Consistency", value: 94 },
      { label: "Lifestyle Flex", value: 42 },
      { label: "Growth Lens", value: 72 },
    ],
  },
  {
    id: "lifestyle-balancer",
    archetypeName: "Lifestyle Balancer",
    tagline: "Enjoy now, protect later.",
    shortSummary:
      "The Lifestyle Balancer wants to save responsibly without giving up the experiences and comforts that make life enjoyable. They aim for moderation rather than extreme frugality.",
    coreMotivation: "Balance between present enjoyment and future security",
    coreTraits: ["Moderate", "Sustainable", "Experience-aware"],
    financialStrength: "Realistic and sustainable approach",
    financialWeakness: "May justify too many optional expenses",
    bestNextStep:
      "Set a fixed savings floor so lifestyle spending happens within guardrails.",
    avatarDirection: "Warm, social, polished, flexible",
    visualCues: ["scales", "sun and moon", "bridge", "path"],
    toneKeywords: ["balanced", "practical", "enjoyable", "moderate"],
    icon: "balance",
    colors: {
      accent: "#b86f60",
      accentSoft: "rgba(184, 111, 96, 0.12)",
      accentStrong: "#935348",
      glow: "rgba(229, 165, 150, 0.28)",
    },
    traitGraph: [
      { label: "Security", value: 60 },
      { label: "Goal Focus", value: 62 },
      { label: "Automation", value: 50 },
      { label: "Consistency", value: 64 },
      { label: "Lifestyle Flex", value: 92 },
      { label: "Growth Lens", value: 58 },
    ],
  },
  {
    id: "cash-sprinter",
    archetypeName: "Cash Sprinter",
    tagline: "Fast bursts, uneven rhythm.",
    shortSummary:
      "The Cash Sprinter can save intensely for short periods but struggles with consistency. Their pattern is often reactive: strong momentum during motivated phases, followed by drop-off.",
    coreMotivation: "Momentum and short-term intensity",
    coreTraits: ["Reactive", "Reset-prone", "Burst-driven"],
    financialStrength: "Capable of strong short-term discipline",
    financialWeakness: "Inconsistent habits",
    bestNextStep:
      "Replace motivation-only saving with smaller automatic habits that continue between bursts.",
    avatarDirection: "Energetic, restless, fast, high-contrast",
    visualCues: ["lightning", "rocket burst", "sprint track", "pulse line"],
    toneKeywords: ["intense", "reactive", "fast", "unsteady"],
    icon: "sprint",
    colors: {
      accent: "#c15b3f",
      accentSoft: "rgba(193, 91, 63, 0.12)",
      accentStrong: "#9e452f",
      glow: "rgba(240, 150, 116, 0.28)",
    },
    traitGraph: [
      { label: "Security", value: 42 },
      { label: "Goal Focus", value: 76 },
      { label: "Automation", value: 28 },
      { label: "Consistency", value: 34 },
      { label: "Lifestyle Flex", value: 74 },
      { label: "Growth Lens", value: 44 },
    ],
  },
  {
    id: "future-optimizer",
    archetypeName: "Future Optimizer",
    tagline: "Thinking in years, not paychecks.",
    shortSummary:
      "The Future Optimizer treats saving as part of a broader long-term wealth strategy. They think about compounding, investing, and tradeoffs over time, and are motivated by efficient long-run outcomes.",
    coreMotivation: "Long-term growth and optimization",
    coreTraits: ["Strategic", "Compounding-minded", "Future-facing"],
    financialStrength: "Strong long-term mindset",
    financialWeakness: "Can over-optimize and get stuck in analysis",
    bestNextStep:
      "Balance optimization with action by simplifying decisions and automating the core plan.",
    avatarDirection: "Smart, strategic, future-facing, refined",
    visualCues: ["constellation", "compass", "upward arc", "blueprint"],
    toneKeywords: ["strategic", "forward-looking", "analytical", "composed"],
    icon: "future",
    colors: {
      accent: "#47688e",
      accentSoft: "rgba(71, 104, 142, 0.12)",
      accentStrong: "#33506f",
      glow: "rgba(136, 176, 225, 0.28)",
    },
    traitGraph: [
      { label: "Security", value: 66 },
      { label: "Goal Focus", value: 80 },
      { label: "Automation", value: 82 },
      { label: "Consistency", value: 78 },
      { label: "Lifestyle Flex", value: 40 },
      { label: "Growth Lens", value: 97 },
    ],
  },
];

interface SavingsPersonalityModuleProps {
  selectedId: SavingsArchetypeId;
  onSelect: (id: SavingsArchetypeId) => void;
  hierarchy?: "primary" | "secondary";
}

function ArchetypeIcon({ icon }: { icon: IconKey }) {
  switch (icon) {
    case "nest":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M12 26c2-6 8-10 12-10s10 4 12 10" />
          <path d="M10 29c3 5 8 8 14 8s11-3 14-8" />
          <path d="M18 22l-5 6" />
          <path d="M30 22l5 6" />
          <circle cx="24" cy="23" r="3.5" />
        </svg>
      );
    case "target":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="13" />
          <circle cx="24" cy="24" r="7" />
          <circle cx="24" cy="24" r="2.5" />
          <path d="M31 17l7-7" />
          <path d="M31 10h7v7" />
        </svg>
      );
    case "system":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="18" cy="24" r="6" />
          <circle cx="31" cy="18" r="4" />
          <circle cx="31" cy="31" r="4" />
          <path d="M23 21l4-2" />
          <path d="M23 27l4 2" />
          <path d="M18 18v-4" />
          <path d="M18 30v4" />
        </svg>
      );
    case "balance":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M24 10v24" />
          <path d="M14 16h20" />
          <path d="M18 16l-5 9h10l-5-9Z" />
          <path d="M30 16l-5 9h10l-5-9Z" />
          <path d="M16 37h16" />
        </svg>
      );
    case "sprint":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M22 10l-6 14h8l-4 14 12-18h-8l4-10" />
          <path d="M12 34h8" />
          <path d="M28 34h8" />
        </svg>
      );
    case "future":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="13" />
          <path d="M24 17v8l5 3" />
          <path d="M24 11v3" />
          <path d="M24 34v3" />
          <path d="M11 24h3" />
          <path d="M34 24h3" />
        </svg>
      );
  }
}

function DetailMetric({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <article className="savings-detail-metric">
      <span>{label}</span>
      <strong style={{ color: accent }}>{value}</strong>
    </article>
  );
}

export function SavingsPersonalityModule({
  selectedId,
  onSelect,
  hierarchy = "primary",
}: SavingsPersonalityModuleProps) {
  const selected =
    savingsArchetypes.find((archetype) => archetype.id === selectedId) ?? savingsArchetypes[0];
  const topTrait = [...selected.traitGraph].sort((left, right) => right.value - left.value)[0];

  return (
    <div className={`savings-personality-shell savings-personality-shell-${hierarchy}`}>
      <section className="behavior-card behavior-card-hero savings-intro-card">
        <div className="behavior-card-header">
          <div>
            <p className="eyebrow">Savings personality</p>
            <h2>A behavior-based module that can double as a quiz result page</h2>
          </div>
          <span className="section-tag">6 fixed archetypes</span>
        </div>

        <p className="behavior-muted-copy">
          Each type is grounded in observable saving habits and motivations, not fluff. The avatar
          cards are the primary layer here, and the selected result opens a more complete read with
          trait shape, guidance, and next-step coaching.
        </p>
      </section>

      <div className="savings-personality-layout">
        <section className="behavior-card savings-card-panel">
          <div className="behavior-card-header">
            <div>
              <h2>Archetype cards</h2>
            </div>
          </div>

          <div className="savings-card-grid">
            {savingsArchetypes.map((archetype, index) => {
              const isSelected = archetype.id === selected.id;

              return (
                <motion.button
                  key={archetype.id}
                  type="button"
                  className={`savings-archetype-card${isSelected ? " selected" : ""}`}
                  aria-pressed={isSelected}
                  style={
                    {
                      "--savings-accent": archetype.colors.accent,
                      "--savings-accent-soft": archetype.colors.accentSoft,
                      "--savings-accent-strong": archetype.colors.accentStrong,
                      "--savings-glow": archetype.colors.glow,
                    } as CSSProperties
                  }
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.18, delay: index * 0.02 }}
                  onClick={() => onSelect(archetype.id)}
                >
                  <div className="savings-card-top">
                    <div className="savings-avatar-shell">
                      <div className="savings-avatar">
                        <ArchetypeIcon icon={archetype.icon} />
                      </div>
                    </div>
                    <div className="savings-card-heading">
                      <h3>{archetype.archetypeName}</h3>
                      <p className="savings-card-tagline">{archetype.tagline}</p>
                    </div>
                  </div>

                  <div className="savings-trait-chip-row">
                    {archetype.coreTraits.map((trait) => (
                      <span key={trait} className="savings-trait-chip">
                        {trait}
                      </span>
                    ))}
                  </div>

                  <div className="savings-card-details">
                    <div className="savings-card-insight">
                      <span>Strength</span>
                      <p>{archetype.financialStrength}</p>
                    </div>
                    <div className="savings-card-insight">
                      <span>Watch-out</span>
                      <p>{archetype.financialWeakness}</p>
                    </div>
                    <div className="savings-card-insight savings-card-insight-action">
                      <span>Recommended next action</span>
                      <p>{archetype.bestNextStep}</p>
                    </div>
                  </div>

                  {isSelected ? (
                    <div className="savings-card-selected-row">
                      <span className="savings-selected-badge">Selected</span>
                      <p>{archetype.shortSummary}</p>
                    </div>
                  ) : null}
                </motion.button>
              );
            })}
          </div>
        </section>

        <section className="behavior-card savings-detail-panel">
          <div className="savings-detail-hero">
            <div
              className="savings-detail-avatar"
              style={
                {
                  "--savings-accent": selected.colors.accent,
                  "--savings-accent-soft": selected.colors.accentSoft,
                  "--savings-glow": selected.colors.glow,
                } as CSSProperties
              }
            >
              <ArchetypeIcon icon={selected.icon} />
            </div>

            <div className="savings-detail-copy">
              <h2 className="savings-detail-title">{selected.archetypeName}</h2>
              <div className="savings-detail-metrics">
                <DetailMetric
                  label="Core motivation"
                  value={selected.coreMotivation}
                  accent={selected.colors.accentStrong}
                />
                <DetailMetric
                  label="Top signal"
                  value={topTrait.label}
                  accent={selected.colors.accentStrong}
                />
              </div>
              <span
                className="savings-detail-badge savings-detail-badge-floating"
                style={{
                  background: selected.colors.accentSoft,
                  color: selected.colors.accentStrong,
                }}
              >
                {selected.tagline}
              </span>
            </div>
          </div>

          <div className="savings-detail-grid">
            <div className="savings-radar-card">
              <div className="savings-radar-head">
                <strong>Trait graph</strong>
                <span>Selected archetype</span>
              </div>
              <div className="savings-radar-wrap">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart
                    data={selected.traitGraph}
                    cx="50%"
                    cy="50%"
                    outerRadius="60%"
                    margin={{ top: 24, right: 34, bottom: 24, left: 38 }}
                  >
                    <PolarGrid stroke="rgba(36, 70, 59, 0.16)" />
                    <PolarAngleAxis
                      dataKey="label"
                      tick={{ fill: "#52635b", fontSize: 9, fontWeight: 700 }}
                      tickLine={false}
                    />
                    <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
                    <Radar
                      dataKey="value"
                      stroke={selected.colors.accent}
                      fill={selected.colors.accent}
                      fillOpacity={0.28}
                      strokeWidth={2.5}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="savings-detail-points">
              <article className="savings-detail-note">
                <span>Recommended next action</span>
                <p>{selected.bestNextStep}</p>
              </article>
              <article className="savings-detail-note">
                <span>Avatar direction</span>
                <p>{selected.avatarDirection}</p>
              </article>
              <article className="savings-detail-note">
                <span>Visual cues</span>
                <p>{selected.visualCues.join(" • ")}</p>
              </article>
            </div>
          </div>

          <div className="savings-footer-row">
            <div className="savings-tone-row">
              {selected.toneKeywords.map((keyword) => (
                <span
                  key={keyword}
                  className="savings-tone-chip"
                  style={{
                    background: selected.colors.accentSoft,
                    color: selected.colors.accentStrong,
                  }}
                >
                  {keyword}
                </span>
              ))}
            </div>
            <p className="savings-footer-copy">
              Designed to drop into onboarding, a result screen, or a guided recommendation flow
              without changing the underlying archetype definitions.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
