import { useState } from "react";

import { formatPercent } from "../lib/format";

type NotificationScenarioKey = "coffee" | "uber" | "dining" | "shopping";
type NotificationPreviewMode = "text" | "lock";

interface NotificationScenario {
  key: NotificationScenarioKey;
  label: string;
  heading: string;
  reinforcementHeading: string;
  threadLabel: string;
  previewTime: string;
  merchantHint: string;
  thresholdContext: string;
  patternContext: string;
  timingContext: string;
  whyTriggered: string;
  logicRule: string;
  reinforcementWhy: string;
  lockBody: string;
  messages: [string, string];
  reinforcementMessage: [string, string];
  currentValue: number;
  thresholdValue: number;
}

const notificationScenarios: NotificationScenario[] = [
  {
    key: "coffee",
    label: "Coffee",
    heading: "Coffee spend is close to the weekly limit",
    reinforcementHeading: "Coffee check-in",
    threadLabel: "Morning coffee",
    previewTime: "8:14 AM",
    merchantHint: "Likely next stop: Blue Bottle around 8:20 AM",
    thresholdContext: "Spent $42 / $45 coffee budget",
    patternContext: "7 coffees this week vs. your usual 5",
    timingContext: "Triggered near your usual weekday coffee run",
    whyTriggered:
      "Lumo noticed coffee spend is already near the weekly cap and another likely coffee purchase is approaching based on your recent morning pattern.",
    logicRule:
      "Send when coffee spend passes 90% of the weekly limit and the next likely purchase window is within 2 hours.",
    reinforcementWhy:
      "Lumo expected a coffee purchase during your usual morning window, but no transaction came through, so the app can reinforce the save while the behavior is still fresh.",
    lockBody: "Before your next coffee, you are already at $42 of your $45 coffee budget this week.",
    messages: [
      "Before your next coffee, you are already at $42 of your $45 coffee budget this week.",
      "Skipping this one keeps room for Friday's coffee run with Maya.",
    ],
    reinforcementMessage: [
      "You skipped a likely coffee run this morning.",
      "That kept your week on track and left Friday intact.",
    ],
    currentValue: 42,
    thresholdValue: 45,
  },
  {
    key: "uber",
    label: "Uber",
    heading: "Rideshare pace is running above normal",
    reinforcementHeading: "Rideshare check-in",
    threadLabel: "Tonight's ride",
    previewTime: "6:42 PM",
    merchantHint: "Likely next spend: rideshare before your usual Friday plans",
    thresholdContext: "6 Uber rides this week vs. typical 4",
    patternContext: "Rideshare spend is $86 vs. your usual $58 by Wednesday",
    timingContext: "Triggered 45 minutes before your typical evening ride",
    whyTriggered:
      "Lumo compares this week's ride count against your recent baseline and nudges you before the next likely late-day ride decision.",
    logicRule:
      "Send when weekly rides are above the four-week average and another likely ride window is approaching.",
    reinforcementWhy:
      "The app predicted a likely ride window before your usual evening plans. When no ride hit, Lumo can reinforce the decision and connect it to saved flexibility.",
    lockBody: "Before you head out tonight, you are already at 6 rides this week, above your usual pace.",
    messages: [
      "Before you head out tonight, you are already at 6 rides this week, above your usual pace of 4.",
      "Sharing one ride or taking transit one way keeps the weekend more flexible.",
    ],
    reinforcementMessage: [
      "No extra ride tonight. Nice save.",
      "You stayed under pace and kept the weekend looser.",
    ],
    currentValue: 6,
    thresholdValue: 4,
  },
  {
    key: "dining",
    label: "Dining",
    heading: "Dining is about to push past your monthly range",
    reinforcementHeading: "Dining check-in",
    threadLabel: "Dinner check-in",
    previewTime: "5:28 PM",
    merchantHint: "Likely next spend: Thursday dinner reservation window",
    thresholdContext: "Dining: $184 / $215 monthly target",
    patternContext: "85% of your dining target is used with 9 days left",
    timingContext: "Triggered before your usual dinner-out time",
    whyTriggered:
      "This nudge appears when dining spend is close to the monthly target and another dinner-out decision is likely in the next few hours.",
    logicRule:
      "Send when dining reaches at least 85% of the monthly target and the next likely evening dining window is nearby.",
    reinforcementWhy:
      "Lumo expected another dining purchase in the usual dinner-out window. When it did not happen, the app can highlight that the user protected the monthly range.",
    lockBody: "Quick check-in: one more dinner out would push dining above your usual monthly range.",
    messages: [
      "Quick check-in: one more dinner out would put dining above your usual monthly range.",
      "You have already used $184 of your $215 dining target with 9 days left this month.",
    ],
    reinforcementMessage: [
      "You passed on a likely dinner-out spend.",
      "That kept the month steady and protected room for later plans.",
    ],
    currentValue: 184,
    thresholdValue: 215,
  },
  {
    key: "shopping",
    label: "Shopping",
    heading: "Shopping is picking up faster than usual",
    reinforcementHeading: "Shopping check-in",
    threadLabel: "Flex spending",
    previewTime: "9:06 PM",
    merchantHint: "Likely next spend: late-night shopping window",
    thresholdContext: "Shopping: $118 / $130 flex budget",
    patternContext: "3 shopping purchases in the last 5 days",
    timingContext: "Triggered after two recent evening browsing sessions",
    whyTriggered:
      "Lumo sees a quick burst of discretionary shopping and makes the budget visible before another impulse purchase becomes easy to justify.",
    logicRule:
      "Send when shopping crosses 90% of the flex budget or purchase frequency spikes inside a short window.",
    reinforcementWhy:
      "The app predicted a likely late-night shopping moment based on recent behavior. When no purchase followed, Lumo can reinforce the pause before it fades into the background.",
    lockBody: "Shopping is picking up this week. You are at $118 of your $130 flex budget.",
    messages: [
      "Shopping is picking up this week. You are at $118 of your $130 flex budget.",
      "Waiting 24 hours keeps next month's flex room intact if you still want it tomorrow.",
    ],
    reinforcementMessage: [
      "You let a late-night shopping urge pass.",
      "That pause protected your flex budget and broke the pattern.",
    ],
    currentValue: 118,
    thresholdValue: 130,
  },
];

