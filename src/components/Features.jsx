export default function Features() {
  return (
    <section className="features-section" id="features">
      <div className="section-eyebrow reveal">The Craft</div>
      <h2 className="section-title-lg reveal reveal-delay-1">
        Every detail<br />is <em>intentional.</em>
      </h2>

      <div className="features-grid">
        <div className="feature-item reveal">
          <div className="feature-num">01</div>
          <div className="feature-icon">&#9670;</div>
          <div className="feature-title">Embossed Diamond Texture</div>
          <p className="feature-desc">Each cover is hand-pressed with a geometric diamond pattern &mdash; tactile, distinctive, and impossible to ignore. You'll reach for it just to feel it.</p>
        </div>
        <div className="feature-item reveal reveal-delay-1">
          <div className="feature-num">02</div>
          <div className="feature-icon">&#9671;</div>
          <div className="feature-title">Premium Vegan Leather</div>
          <p className="feature-desc">Soft-touch vegan leather that looks and feels luxurious, ages beautifully, and aligns with modern values. No compromise on quality or conscience.</p>
        </div>
        <div className="feature-item reveal reveal-delay-2">
          <div className="feature-num">03</div>
          <div className="feature-icon">&#9672;</div>
          <div className="feature-title">200 Pages of 100gsm Cream</div>
          <p className="feature-desc">Thick, fountain-pen friendly cream paper. No bleed, no ghosting. Every page feels like it was made for your best ideas and your finest pens.</p>
        </div>
        <div className="feature-item reveal reveal-delay-3">
          <div className="feature-num">04</div>
          <div className="feature-icon">&#9673;</div>
          <div className="feature-title">Gift-Ready Magnetic Box</div>
          <p className="feature-desc">Arrives in a branded magnetic closure box. Effortlessly giftable &mdash; birthdays, graduations, corporate gifting. Zero additional wrapping needed.</p>
        </div>
      </div>
    </section>
  );
}
