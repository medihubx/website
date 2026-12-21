"use client";

import { useState } from "react";

/** Share via LinkedIn, email, or copy link. Uses public share URLs only; no MedihubX social accounts are implied. */
export function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState<"idle" | "copied" | "failed">("idle");
  const encodedUrl = encodeURIComponent(url);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied("copied");
    } catch {
      setCopied("failed");
    }
  }

  return (
    <div className="share-row">
      <span className="small muted">Share this article:</span>
      <a className="btn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noopener noreferrer">
        LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
      </a>
      <a className="btn" href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodedUrl}`}>
        Email
      </a>
      <button type="button" className="btn" onClick={copy}>
        Copy link
      </button>
      <span role="status" className="small muted">
        {copied === "copied" ? "Link copied." : copied === "failed" ? "Could not copy. Copy the address from your browser instead." : ""}
      </span>
    </div>
  );
}
