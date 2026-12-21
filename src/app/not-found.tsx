import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <div className="empty-state">
          <p className="eyebrow">404</p>
          <h1 style={{ fontSize: "var(--step-4)" }}>Page not found</h1>
          <p>The page you were looking for doesn&apos;t exist or may have moved.</p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <Link href="/" className="btn btn--primary">
              Go to the home page
            </Link>
            <Link href="/products" className="btn">
              Explore products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
