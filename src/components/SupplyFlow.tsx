import { Icon, type IconName } from "./Icon";

interface FlowStep {
  title: string;
  body: string;
  icon: IconName;
  /** Optional "how the application supports this stage" line. */
  support?: string;
}

/** Horizontal (desktop) / vertical (mobile) supply-chain flow with numbered stages. */
export function SupplyFlow({ steps, note, onDark }: { steps: FlowStep[]; note?: string; onDark?: boolean }) {
  return (
    <div className={`flow${onDark ? " flow--dark" : ""}`}>
      <ol className="flow__steps" style={{ ["--flow-count" as string]: steps.length }}>
        {steps.map((s, i) => (
          <li key={s.title} className="flow__step">
            <span className="flow__icon" aria-hidden="true">
              <Icon name={s.icon} size={24} />
            </span>
            <span className="flow__num" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            {s.support && (
              <p className="flow__support">
                <span className="visually-hidden">Application support: </span>
                {s.support}
              </p>
            )}
          </li>
        ))}
      </ol>
      {note && <p className="flow__note">{note}</p>}
    </div>
  );
}
