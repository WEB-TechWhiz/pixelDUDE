export default function OrderCTA() {
  return (
    <section className="cta-section" id="order">
      <div>
        <div className="cta-eyebrow reveal">Ready to Own It</div>
        <h2 className="cta-title reveal reveal-delay-1">
          Your craft<br />deserves a<br /><em>worthy home.</em>
        </h2>
        <div className="price-row reveal reveal-delay-2">
          <span className="big-price">&#8377;599</span>
          <span className="price-note">per diary &middot; free shipping</span>
        </div>
      </div>
      <div className="cta-right reveal reveal-delay-1">
        <p>Each pixelDUDE diary is a statement &mdash; for the planner, the dreamer, the note-taker. Choose your color and make it yours.</p>
        <div className="perks">
          <div className="perk">Free pan-India shipping on every order</div>
          <div className="perk">7-day hassle-free returns</div>
          <div className="perk">Gift wrapping available at checkout</div>
          <div className="perk">Secure payments via Razorpay & UPI</div>
          <div className="perk">Corporate gifting &mdash; bulk pricing available</div>
        </div>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <button className="btn-main" style={{ padding: '20px 56px', fontSize: '13px' }}>
            Order Now
          </button>
          <a href="mailto:hello@pixeldude.in" style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            color: 'var(--muted)', fontSize: '12px', letterSpacing: '1px',
            textTransform: 'uppercase', textDecoration: 'none', transition: 'color 0.3s'
          }}>
            Corporate Enquiry &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
