"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { initials, type Director } from "@/content/leadership";
import { EditorialNote } from "./EditorialNote";
import { Icon } from "./Icon";

/**
 * Interactive leadership section: portrait cards act as tabs (WAI-ARIA tabs
 * pattern — arrow keys, Home/End) and the selected director's message is shown
 * in a feature panel. No auto-rotation; transitions respect reduced motion.
 */
export function LeadershipShowcase({ directors, companyName }: { directors: Director[]; companyName: string }) {
  const uid = useId();
  const [active, setActive] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const count = directors.length;
  const current = directors[active];

  function select(index: number, focus = false) {
    const next = (index + count) % count;
    setActive(next);
    if (focus) tabsRef.current[next]?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: Record<string, number> = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: count - 1 };
    const target = keys[e.key];
    if (target !== undefined) {
      e.preventDefault();
      select(target, true);
    }
  }

  if (!current) return null;
  const tabId = (i: number) => `${uid}-tab-${i}`;
  const panelId = `${uid}-panel`;
  const firstName = current.name.split(" ")[0];

  return (
    <div className="leaders">
      <div className="leaders__tabs" role="tablist" aria-label="Directors">
        {directors.map((d, i) => (
          <button
            key={d.id}
            ref={(el) => {
              tabsRef.current[i] = el;
            }}
            id={tabId(i)}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={panelId}
            tabIndex={i === active ? 0 : -1}
            className="leader-card"
            onClick={() => select(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <span className="leader-card__photo">
              {d.photo ? (
                <Image src={d.photo.src} alt="" fill sizes="(min-width: 1100px) 280px, (min-width: 640px) 45vw, 70vw" />
              ) : (
                <span className="leader-card__initials" aria-hidden="true">
                  {initials(d.name)}
                </span>
              )}
            </span>
            <span className="leader-card__meta">
              <span className="leader-card__name">{d.name}</span>
              <span className="leader-card__role">{d.role}</span>
            </span>
            <span className="leader-card__cta" aria-hidden="true">
              {i === active ? "Viewing message" : "Read message"} <Icon name="arrow" size={14} />
            </span>
          </button>
        ))}
      </div>

      <div id={panelId} role="tabpanel" aria-labelledby={tabId(active)} className="leader-panel" tabIndex={0}>
        <div key={current.id} className="leader-panel__inner">
          <div className="leader-panel__photo">
            {current.photo ? (
              <Image src={current.photo.src} alt={current.photo.alt || current.name} fill sizes="(min-width: 960px) 340px, 80vw" />
            ) : (
              <span className="leader-card__initials" aria-hidden="true">
                {initials(current.name)}
              </span>
            )}
          </div>
          <figure className="leader-panel__message">
            <svg className="leader-panel__quote" viewBox="0 0 48 36" aria-hidden="true" focusable="false">
              <path d="M0 36V22C0 9.5 6.6 2.2 19.7 0l1.9 5.2C14.3 7.3 10.6 11.4 10.2 17.6H19V36zm27 0V22C27 9.5 33.6 2.2 46.7 0l1.3 5.2c-7.3 2.1-11 6.2-11.4 12.4H46V36z" />
            </svg>
            <p className="leader-panel__eyebrow">Message from the director</p>
            <h3 className="leader-panel__title">{current.messageTitle}</h3>
            <blockquote>
              {current.message.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </blockquote>
            <figcaption className="leader-panel__sign">
              <strong>{current.name}</strong>
              <span>
                {current.designation}, {companyName}
              </span>
            </figcaption>
            {!current.messageApproved && <EditorialNote>Draft message — awaiting approval by {firstName}</EditorialNote>}
          </figure>
        </div>
        <div className="leader-panel__nav">
          <span className="leader-panel__count" aria-hidden="true">
            {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
          <button type="button" className="leader-panel__btn" onClick={() => select(active - 1)} aria-label="Previous director">
            <Icon name="arrow" size={18} className="flip" />
          </button>
          <button type="button" className="leader-panel__btn" onClick={() => select(active + 1)} aria-label="Next director">
            <Icon name="arrow" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
