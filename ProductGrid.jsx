// ProductGrid.jsx — responsive grid with section headers per region.
// Region headers also fade in via IntersectionObserver.

const { useEffect: useEffectPG, useRef: useRefPG } = React;

const REGION_LABELS = {
  'south-america': 'Sudamérica',
  'europe':        'Europa',
  'asia-africa':   'Asia & África',
};

function Region({ id, items, num }) {
  const ref = useRefPG(null);
  useEffectPG(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          el.classList.add('is-in');
          io.unobserve(el);
        }
      });
    }, { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="jc-region">
      <div className="jc-region__header">
        <div className="jc-region__num">{String(num).padStart(2, '0')}</div>
        <h2 className="jc-region__title">{REGION_LABELS[id]}</h2>
        <div className="jc-region__count">{items.length} camisetas</div>
        <div className="jc-region__line" />
      </div>
      <div className="jc-grid">
        {items.map((j, i) => <window.ProductCard key={j.id} jersey={j} index={i} />)}
      </div>
    </section>
  );
}

function ProductGrid({ jerseys, active }) {
  const regions = active === 'all'
    ? ['south-america', 'europe', 'asia-africa']
    : [active];

  return (
    <div className="jc-grid-wrap">
      {regions.map((r, i) => {
        const items = jerseys.filter(j => j.region === r);
        if (!items.length) return null;
        // Force re-mount when filter changes so animations replay.
        return <Region key={`${active}-${r}`} id={r} items={items} num={i + 1} />;
      })}
      {jerseys.length === 0 && (
        <div className="jc-empty">Sin resultados — prueba otro filtro.</div>
      )}
    </div>
  );
}

window.ProductGrid = ProductGrid;
window.JC_REGION_LABELS = REGION_LABELS;
