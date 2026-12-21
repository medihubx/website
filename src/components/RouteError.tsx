"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Icon } from "./Icon";

/** Shared error-state UI for route error boundaries. */
export function RouteError({ error, retry, title = "Something went wrong" }: { error: unknown; retry: () => void; title?: string }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="section">
      <div className="container">
        <div className="empty-state" role="alert">
          <Icon name="alert" size={28} />
          <h1 style={{ fontSize: "var(--step-3)" }}>{title}</h1>
          <p>This may be a temporary problem with our content service. Please try again, or contact MedihubX directly.</p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <button type="button" className="btn btn--primary" onClick={() => retry()}>
              Try again
            </button>
            <Link href="/contact" className="btn">
              Contact MedihubX
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
