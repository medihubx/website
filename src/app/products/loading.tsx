export function CatalogSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="skeleton" style={{ height: "9.5rem", borderRadius: "12px" }} />
      <div className="skeleton" style={{ height: "1.25rem", width: "10rem", margin: "1.5rem 0" }} />
      <div className="grid grid--3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="skeleton" style={{ height: "22rem", borderRadius: "12px" }} />
        ))}
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <section className="section section--tight" aria-busy="true">
      <div className="container">
        <p role="status" className="visually-hidden">
          Loading products…
        </p>
        <CatalogSkeleton />
      </div>
    </section>
  );
}
