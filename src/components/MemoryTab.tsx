export function MemoryTab() {
  return (
    <div className="panel-grid panel-grid-memory">
      <section className="panel-card glass-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Memory Profile</p>
            <h2>What the assistant remembers</h2>
          </div>
          <span className="section-tag">Short presentation version</span>
        </div>

        <div className="memory-grid">
          <article className="summary-item positive">
            <strong>Travel is the strongest motivation</strong>
            <p>Trip goals improve saving consistency more than generic budgeting language.</p>
          </article>
          <article className="summary-item warning">
            <strong>Stress spending happens late at night</strong>
            <p>Dining and delivery tend to spike when school or work gets heavy.</p>
          </article>
          <article className="summary-item positive">
            <strong>Meals beat category budgets</strong>
            <p>Thinking in meals makes short-term limits feel concrete and usable.</p>
          </article>
        </div>
      </section>
    </div>
  );
}
