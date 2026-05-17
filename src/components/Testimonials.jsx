export default function Testimonials() {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="section-eyebrow reveal">Voices</div>
      <h2 className="section-title-lg reveal reveal-delay-1">
        Loved by writers,<br /><em>dreamers</em> & creators.
      </h2>

      <div className="testi-grid">
        <div className="testi-card reveal">
          <div className="testi-stars">
            <span>&#9733;</span><span>&#9733;</span><span>&#9733;</span><span>&#9733;</span><span>&#9733;</span>
          </div>
          <p className="testi-quote">The terracotta one sits on my desk and gets compliments every single day. It looks like something from a luxury boutique.</p>
          <div className="testi-author">Priya Mehta</div>
          <div className="testi-location">New Delhi</div>
        </div>
        <div className="testi-card reveal reveal-delay-1">
          <div className="testi-stars">
            <span>&#9733;</span><span>&#9733;</span><span>&#9733;</span><span>&#9733;</span><span>&#9733;</span>
          </div>
          <p className="testi-quote">Gifted the teal one to my best friend. She called me the moment she opened the box. The packaging alone is worth it.</p>
          <div className="testi-author">Rohan Kapoor</div>
          <div className="testi-location">Mumbai</div>
        </div>
        <div className="testi-card reveal reveal-delay-2">
          <div className="testi-stars">
            <span>&#9733;</span><span>&#9733;</span><span>&#9733;</span><span>&#9733;</span><span>&#9733;</span>
          </div>
          <p className="testi-quote">Finally a diary that doesn't look boring. The texture is incredibly satisfying and the paper quality blew me away.</p>
          <div className="testi-author">Anika Sharma</div>
          <div className="testi-location">Bangalore</div>
        </div>
      </div>
    </section>
  );
}
