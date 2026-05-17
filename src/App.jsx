import { useEffect, useMemo, useState } from 'react';

const products = [
  {
    id: 'amber-standing',
    color: 'amber',
    image: '/Images/pixeldude3.png',
    alt: 'Saddle Amber standing diary',
    name: 'Saddle Amber',
    variant: 'Standing - Studio Shot',
    dot: '#C6A769',
    tag: 'Classic',
    desc: 'Rich saddle amber with the warmth of cognac leather and the boldness of confidence. Triangle emboss pattern, 200 pages, and lay-flat binding.'
  },
  {
    id: 'yellow-city',
    color: 'yellow',
    image: '/Images/pixeldude4.png',
    alt: 'Ochre Yellow standing diary',
    name: 'Ochre Yellow',
    variant: 'Night City Edition',
    dot: '#F5F1E8',
    tag: 'Statement',
    desc: 'Bright ochre yellow for those who refuse to go unnoticed. Deep-relief triangles catch the light across 200 acid-free pages.'
  },
  {
    id: 'teal-flat',
    color: 'teal',
    image: '/Images/pixeldude6.png',
    alt: 'Forest Teal flat-lay diary',
    name: 'Forest Teal',
    variant: 'Flat Lay Edition',
    dot: '#0D0D0D',
    tag: 'Bestseller',
    desc: 'Deep forest teal vegan leather with precision triangle emboss, 200 pages of cream paper, lay-flat binding, and a ribbon bookmark.'
  },
  {
    id: 'amber-desk',
    color: 'amber',
    image: '/Images/pixeldude7.png',
    alt: 'Saddle Amber desk diary',
    name: 'Saddle Amber',
    variant: 'Desk Scene',
    dot: '#C6A769',
    tag: 'Classic',
    desc: 'A desk piece as much as a notebook, made with a warm amber cover and tactile geometric texture.'
  },
  {
    id: 'yellow-stone',
    color: 'yellow',
    image: '/Images/pixeldude8.png',
    alt: 'Ochre Yellow stone desk diary',
    name: 'Ochre Yellow',
    variant: 'Stone & Succulent',
    dot: '#F5F1E8',
    tag: 'Statement',
    desc: 'A confident yellow notebook with a structured cover, premium pages, and a quietly dramatic studio presence.'
  },
  {
    id: 'teal-standing',
    color: 'teal',
    image: '/Images/pixeldude10.png',
    alt: 'Forest Teal standing diary',
    name: 'Forest Teal',
    variant: 'Standing - Lamp Scene',
    dot: '#0D0D0D',
    tag: 'Bestseller',
    desc: 'Deep forest teal vegan leather with precision triangle emboss, warm desk lighting, 200 pages, and lay-flat binding.'
  },
  {
    id: 'amber-editorial',
    color: 'amber',
    image: '/Images/pixeldude11.png',
    alt: 'Saddle Amber editorial diary',
    name: 'Saddle Amber',
    variant: 'Editorial Setup',
    dot: '#C6A769',
    tag: 'Classic',
    desc: 'Rich amber tones, refined embossing, and a product feel made for gifting, planning, and daily notes.'
  },
  {
    id: 'plum-studio',
    color: 'plum',
    image: '/Images/pixeldude85.jpg',
    alt: 'Royal Plum standing diary',
    name: 'Royal Plum',
    variant: 'Studio - Lamp Scene',
    dot: '#181818',
    tag: 'New Arrival',
    desc: 'Deep royal plum, the color of ambition, creativity, and quiet power. Built for thinkers who write in private and create in public.'
  },
  {
    id: 'plum-desk',
    color: 'plum',
    image: '/Images/pixeldude86.jpg',
    alt: 'Royal Plum flat-lay diary',
    name: 'Royal Plum',
    variant: 'Leather Desk Scene',
    dot: '#181818',
    tag: 'New Arrival',
    desc: 'A moody plum edition with premium paper, lay-flat binding, and a refined leather desk aesthetic.'
  }
];

