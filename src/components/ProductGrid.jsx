import React from 'react';
import ProductCard from './ProductCard';

const products = [
  {
    id: 1,
    title: "Elegant Georgette Sarees",
    price: 345,
    originalPrice: 499,
    discount: 31,
    rating: 4.1,
    reviews: 1420,
    image: "https://images.meesho.com/images/products/438377875/qvlfv_512.avif"
  },
  {
    id: 2,
    title: "Trendy Men's T-Shirts",
    price: 199,
    originalPrice: 299,
    discount: 33,
    rating: 3.9,
    reviews: 840,
    image: "https://images.meesho.com/images/marketing/1649760423313.webp"
  },
  {
    id: 3,
    title: "Women's Rayon Kurtis",
    price: 250,
    originalPrice: 350,
    discount: 28,
    rating: 4.3,
    reviews: 2100,
    image: "https://images.meesho.com/images/products/525256489/xreno_512.avif?width=360"
  },
  {
    id: 4,
    title: "Casual Men's Shoes",
    price: 450,
    originalPrice: 899,
    discount: 50,
    rating: 4.0,
    reviews: 620,
    image: "https://images.meesho.com/images/products/520495722/g6itc_512.avif?width=360"
  },
  {
    id: 5,
    title: "Designer Gold Plated Jewellery Set",
    price: 180,
    originalPrice: 300,
    discount: 40,
    rating: 4.5,
    reviews: 3200,
    image: "https://images.meesho.com/images/products/15965252/jnjox_512.avif?width=360"
  },
  {
    id: 6,
    title: "Kids Cotton Frocks",
    price: 210,
    originalPrice: 350,
    discount: 40,
    rating: 4.2,
    reviews: 530,
    image: "https://images.meesho.com/images/products/538636097/edffn_512.avif?width=360"
  },
  {
    id: 7,
    title: "Kitchen Storage Containers",
    price: 320,
    originalPrice: 500,
    discount: 36,
    rating: 4.4,
    reviews: 1800,
    image: "https://images.meesho.com/images/products/381887559/odkrc_512.avif?width=360"
  },
  {
    id: 8,
    title: "Smart Watch for Men & Women",
    price: 599,
    originalPrice: 1299,
    discount: 54,
    rating: 3.8,
    reviews: 410,
    image: "https://images.meesho.com/images/products/897213596/uljy5_512.avif?width=360"
  }
];

const ProductGrid = () => {
  return (
    <section className="products-section">
      <h2 className="section-title">Products For You</h2>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
