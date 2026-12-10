import "./PlaceholderPage.css";

export function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="page">
      <section className="card placeholder-card">
        <h1 className="card__title">{title}</h1>
        <p>Módulo em desenvolvimento.</p>
      </section>
    </div>
  );
}
