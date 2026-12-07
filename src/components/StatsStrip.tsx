import { STATS_CELLS } from '../data/catalog';

export function StatsStrip() {
  return (
    <section className="stats-section" aria-label="Key laboratory metrics">
      <div className="stats-row archivo">
        {STATS_CELLS.map((cell) => (
          <div key={cell.label} className="stats-cell">
            <p className="stats-value">{cell.value}</p>
            <p className="stats-label">{cell.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
