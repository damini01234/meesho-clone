import React from 'react';
import { Search, Smartphone, ShoppingCart, User } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo"><b>meesho</b></div>
        
        <div className="search-bar">
          <Search size={20} color="#666" />
          <input 
            type="text" 
            placeholder="Try Saree, Kurti or Search by Product Code" 
            className="search-input"
          />
        </div>

        <div className="header-actions">
          <div className="header-link hidden-mobile">
            <Smartphone size={20} />
            Download App
          </div>
          <div className="header-link hidden-mobile">
            Become a Supplier
          </div>
          <div className="header-link hidden-mobile">
            Newsroom
          </div>
          <div className="header-link-icon">
            <User size={24} />
            <span>Profile</span>
          </div>
          <div className="header-link-icon">
            <ShoppingCart size={24} />
            <span>Cart</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
