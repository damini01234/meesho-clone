import React from 'react';
import { Star } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <div className="product-price-row">
          <span className="product-price">₹{product.price}</span>
          {product.originalPrice && (
            <span className="product-original-price">₹{product.originalPrice}</span>
          )}
          {product.discount && (
            <span className="product-discount">{product.discount}% off</span>
          )}
        </div>
        <span className="free-delivery-tag">Free Delivery</span>
        <div className="product-rating">
          <div className="rating-badge">
            {product.rating} <Star size={10} fill="currentColor" />
          </div>
          <span className="rating-count">{product.reviews} Reviews</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