function NotificationScenarioIcon({ scenario }: { scenario: NotificationScenarioKey }) {
  if (scenario === "coffee") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 8h10a2 2 0 0 1 2 2v2a4 4 0 0 1-4 4H9a3 3 0 0 1-3-3V8Z" />
        <path d="M16 10h1a2 2 0 0 1 0 4h-1" />
        <path d="M8 19h8" />
      </svg>
    );
  }

  if (scenario === "uber") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 15h12l-1-6a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2l-1 6Z" />
        <path d="M7 15v2M17 15v2M8 18h8" />
      </svg>
    );
  }

  if (scenario === "dining") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 3v8M10 3v8M8 3v18M16 3v18M16 3c2 2 2 6 0 8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 7h10l-1 11H8L7 7Z" />
      <path d="M9 7a3 3 0 0 1 6 0" />
    </svg>
  );
}

// Demo rule: every scenario compares recent category behavior against a simple fixed threshold.
function getThresholdLoad(scenario: NotificationScenario): number {
  return (scenario.currentValue / scenario.thresholdValue) * 100;
}

function getStatusLabel(thresholdLoad: number): string {
  if (thresholdLoad >= 100) {
    return "Above pace";
  }

  if (thresholdLoad >= 85) {
    return "Close to limit";
  }

  return "On pace";
}

function getCompanionScenarios(activeKey: NotificationScenarioKey): NotificationScenario[] {
  return notificationScenarios.filter((scenario) => scenario.key !== activeKey).slice(0, 2);
}

