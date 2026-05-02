// Hero.jsx — editorial full-bleed hero with line-by-line text reveal.

function Hero() {
  return (
    <section className="jc-hero" id="top">
      <div className="jc-hero__bg" aria-hidden="true" />
      <div className="jc-hero__inner">
        <div className="jc-hero__eyebrow jc-fade-up">
          <span className="jc-dot" /> DROP 04 — DISPONIBLE · WC 26
        </div>
        <h1 className="jc-hero__title">
          <span className="jc-reveal d1"><span>La camiseta</span></span>
          <span className="jc-reveal d2"><span>de tu <span className="jc-gold-word">país.</span></span></span>
        </h1>
        <p className="jc-hero__sub jc-fade-up d1">
          Réplicas premium de selecciones del mundo. Hecho para hinchas, precio justo,
          envío directo desde China. Pide la tuya por WhatsApp.
        </p>
        <div className="jc-hero__cta jc-fade-up d2">
          <a
            className="jc-btn jc-btn--whatsapp"
            href="https://wa.me/51900071659?text=Hola%2C%20quiero%20pedir%20una%20camiseta"
            target="_blank"
            rel="noopener"
          >
            <window.WhatsAppIcon size={16} />
            Pedir por WhatsApp
          </a>
          <a className="jc-btn jc-btn--ghost" href="#catalog">
            Ver catálogo →
          </a>
        </div>
        <div className="jc-hero__stats jc-fade-up d3">
          <div><strong>48</strong><span>Selecciones</span></div>
          <div className="sep" />
          <div><strong>14–21</strong><span>Días de envío</span></div>
          <div className="sep" />
          <div><strong>89</strong><span>Desde S/</span></div>
        </div>
      </div>
      <div className="jc-hero__sideline" aria-hidden="true">
        <span>EST. 2024</span>
        <span>LIMA — PERÚ</span>
        <span>NO. 94</span>
      </div>
    </section>
  );
}

window.Hero = Hero;
