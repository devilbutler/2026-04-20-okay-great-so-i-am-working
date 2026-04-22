import { useState } from "react";

import { creditTimeline } from "./data/mockData";
import { formatCompactCurrency } from "./lib/format";
import { buildSpendChartData, getSpendSummary } from "./lib/shortTerm";
import { AssistantGolem } from "./components/AssistantGolem";
import { BudgetSimulatorTab } from "./components/BudgetSimulatorTab";
import { LongTermTab } from "./components/LongTermTab";
import { LumoIntelligenceTab } from "./components/LumoIntelligenceTab";
import { MonthlyRecapTab } from "./components/MonthlyRecapTab";
import { NotificationsTab } from "./components/NotificationsTab";
import { OverviewTab } from "./components/OverviewTab";
import { ShortTermTab } from "./components/ShortTermTab";
import { SavingsArchetypesTab } from "./components/SavingsArchetypesTab";

type AppTabKey =
  | "overview"
  | "monthlyRecap"
  | "notifications"
  | "intelligence"
  | "shortTerm"
  | "longTerm"
  | "budgetSimulator"
  | "savingsArchetypes";

const tabs: Array<{ key: AppTabKey; label: string }> = [
  { key: "overview", label: "Overview" },
  { key: "notifications", label: "Notifications" },
  { key: "intelligence", label: "Lumo Intelligence" },
  { key: "monthlyRecap", label: "Monthly Recap" },
  { key: "budgetSimulator", label: "Budget Simulator" },
  { key: "savingsArchetypes", label: "Savings Archetypes" },
  { key: "shortTerm", label: "Short Term" },
  { key: "longTerm", label: "Long Term" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTabKey>("shortTerm");
  const spendSummary = getSpendSummary(buildSpendChartData("total", 12));
  const latestCredit = creditTimeline[creditTimeline.length - 1];

  return (
    <div className="page-shell">
      <div className="page-texture page-texture-left" />
      <div className="page-texture page-texture-right" />

      <main className="app-frame">
        <header className="hero-card glass-card">
          <div className="hero-brand">Lumo</div>

          <div className="hero-copy">
            <img className="hero-profile-mark" src="/favicon.svg" alt="Lumo profile mark" />
            <h1>LUMO</h1>
            <p className="hero-text">
              Lumo organizes money into daily living, long-term plans, and in-the-moment
              decisions, then explains each choice in plain language.
            </p>
            <div className="hero-chip-row">
              <span className="hero-chip">Plaid sync</span>
              <span className="hero-chip">Budget simulator</span>
              <span className="hero-chip">Savings archetypes</span>
            </div>
          </div>

          <div className="hero-stats">
            <div className="hero-score-card">
              <p className="eyebrow eyebrow-dark">Today</p>
              <div className="hero-score">{spendSummary.score}</div>
              <p className="hero-score-label">Lumo score</p>
              <div className="hero-metric-grid">
                <div className="hero-metric">
                  <span>Monthly actual</span>
                  <strong>{formatCompactCurrency(spendSummary.latestActual)}</strong>
                </div>
                <div className="hero-metric">
                  <span>Monthly plan</span>
                  <strong>{formatCompactCurrency(spendSummary.latestPlanned)}</strong>
                </div>
                <div className="hero-metric">
                  <span>Credit score</span>
                  <strong>{latestCredit.score}</strong>
                </div>
              </div>
            </div>

            <div className="hero-answer-card">
              <p className="eyebrow">AI answer</p>
              <p className="hero-answer-question">
                "Can I still afford the trip if I overspend this month?"
              </p>
              <p className="hero-answer-copy">
                Yes, but only if dining and shopping come back toward target next month.
              </p>
            </div>
          </div>
        </header>

        <nav className="tab-bar glass-card" aria-label="Demo tabs">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`tab-pill${activeTab === tab.key ? " active" : ""}`}
              type="button"
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <section className="tab-stage">
          {activeTab === "overview" && <OverviewTab />}
          {activeTab === "monthlyRecap" && <MonthlyRecapTab />}
          {activeTab === "notifications" && <NotificationsTab />}
          {activeTab === "intelligence" && <LumoIntelligenceTab />}
          {activeTab === "shortTerm" && <ShortTermTab />}
          {activeTab === "longTerm" && <LongTermTab />}
          {activeTab === "budgetSimulator" && <BudgetSimulatorTab />}
          {activeTab === "savingsArchetypes" && <SavingsArchetypesTab />}
        </section>
      </main>

      <AssistantGolem />
    </div>
  );
}
