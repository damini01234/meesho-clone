import React from 'react';

const categories = [
  { name: "Women's Store", image: "https://images.meesho.com/images/marketing/1649760442043.webp" },
  { name: "Men's Store", image: "https://images.meesho.com/images/marketing/1649760423313.webp" },
  { name: "Kids' Store", image: "https://images.meesho.com/images/products/506705963/auryf_512.webp" },
  { name: "Home & Kitchen", image: "https://images.meesho.com/images/products/276427889/3e3mq_512.webp" },
  { name: "Beauty", image: "https://images.meesho.com/images/products/696511241/mht9p_512.webp" },
  { name: "Electronics", image: "https://images.meesho.com/images/products/477844693/zpjg3_512.webp" }
];

const TopCategories = () => {
  return (
    <section className="top-categories">
      <h2 className="section-title">Top Categories to choose from</h2>
      <div className="categories-grid">
        {categories.map((cat, index) => (
          <div key={index} className="category-card">
            <div className="category-img-wrapper">
              <img src={cat.image} alt={cat.name} />
            </div>
            <span className="category-name">{cat.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopCategories;