export function NotificationsTab() {
  const [selectedScenarioKey, setSelectedScenarioKey] = useState<NotificationScenarioKey>("coffee");
  const [previewMode, setPreviewMode] = useState<NotificationPreviewMode>("text");

  const selectedScenario =
    notificationScenarios.find((scenario) => scenario.key === selectedScenarioKey) ??
    notificationScenarios[0];
  const thresholdLoad = getThresholdLoad(selectedScenario);
  const statusLabel = getStatusLabel(thresholdLoad);
  const companionScenarios = getCompanionScenarios(selectedScenario.key);

  return (
    <div className="panel-grid panel-grid-notifications">
      <section className="panel-card glass-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Behavioral Notifications</p>
            <h2>Phone-first nudges for in-the-moment decisions</h2>
          </div>
          <span className="section-tag">Personalized demo</span>
        </div>

        <div className={`notifications-demo-layout notifications-theme-${selectedScenario.key}`}>
          <div className="notifications-phone-column">
            <div className="notification-phone notifications-demo-phone">
              <div className="notifications-device-frame">
                <div className="notifications-phone-notch" />

                {previewMode === "text" ? (
                  <div className="notifications-thread-view">
                    <div className="notifications-thread-topbar">
                      <span>Messages</span>
                      <span>{selectedScenario.previewTime}</span>
                    </div>

                    <div className="notifications-thread-header">
                      <img src="/favicon.svg" alt="Lumo" />
                      <div>
                        <strong>Lumo</strong>
                        <span>{selectedScenario.threadLabel}</span>
                      </div>
                    </div>

                    <div className="notifications-context-pill">
                      <NotificationScenarioIcon scenario={selectedScenario.key} />
                      <span>{selectedScenario.merchantHint}</span>
                    </div>

                    <div className="notifications-thread-body">
                      {selectedScenario.messages.map((message) => (
                        <article key={message} className="notifications-message-bubble">
                          <span>Lumo</span>
                          <p>{message}</p>
                        </article>
                      ))}
                    </div>

                    <div className="notifications-thread-footer">
                      <span>{selectedScenario.thresholdContext}</span>
                      <strong>{statusLabel}</strong>
                    </div>
                  </div>
                ) : (
                  <div className="notifications-lock-view">
                    <div className="notifications-lock-clock">
                      <span>Wednesday</span>
                      <strong>9:41</strong>
                      <p>Three timely nudges for likely spend moments</p>
                    </div>

                    <div className="notifications-lock-stack">
                      <article className="notifications-lock-card notifications-lock-card-active">
                        <div className="notifications-lock-card-top">
                          <div className="notifications-lock-app">
                            <img src="/favicon.svg" alt="Lumo" />
                            <span>Lumo</span>
                          </div>
                          <span>{selectedScenario.previewTime}</span>
                        </div>
                        <strong>{selectedScenario.heading}</strong>
                        <p>{selectedScenario.lockBody}</p>
                        <span>{selectedScenario.thresholdContext}</span>
                      </article>

                      {companionScenarios.map((scenario) => (
                        <article key={scenario.key} className="notifications-lock-card">
                          <div className="notifications-lock-card-top">
                            <div className="notifications-lock-app">
                              <img src="/favicon.svg" alt="Lumo" />
                              <span>Lumo</span>
                            </div>
                            <span>{scenario.previewTime}</span>
                          </div>
                          <strong>{scenario.label}</strong>
                          <p>{scenario.lockBody}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <p className="section-footnote notifications-phone-footnote">
              Demo mode uses fixed mock rules so the trigger is easy to explain during a presentation.
            </p>
          </div>

          <div className="notifications-side-column">
            <div className="control-card">
              <p className="eyebrow">Scenario</p>
              <div className="button-group">
                {notificationScenarios.map((scenario) => (
                  <button
                    key={scenario.key}
                    className={`control-pill notifications-scenario-pill${
                      scenario.key === selectedScenario.key ? " active" : ""
                    }`}
                    type="button"
                    onClick={() => setSelectedScenarioKey(scenario.key)}
                  >
                    <NotificationScenarioIcon scenario={scenario.key} />
                    {scenario.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="control-card">
              <p className="eyebrow">Preview mode</p>
              <div className="button-group">
                <button
                  className={`control-pill${previewMode === "text" ? " active" : ""}`}
                  type="button"
                  onClick={() => setPreviewMode("text")}
                >
                  Text Message View
                </button>
                <button
                  className={`control-pill${previewMode === "lock" ? " active" : ""}`}
                  type="button"
                  onClick={() => setPreviewMode("lock")}
                >
                  Lock Screen View
                </button>
              </div>
            </div>

            <div className="notifications-metric-grid">
              <article className="summary-item warning">
                <strong>{selectedScenario.thresholdContext}</strong>
                <p>Threshold load: {formatPercent(thresholdLoad)}</p>
              </article>
              <article className="summary-item">
                <strong>{selectedScenario.patternContext}</strong>
                <p>Why it matters: this keeps the trend visible before the next purchase.</p>
              </article>
              <article className="summary-item">
                <strong>{selectedScenario.timingContext}</strong>
                <p>Delivery is timed for the moment the next decision is most likely.</p>
              </article>
            </div>

            <article className="control-card notifications-logic-card">
              <p className="eyebrow">Why this triggered</p>
              <strong>{selectedScenario.heading}</strong>
              <p>{selectedScenario.whyTriggered}</p>
              <span>{selectedScenario.logicRule}</span>
            </article>

            <article className="summary-item positive">
              <strong>{selectedScenario.reinforcementHeading}</strong>
              <p>{selectedScenario.reinforcementMessage[0]}</p>
              <p>{selectedScenario.reinforcementMessage[1]}</p>
              <span>{selectedScenario.reinforcementWhy}</span>
            </article>
          </div>
        </div>
      </section>

      <section className="panel-card glass-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Simple Demo Logic</p>
            <h2>How Lumo decides when to send a nudge</h2>
          </div>
          <span className="section-tag">Deterministic rules</span>
        </div>

        <div className="summary-card-row notifications-summary-row">
          <article className="summary-card">
            <span>Step 1</span>
            <strong>Check the category against a fixed threshold</strong>
            <p>
              Each scenario compares recent category behavior with a simple cap such as a weekly
              coffee budget or a typical rideshare pace.
            </p>
          </article>
          <article className="summary-card highlight">
            <span>Step 2</span>
            <strong>Wait for the next likely spend moment</strong>
            <p>
              The demo assumes a likely purchase window based on recent timing, like morning coffee
              or an evening ride.
            </p>
          </article>
          <article className="summary-card">
            <span>Step 3</span>
            <strong>Keep the copy short and supportive</strong>
            <p>
              Every message surfaces the tradeoff in plain language, then suggests one small action
              that preserves flexibility.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
