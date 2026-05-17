import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
      <div className="logo">pixel<span>DUDE</span></div>
      <div className="nav-links">
        <a href="#colors">Collection</a>
        <a href="#features">Craftsmanship</a>
        <a href="#testimonials">Reviews</a>
        <button className="nav-btn" onClick={() => document.getElementById('order')?.scrollIntoView({behavior:'smooth'})}>
          Order Now
        </button>
      </div>
    </nav>
  );
}
