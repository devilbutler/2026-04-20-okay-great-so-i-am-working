import { useMemo, useState } from "react";

import {
  SavingsPersonalityModule,
  savingsArchetypes,
  type SavingsArchetypeId,
} from "./SavingsPersonalityModule";

interface QuizDimension {
  label: string;
  detail: string;
}

interface AssignmentRule {
  title: string;
  detail: string;
}

const quizDimensions: QuizDimension[] = [
  {
    label: "Monthly savings rate",
    detail: "How much of take-home pay reliably gets saved or invested.",
  },
  {
    label: "Emergency fund strength",
    detail: "Whether cash buffers come first and how much safety margin feels necessary.",
  },
  {
    label: "Spending discipline",
    detail: "How often present-moment spending wins against the plan.",
  },
  {
    label: "Debt payoff priority",
    detail: "Whether extra cash tends to go toward balances before other goals.",
  },
  {
    label: "Investing confidence",
    detail: "Comfort level with compounding, markets, and long-term allocation choices.",
  },
  {
    label: "Time horizon and consistency",
    detail: "Whether saving behavior is repeatable month to month or driven by bursts.",
  },
];

const assignmentRules: AssignmentRule[] = [
  {
    title: "Score the observable habits",
    detail:
      "Each answer adds points to the archetypes that best match the user's real financial behavior, not their self-image.",
  },
  {
    title: "Weight motivation and pattern together",
    detail:
      "The assignment should combine what the user does and why they do it, like safety-first saving versus milestone-driven saving.",
  },
  {
    title: "Pick the highest fit, keep a close runner-up",
    detail:
      "Show one primary type and keep the second-highest type available for future personalization or mixed-trait messaging.",
  },
];

export function SavingsArchetypesTab() {
  const [selectedId, setSelectedId] = useState<SavingsArchetypeId>("nest-builder");

  const selectedArchetype =
    savingsArchetypes.find((archetype) => archetype.id === selectedId) ?? savingsArchetypes[0];

  const dashboardPlacements = useMemo(
    () => [
      `Use ${selectedArchetype.archetypeName} as the main dashboard identity card with the tagline and next action.`,
      `Adapt notification copy using ${selectedArchetype.coreMotivation.toLowerCase()} as the trigger tone.`,
      "Use the trait graph and strengths to guide onboarding defaults, reminders, and coaching modules.",
    ],
    [selectedArchetype],
  );

  return (
    <div className="behavior-stack behavior-stack-lg">
      <section className="behavior-card behavior-card-hero">
        <div className="behavior-card-header">
          <div>
            <p className="eyebrow">Savings Archetypes</p>
            <h2>Six behavior-based saver identities designed for a consumer-facing finance app</h2>
          </div>
          <span className="section-tag">Fixed product taxonomy</span>
        </div>

        <p className="behavior-muted-copy">
          These archetypes are grounded in observable habits like consistency, emergency-fund
          strength, goal focus, and investing confidence. They are meant to feel memorable like a
          personality system, but useful enough to power onboarding, dashboard coaching, and nudges.
        </p>
      </section>

      <SavingsPersonalityModule
        selectedId={selectedId}
        onSelect={setSelectedId}
        hierarchy="primary"
      />

      <section className="behavior-card">
        <div className="behavior-card-header">
          <div>
            <p className="eyebrow">Quiz logic</p>
            <h2>How Lumo can assign a user to one of the six fixed types</h2>
          </div>
          <span className="section-tag">Observable inputs only</span>
        </div>

        <div className="control-card-grid">
          <article className="control-card">
            <p className="eyebrow">Inputs to score</p>
            <div className="summary-list">
              {quizDimensions.map((dimension) => (
                <div key={dimension.label} className="summary-item">
                  <strong>{dimension.label}</strong>
                  <p>{dimension.detail}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="control-card">
            <p className="eyebrow">Assignment framework</p>
            <div className="summary-list">
              {assignmentRules.map((rule) => (
                <div key={rule.title} className="summary-item">
                  <strong>{rule.title}</strong>
                  <p>{rule.detail}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="behavior-card">
        <div className="behavior-card-header">
          <div>
            <p className="eyebrow">Dashboard fit</p>
            <h2>How the selected archetype should show up in product surfaces</h2>
          </div>
          <span className="section-tag">Consumer-ready copy</span>
        </div>

        <div className="summary-card-row">
          <article className="summary-card highlight">
            <span>Primary type</span>
            <strong>{selectedArchetype.archetypeName}</strong>
            <p>{selectedArchetype.shortSummary}</p>
          </article>
          <article className="summary-card">
            <span>Best next step</span>
            <strong>{selectedArchetype.bestNextStep}</strong>
            <p>Use this as the coaching line on the dashboard and result page.</p>
          </article>
          <article className="summary-card">
            <span>Suggested placements</span>
            <strong>Onboarding, dashboard, notifications</strong>
            <p>{dashboardPlacements[0]}</p>
          </article>
        </div>

        <div className="summary-list">
          {dashboardPlacements.map((placement) => (
            <div key={placement} className="summary-item">
              <strong>{selectedArchetype.archetypeName} dashboard usage</strong>
              <p>{placement}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
