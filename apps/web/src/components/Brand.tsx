export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand ${compact ? 'brand--compact' : ''}`} aria-label="Wayo">
      <span className="brand__mark">W</span>
      <span className="brand__name">Wayo</span>
    </div>
  );
}
