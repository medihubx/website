"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

/** Floating "Back to top" control, shown after the visitor has scrolled down. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toTop() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    // Move keyboard focus to the start of the page so the next Tab lands on the skip link.
    document.querySelector<HTMLElement>(".skip-link")?.focus({ preventScroll: true });
  }

  return (
    <button type="button" className={`back-to-top${visible ? " is-visible" : ""}`} onClick={toTop} aria-hidden={!visible} tabIndex={visible ? 0 : -1}>
      <Icon name="arrow-up" size={18} />
      <span className="visually-hidden">Back to top</span>
    </button>
  );
}
