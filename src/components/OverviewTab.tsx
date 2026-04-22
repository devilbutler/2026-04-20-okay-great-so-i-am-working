import { notifications } from "./shared";

const downloads = [
  {
    title: "Project archive",
    detail: "Full React demo as a zip file.",
    href: "/downloads/lumo-react-demo-2026-04-20.zip",
    fileName: "lumo-react-demo-2026-04-20.zip",
  },
  {
    title: "README",
    detail: "Project context, structure, and run notes.",
    href: "/downloads/README.md",
    fileName: "README.md",
  },
  {
    title: "Start script",
    detail: "PowerShell launcher for this demo.",
    href: "/downloads/start-demo.ps1",
    fileName: "start-demo.ps1",
  },
];

export function OverviewTab() {
  return (
    <div className="panel-grid panel-grid-overview">
      <section className="panel-card glass-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Product Flow</p>
            <h2>How the assistant starts</h2>
          </div>
          <span className="section-tag">4 fast steps</span>
        </div>

        <div className="overview-step-grid">
          <article className="overview-step">
            <span className="overview-step-number">01</span>
            <h3>Link accounts</h3>
            <p>Connect debit, credit, and loans through Plaid.</p>
          </article>
          <article className="overview-step">
            <span className="overview-step-number">02</span>
            <h3>Add income</h3>
            <p>Tell Lumo what you bring in each month.</p>
          </article>
          <article className="overview-step">
            <span className="overview-step-number">03</span>
            <h3>Set goals</h3>
            <p>Trips, big purchases, debt, and retirement targets.</p>
          </article>
          <article className="overview-step">
            <span className="overview-step-number">04</span>
            <h3>Build memory</h3>
            <p>Follow-up questions teach the AI how you actually spend.</p>
          </article>
        </div>
      </section>

      <section className="panel-card glass-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Three Buckets</p>
            <h2>The product story in one glance</h2>
          </div>
        </div>

        <div className="overview-bucket-stack">
          <div className="bucket-card bucket-card-living">
            <strong>Daily living</strong>
            <span>Meals, rides, shopping, social spend</span>
          </div>
          <div className="bucket-card bucket-card-long">
            <strong>Long term</strong>
            <span>Trips, retirement, big-ticket plans</span>
          </div>
          <div className="bucket-card bucket-card-debt">
            <strong>Debt</strong>
            <span>Loans, payoff speed, credit health</span>
          </div>
        </div>
      </section>

      <section className="panel-card glass-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Notification Demo</p>
            <h2>What reminders look like</h2>
          </div>
          <span className="section-tag">Phone preview</span>
        </div>

        <div className="notification-phone">
          <div className="notification-phone-top">
            <span>Notifications</span>
            <span>9:41 AM</span>
          </div>
          <div className="notification-stack">
            {notifications.map((item) => (
              <article key={item.title} className="notification-card">
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
                <span>{item.meta}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="panel-card glass-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Downloads</p>
            <h2>Grab the files locally</h2>
          </div>
          <span className="section-tag">One-click export</span>
        </div>

        <div className="download-grid">
          {downloads.map((item) => (
            <article key={item.fileName} className="download-card">
              <div>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </div>
              <a
                className="download-link"
                href={item.href}
                download={item.fileName}
              >
                Download
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
