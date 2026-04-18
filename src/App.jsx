import React from 'react';
import Header from './components/Header';
import CategoryNav from './components/CategoryNav';
import Hero from './components/Hero';
import TopCategories from './components/TopCategories';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Header />
      <CategoryNav />
      <main>
        <Hero />
        <TopCategories />
        <ProductGrid />
      </main>
      <Footer />
    </div>
  );
}

export default App;
