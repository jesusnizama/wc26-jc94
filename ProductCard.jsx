// ProductCard.jsx — animated jersey card with quick-pedir overlay,
// IntersectionObserver entry stagger, animated price counter.

const { useEffect, useRef, useState } = React;

function buildWaUrl(country) {
  const msg = `Hola, quiero pedir la camiseta de ${country}`;
  return `https://wa.me/51900071659?text=${encodeURIComponent(msg)}`;
}

function JerseyPlaceholder({ code, tone }) {
  const [c1, c2, c3] = tone || ['#15151A', '#0E0E12', '#1A1A1F'];
  return (
    <div className="jc-jersey-ph" aria-hidden="true">
      <div className="jc-jersey-ph__bands" style={{
        background: `linear-gradient(180deg, ${c1} 0%, ${c1} 33%, ${c2} 33%, ${c2} 66%, ${c3} 66%, ${c3} 100%)`,
        opacity: 0.18
      }} />
      <div className="jc-jersey-ph__noise" />
      <div className="jc-jersey-ph__code">{code}</div>
      <div className="jc-jersey-ph__num">10</div>
    </div>
  );
}

// Hook: count up from 0 → target over `duration` ms when visible.
function useCountUp(target, visible, duration = 700) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let start;
    let raf;
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    const tick = (now) => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / duration);
      setVal(Math.round(target * ease(t)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, visible, duration]);
  return val;
}

function ProductCard({ jersey, index = 0 }) {
  const { country, kit, price, drop, code, tone } = jersey;
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const animatedPrice = useCountUp(price, visible, 600);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          el.classList.add('is-in');
          setVisible(true);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stagger = (index % 4) * 80; // four columns; stagger across the row.

  return (
    <a
      ref={ref}
      className="jc-card"
      href={buildWaUrl(country)}
      target="_blank"
      rel="noopener"
      style={{ '--jc-stagger': `${stagger}ms` }}
    >
      <span className="jc-card__scan" aria-hidden="true" />
      {drop && <span className="jc-card__ribbon">Drop {drop}</span>}
      <div className="jc-card__media">
        {jersey.img
          ? <img src={jersey.img} alt={`Camiseta ${country}`} className="jc-card__img" />
          : <JerseyPlaceholder code={code} tone={tone} />}
      </div>
      <div className="jc-card__quick">
        <window.WhatsAppIcon size={14} color="currentColor" />
        Pedir por WhatsApp
        <span style={{ marginLeft: 'auto' }}>→</span>
      </div>
      <div className="jc-card__body">
        <div className="jc-card__eyebrow">{kit}</div>
        <div className="jc-card__title">{country}</div>
        <div className="jc-card__meta">
          <div className="jc-price">{animatedPrice}</div>
          <div className="jc-card__pedir">
            <window.WhatsAppIcon size={12} color="currentColor" />
            Pedir <span className="arrow">→</span>
          </div>
        </div>
      </div>
    </a>
  );
}

window.ProductCard = ProductCard;
window.buildWaUrl = buildWaUrl;
