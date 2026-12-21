import Image from "next/image";
import { ecosystem, type FlowPoint } from "@/content/solutions";
import { Icon } from "./Icon";

/**
 * Original diagram of the supply-chain participants MedihubX connects:
 * supply side → MedihubX coordination & warehouses → healthcare buyers.
 * Built in HTML/CSS so it stays readable, responsive and accessible.
 */
export function Ecosystem() {
  const node = (n: FlowPoint) => (
    <li key={n.title} className="eco__node">
      <span className="eco__icon" aria-hidden="true">
        <Icon name={n.icon} size={20} />
      </span>
      <span>
        <strong>{n.title}</strong>
        <span className="eco__desc">{n.body}</span>
      </span>
    </li>
  );
  return (
    <div className="eco" role="group" aria-label="How MedihubX connects the healthcare supply chain">
      <div className="eco__col">
        <p className="eco__label">Supply partners</p>
        <ul>{ecosystem.supply.map(node)}</ul>
      </div>
      <div className="eco__arrow" aria-hidden="true" />
      <div className="eco__col eco__col--hub">
        <div className="eco__hub">
          <Image src="/brand/logo-mark.svg" alt="" width={48} height={48} />
          <strong>MedihubX</strong>
          <span>Sourcing · Orders · Coordination</span>
        </div>
        <ul>{ecosystem.hub.map(node)}</ul>
      </div>
      <div className="eco__arrow" aria-hidden="true" />
      <div className="eco__col">
        <p className="eco__label">Healthcare buyers</p>
        <ul>{ecosystem.demand.map(node)}</ul>
      </div>
    </div>
  );
}
