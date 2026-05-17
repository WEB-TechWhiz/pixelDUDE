export default function Colors({ onThemeChange }) {
    return (
        <section className="colors-section" id="colors">
            <div className="section-header">
                <div>
                    <div className="section-eyebrow reveal">The Collection</div>
                    <h2 className="section-title-lg reveal reveal-delay-1">
                        Four colors,<br />one <em>bold</em> statement.
                    </h2>
                </div>
                <div className="color-count reveal reveal-delay-2">04</div>
            </div>

            <div className="colors-grid">
                <div className="color-card c-teal reveal" onMouseEnter={() => onThemeChange('teal')}>
                    <img src="/Images/pixeldude2.png" className="color-bg-img" alt="Teal Diary" />
                    <div className="color-info">
                        <div className="color-no">No. 01</div>
                        <div className="color-name">Deep<br />Teal</div>
                        <span className="color-add">Add to Cart</span>
                    </div>
                </div>
                <div className="color-card c-terra reveal reveal-delay-1" onMouseEnter={() => onThemeChange('terra')}>
                    <img src="/Images/pixeldude3.png" className="color-bg-img" alt="Terra Diary" />
                    <div className="color-info">
                        <div className="color-no">No. 02</div>
                        <div className="color-name">Terra-<br />cotta</div>
                        <span className="color-add">Add to Cart</span>
                    </div>
                </div>
                <div className="color-card c-gold reveal reveal-delay-2" onMouseEnter={() => onThemeChange('gold')}>
                    <img src="/Images/pixeldude4.png" className="color-bg-img" alt="Gold Diary" />
                    <div className="color-info">
                        <div className="color-no">No. 03</div>
                        <div className="color-name">Harvest<br />Gold</div>
                        <span className="color-add">Add to Cart</span>
                    </div>
                </div>
                <div className="color-card c-plum reveal reveal-delay-3" onMouseEnter={() => onThemeChange('plum')}>
                    <img src="/Images/pixeldude6.png" className="color-bg-img" alt="Plum Diary" />
                    <div className="color-info">
                        <div className="color-no">No. 04</div>
                        <div className="color-name">Royal<br />Plum</div>
                        <span className="color-add">Add to Cart</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
