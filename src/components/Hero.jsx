import heroPoster from '../svgs/pixeldude_editorial_poster.svg';

export default function Hero({ onThemeChange }) {
  return (
    <section className="hero">
      <div className="hero-left">
        <div className="hero-tag">
          <span>New Collection 2025</span>
        </div>

        <h1 className="hero-title">
          Crafted for<br />
          the <em>Thoughtful</em><br />
          Mind
        </h1>

        <p className="hero-sub">
          Premium vegan leather diaries with hand-embossed geometric texture &mdash; crafted for those who refuse to be ordinary. Four curated colors. One unmistakable identity.
        </p>

        <div className="hero-badges">
          <div className="badge-circle">
            <div className="badge-icon">&#10022;</div>
            <div className="badge-label">Best<br />Craft</div>
          </div>
          <div className="badge-circle">
            <div className="badge-val">#1</div>
            <div className="badge-label">Top<br />Seller</div>
          </div>
          <div className="badge-circle">
            <div className="badge-icon">&#10087;</div>
            <div className="badge-label">Hand-<br />Bound</div>
          </div>
        </div>

        <div className="hero-actions">
          <button className="btn-main" onClick={() => document.getElementById('colors')?.scrollIntoView({ behavior: 'smooth' })}>
            Shop Collection
          </button>
          <a href="#features" className="btn-ghost">Discover more</a>
        </div>

        <div className="hero-stats">
          <div>
            <span className="stat-num">4</span>
            <span className="stat-label">Curated Colors</span>
          </div>
          <div>
            <span className="stat-num">200</span>
            <span className="stat-label">Cream Pages</span>
          </div>
          <div>
            <span className="stat-num">100g</span>
            <span className="stat-label">Premium Paper</span>
          </div>
        </div>
      </div>

      <div className="hero-right">
        <div className="product-float">
          <img src={heroPoster} className="hero-poster-svg" alt="pixelDUDE editorial diary poster" />
        </div>

        <div className="chip chip-teal" onMouseEnter={() => onThemeChange('teal')}>Teal</div>
        <div className="chip chip-terra" onMouseEnter={() => onThemeChange('terra')}>Terra</div>
        <div className="chip chip-gold" onMouseEnter={() => onThemeChange('gold')}>Gold</div>
        <div className="chip chip-plum" onMouseEnter={() => onThemeChange('plum')}>Plum</div>

        <div className="price-tag">
          <div className="from">Starting from</div>
          <div className="amount">&#8377;599</div>
          <div className="desc">Free shipping across India</div>
        </div>
      </div>
    </section>
  );
}