const featuredProducts = [
  {
    image: '/Images/pixeldude4.png',
    alt: 'Ochre Yellow Notebook',
    tag: 'Statement',
    name: 'Ochre Yellow',
    productId: 'yellow-city'
  },
  {
    image: '/Images/pixeldude85.jpg',
    alt: 'Royal Plum Notebook',
    tag: 'New Arrival',
    name: 'Royal Plum',
    productId: 'plum-studio'
  }
];

const primaryProductByColor = {
  teal: 'teal-standing',
  amber: 'amber-standing',
  yellow: 'yellow-city',
  plum: 'plum-studio'
};

function App() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  const handleSwatchClick = (colorName) => {
    const matched = products.find(p => p.id === primaryProductByColor[colorName])
      || products.find(p => p.color === colorName);
    if (matched) {
      setSelectedProduct(matched);
    }
  };

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
    alert('Added to cart! 🛒');
  };

  const productImageProps = {
    loading: 'lazy',
    decoding: 'async',
    sizes: '(max-width: 900px) 50vw, 33vw'
  };

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const visibleProducts = useMemo(
    () => products.filter(product => activeFilter === 'all' || product.color === activeFilter),
    [activeFilter]
  );

  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), index * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    reveals.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const nav = document.getElementById('mainNav');
    const handleScroll = () => {
      if (!nav) return;
      if (window.scrollY > 80) {
        nav.classList.add('nav-solid');
      } else {
        nav.classList.remove('nav-solid');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const dot      = document.getElementById('cursorDot');
    const ring     = document.getElementById('cursorRing');

    if (!dot || !ring) return;

    const canUseCustomCursor = window.matchMedia('(pointer: fine)').matches
      && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!canUseCustomCursor) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX  = mouseX,  ringY  = mouseY;
    let frameId;

    const handleMouseMove = event => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    };

    const handleMouseOver = event => {
      const target = event.target.closest('button, a, [role="button"], .tab, .featured-card, .product-card');
      if (target) {
        dot.classList.add('cursor-hover');
        ring.classList.add('cursor-hover');
      }
    };
    const handleMouseOut = () => {
      dot.classList.remove('cursor-hover');
      ring.classList.remove('cursor-hover');
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

      frameId = requestAnimationFrame(animateRing);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout',  handleMouseOut);
    animateRing();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout',  handleMouseOut);
      cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProduct ? 'hidden' : '';
    const closeOnEscape = event => {
      if (event.key === 'Escape') setSelectedProduct(null);
    };

    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [selectedProduct]);

  return (
    <>
      <div className="lamp-light" id="lampLight" aria-hidden="true"></div>
      <div className="lamp-core" id="lampCore" aria-hidden="true"></div>
      <div className="lamp-halo" id="lampHalo1" aria-hidden="true"></div>
      <div className="lamp-halo-2" id="lampHalo2" aria-hidden="true"></div>
      <div className="cursor-dot" id="cursorDot"></div>
      <div className="cursor-ring" id="cursorRing"></div>

      <nav id="mainNav">
        <a className="nav-logo" href="#">pixel<span>DUDE</span></a>
        <ul className="nav-links">
          <li><a href="#collection">Collection</a></li>
          <li><a href="#about">Craft</a></li>
          <li><a href="#about">About</a></li>
        </ul>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div className="nav-cart" onClick={() => alert(`You have ${cartCount} premium notebook(s) in your cart! 🛒`)}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            Cart ({cartCount})
          </div>
          <button 
            className="theme-toggle-btn" 
            onClick={toggleTheme} 
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            )}
          </button>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-bg"></div>
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-eyebrow">The 2025 Collection</div>
            <h1 className="hero-title">Where Ideas<br />Find Their <em>Form</em></h1>
            <p className="hero-desc">Premium embossed leather notebooks. Crafted for those who think differently. The triangle grid &mdash; a geometry of boundless thought.</p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}>Shop Collection</button>
              <button className="btn-ghost" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>Our Craft</button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-notebook">
              <div className="hero-notebook-spine"></div>
              <div className="hero-notebook-brand">pixelDUDE</div>
            </div>
            <div className="hero-badge">New<br />2025</div>
            <div className="floating-pill pill-1">&#9670; Triangle Emboss</div>
            <div className="floating-pill pill-2">&#10022; 4 Colorways</div>
          </div>
        </div>
      </header>

      <div className="marquee-strip">
        <div className="marquee-inner">
          {['Premium Vegan Leather', 'Triangle Emboss Pattern', '200 Acid-Free Pages', 'Lay-Flat Binding', '4 Signature Colors', 'pixelDUDE 2025', 'Premium Vegan Leather', 'Triangle Emboss Pattern', '200 Acid-Free Pages', 'Lay-Flat Binding', '4 Signature Colors', 'pixelDUDE 2025'].map((item, index) => (
            <span className="marquee-item" key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </div>

      <div className="stats-bar">
        <div className="stat-item reveal"><div className="stat-num">4</div><div className="stat-label">Signature Colors</div></div>
        <div className="stat-item reveal"><div className="stat-num">200</div><div className="stat-label">Acid-Free Pages</div></div>
        <div className="stat-item reveal"><div className="stat-num">&infin;</div><div className="stat-label">Ideas Per Notebook</div></div>
        <div className="stat-item reveal"><div className="stat-num">01</div><div className="stat-label">Iconic Design</div></div>
      </div>

      <section id="collection">
        <div className="section-header reveal">
          <div className="section-eyebrow">The Full Range</div>
          <h2 className="section-title">The <em>pixelDUDE</em> Collection</h2>
        </div>

        <div className="filter-tabs reveal">
          {['all', 'teal', 'amber', 'yellow', 'plum'].map(filter => (
            <button
              className={`tab ${activeFilter === filter ? 'active' : ''}`}
              key={filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="featured-row reveal">
          {featuredProducts.map(item => {
            const product = products.find(p => p.id === item.productId);
            return (
              <button className="featured-card" key={item.productId} onClick={() => product && setSelectedProduct(product)}>
                <img src={item.image} alt={item.alt} loading="lazy" decoding="async" sizes="(max-width: 900px) 100vw, 50vw" />
                <span className="featured-overlay">
                  <span className="featured-tag">{item.tag}</span>
                  <span className="featured-name">{item.name}</span>
                  <span className="featured-price">From &#8377;2,499</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className={`product-grid reveal product-count-${Math.min(visibleProducts.length, 3)}`}>
          {visibleProducts.map((product, index) => (
            <button className="product-card" key={`${product.name}-${product.variant}-${index}`} onClick={() => setSelectedProduct(product)}>
              <span className="card-img-wrap">
                <img className="card-img" src={product.image} alt={product.alt} {...productImageProps} />
                <span className="card-color-dot" style={{ background: product.dot }}></span>
              </span>
              <span className="card-info">
                <span>
                  <span className="card-name">{product.name}</span>
                  <span className="card-variant">{product.variant}</span>
                </span>
                <span className="card-price">&#8377;2,499</span>
              </span>
              <span className="card-reveal"><span className="card-reveal-btn">Quick View</span></span>
            </button>
          ))}
        </div>
      </section>

      <div className="testimonial-section">
        <span className="quote-mark">"</span>
        <p className="quote-text">The triangle emboss isn't just a pattern &mdash; it's a philosophy. Every facet a different angle of thought.</p>
        <div className="quote-author">&mdash; The pixelDUDE Design Studio</div>
      </div>

      <div id="about" className="collection-info">
        <div className="info-text">
          <div className="info-eyebrow">The Craft</div>
          <h3 className="info-title">Geometry Meets<br />the Art of Writing</h3>
          <p className="info-body">Each pixelDUDE notebook is a testament to the belief that tools should inspire. The signature triangle emboss pattern &mdash; precise, geometric, infinite &mdash; mirrors the way great ideas connect and build upon each other.</p>
          <button className="btn-primary">Explore the Craft</button>
        </div>
        <div className="info-visual">
          <InfoFeature number="01" title="Premium Vegan Leather">Soft-touch exterior with the look and feel of genuine leather, ethically made.</InfoFeature>
          <InfoFeature number="02" title="Triangle Emboss Pattern">Deep-relief geometric texture pressed with precision across the full cover.</InfoFeature>
          <InfoFeature number="03" title="Lay-Flat Binding">180 degree lay-flat spine so your pages stay open, your focus stays unbroken.</InfoFeature>
          <InfoFeature number="04" title="4 Signature Colorways">Forest Teal &middot; Saddle Amber &middot; Ochre Yellow &middot; Royal Plum &mdash; each a mood.</InfoFeature>
        </div>
      </div>

      <Footer />

      {selectedProduct && (
        <div className="modal-overlay open" onClick={event => event.target === event.currentTarget && setSelectedProduct(null)}>
          <div className="modal-wrapper">
            <button className="modal-close" onClick={() => setSelectedProduct(null)} aria-label="Close product preview">&times;</button>
            <div className="modal">
              <img className="modal-img" src={selectedProduct.image} alt={selectedProduct.alt} />
              <div className="modal-content">
                <div className="modal-tag">{selectedProduct.tag}</div>
                <div className="modal-title">{selectedProduct.name}</div>
                <div className="modal-variant">A5 Hardcover Notebook</div>
                <div className="modal-price">&#8377;2,499</div>
                <div className="modal-desc">{selectedProduct.desc}</div>
                <div className="color-swatches">
                  <Swatch color="#2A6B67" name="Teal" active={selectedProduct.color === 'teal'} onClick={() => handleSwatchClick('teal')} />
                  <Swatch color="#C4721A" name="Amber" active={selectedProduct.color === 'amber'} onClick={() => handleSwatchClick('amber')} />
                  <Swatch color="#C8A020" name="Yellow" active={selectedProduct.color === 'yellow'} onClick={() => handleSwatchClick('yellow')} />
                  <Swatch color="#5B2D6B" name="Plum" active={selectedProduct.color === 'plum'} onClick={() => handleSwatchClick('plum')} />
                </div>
                <button className="btn-primary modal-add" onClick={handleAddToCart}>Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function InfoFeature({ number, title, children }) {
  return (
    <div className="info-feature">
      <div className="feature-num">{number}</div>
      <div className="feature-text"><strong>{title}</strong>{children}</div>
    </div>
  );
}

function Swatch({ color, name, active, onClick }) {
  return (
    <div className={`swatch ${active ? 'active' : ''}`} onClick={onClick} style={{ cursor: 'none' }}>
      <div className="swatch-circle" style={{ background: color }}></div>
      <span className="swatch-name">{name}</span>
    </div>
  );
}

function Footer() {
  return (
    <>
      <footer>
        <div>
          <div className="footer-brand">pixel<span>DUDE</span></div>
          <p className="footer-tagline">Premium notebooks for the creatively obsessed. Designed to hold your best thinking.</p>
        </div>
        <FooterColumn title="Collection" links={['Forest Teal', 'Saddle Amber', 'Ochre Yellow', 'Royal Plum']} />
        <FooterColumn title="Company" links={['About Us', 'Our Craft', 'Wholesale', 'Press']} />
        <FooterColumn title="Support" links={['Shipping & Returns', 'FAQ', 'Contact', 'Track Order']} />
      </footer>
      <div className="footer-bottom">
        <span className="footer-copy">&copy; 2025 pixelDUDE. All rights reserved.</span>
        <span className="footer-copy footer-signature">DESIGNED WITH PRECISION</span>
      </div>
    </>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <div className="footer-col-title">{title}</div>
      <ul className="footer-links">
        {links.map(link => (
          <li key={link}><a href="#">{link}</a></li>
        ))}
      </ul>
    </div>
  );
}

export default App;
