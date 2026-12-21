/**
 * ORIGINAL ILLUSTRATION — not a screenshot of MedihubX's application.
 * Shows the kind of information the application organises, using obviously
 * generic labels and no real data. Keep the visible "Illustrative" label.
 */
const rows = [
  { ref: "ORD-0001", customer: "Hospital (example)", stage: "Allocated", tone: "ok" },
  { ref: "ORD-0002", customer: "Pharmacy (example)", stage: "Awaiting confirmation", tone: "wait" },
  { ref: "ORD-0003", customer: "Clinic (example)", stage: "Ready for dispatch", tone: "ok" },
  { ref: "ORD-0004", customer: "Pharmacy (example)", stage: "Procurement review", tone: "wait" },
];

export function PlatformMockup() {
  return (
    <figure className="mockup">
      <div className="mockup__frame" aria-hidden="true">
        <div className="mockup__bar">
          <span />
          <span />
          <span />
          <em>Operations overview</em>
        </div>
        <div className="mockup__body">
          <nav className="mockup__nav">
            {["Orders", "Products", "Inventory", "Warehouse", "Procurement", "Suppliers", "Deliveries"].map((n, i) => (
              <span key={n} className={i === 0 ? "is-active" : undefined}>
                {n}
              </span>
            ))}
          </nav>
          <div className="mockup__main">
            <div className="mockup__tiles">
              {["Open orders", "Awaiting stock check", "Ready for dispatch"].map((t) => (
                <div key={t} className="mockup__tile">
                  <span className="mockup__skeleton mockup__skeleton--num" />
                  <span>{t}</span>
                </div>
              ))}
            </div>
            <table className="mockup__table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Stage</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.ref}>
                    <td>{r.ref}</td>
                    <td>{r.customer}</td>
                    <td>
                      <span className={`mockup__pill mockup__pill--${r.tone}`}>{r.stage}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <figcaption>
        <strong>Illustrative interface.</strong> An original illustration of the kind of information the application organises — not a
        screenshot of the live system and not real data.
      </figcaption>
    </figure>
  );
}
