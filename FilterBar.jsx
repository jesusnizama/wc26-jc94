// FilterBar.jsx — segmented pill filter

const FILTERS = [
  { id: 'all',           label: 'Todas' },
  { id: 'south-america', label: 'Sudamérica' },
  { id: 'europe',        label: 'Europa' },
  { id: 'asia-africa',   label: 'Asia & África' },
];

function FilterBar({ active, onChange, counts }) {
  return (
    <div className="jc-filter">
      <div className="jc-filter__label">Filtrar</div>
      <div className="jc-filter__row" role="tablist">
        {FILTERS.map(f => (
          <button
            key={f.id}
            role="tab"
            aria-selected={active === f.id}
            className={`jc-chip ${active === f.id ? 'is-active' : ''}`}
            onClick={() => onChange(f.id)}
          >
            {f.label}
            <span className="jc-chip__count">{counts[f.id] ?? 0}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

window.FilterBar = FilterBar;
window.JC_FILTERS = FILTERS;
