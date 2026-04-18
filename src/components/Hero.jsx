import React from 'react';
import { Download } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Lowest Prices<br/>Best Quality Shopping</h1>
        <div className="hero-features">
          <div className="feature">
            <span>🚚</span> Free Delivery
          </div>
          <div className="feature">
            <span>💰</span> Cash on Delivery
          </div>
          <div className="feature">
            <span>↩️</span> Easy Returns
          </div>
        </div>
        <button className="hero-btn">
          <Download size={20} />
          Download the Meesho App
        </button>
      </div>
      <div className="hero-image">
        {/* We can use a placeholder image that looks like Meesho's banner */}
        <img src="https://images.meesho.com/images/marketing/1686234459500.jpg" alt="Meesho Shopping" />
      </div>
    </section>
  );
};

export default Hero;
