const points = [
  {
    title: 'Natural ingredients',
    text: 'Our bioenzymes are fermented from plant matter, so there is nothing harsh to rinse away.',
  },
  {
    title: 'Gentler on soil and water',
    text: 'Biodegradable formulas that break down naturally after use.',
  },
  {
    title: 'Made in small batches',
    text: 'Each batch is prepared with care, so every bottle reaches you fresh.',
  },
];

export function Highlights() {
  return (
    <section className="highlights" aria-label="Why bioenzymes">
      <div className="container highlights__grid">
        {points.map((point) => (
          <div className="highlight" key={point.title}>
            <h3 className="highlight__title">{point.title}</h3>
            <p>{point.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
