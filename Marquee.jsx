// Marquee.jsx — infinite ticker between hero and filter.
// Country code stream — pauses on hover.

function Marquee() {
  const items = [
    'DROP 04', 'WC 26', 'ARGENTINA', 'BRASIL', 'PERÚ', 'ESPAÑA', 'FRANCIA',
    'JAPÓN', 'MARRUECOS', 'INGLATERRA', 'PAÍSES BAJOS', 'COLOMBIA', 'ITALIA',
    'NUEVO STOCK', 'ENVÍO 14–21 DÍAS', 'PEDIDOS POR WHATSAPP',
  ];
  // Duplicate the list so the linear translate(-50%) loops seamlessly.
  const stream = [...items, ...items];
  return (
    <div className="jc-marquee" aria-hidden="true">
      <div className="jc-marquee__track">
        {stream.map((label, i) => (
          <div className="jc-marquee__item" key={i}>
            <span className="jc-marquee__star" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

window.Marquee = Marquee;
