export default function Loading() {
  return (
    <section className="section section--tight" aria-busy="true">
      <div className="container">
        <p role="status" className="visually-hidden">
          Loading articles…
        </p>
        <div className="grid grid--3" aria-hidden="true">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="skeleton" style={{ height: "14rem", borderRadius: "12px" }} />
          ))}
        </div>
      </div>
    </section>
  );
}
