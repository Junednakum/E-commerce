/**
 * @file home.jsx
 * @description Sleek high-end home landing page displaying marketing headers, active categories, and a featured product showcase
 */

import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/slices/productSlice';
import ProductGrid from '../components/product/product-grid';
import LoadingSpinner from '../components/common/loading-spinner';
import { Button } from '../components/common/button';
import { ArrowRight, Sparkles, Watch, Laptop, Sofa, Heart } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { products, loading } = useSelector((state) => state.products);

  useEffect(() => {
    // Fetch products on mount
    dispatch(fetchProducts());
  }, [dispatch]);

  // Display only 3 featured products
  const featuredProducts = products.slice(0, 3);

  const categories = [
    { name: 'Electronics', icon: Laptop, desc: 'Next-gen audio & interface accessories' },
    { name: 'Accessories', icon: Watch, desc: 'Timeless style elements & chronographs' },
    { name: 'Furniture', icon: Sofa, desc: 'Engineered ergonomic comfort setups' }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. Hero Block */}
      <section className="relative overflow-hidden pt-36 pb-20 px-4 sm:px-6 lg:px-8">
        {/* Colorful Blurred Gradients */}
        <div className="absolute top-1/4 left-1/4 h-96 w-96 bg-primary-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 h-96 w-96 bg-secondary-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center space-y-8 relative">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-primary-950/40 border border-primary-500/20 text-primary-400 text-xs font-semibold tracking-wider uppercase">
            <Sparkles size={12} />
            <span>Introducing LuxeCart 1.0</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white font-sans max-w-4xl mx-auto leading-none">
            Curated Luxury.<br />
            <span className="text-gradient">Seamless Excellence.</span>
          </h1>

          <p className="text-sm sm:text-base text-dark-300 max-w-2xl mx-auto leading-relaxed">
            Experience our premium MERN monorepo ecosystem. Crafted with modern React hooks, modular state architecture, Stripe checkout integrations, and MySQL relational schemas.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <Link to="/products">
              <Button size="lg" className="flex items-center space-x-2">
                <span>Browse Catalog</span>
                <ArrowRight size={16} />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg">
                Create Account
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Interactive Category grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-12">
          <span className="text-[10px] font-bold uppercase tracking-widest text-primary-400">Categories</span>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Shop by Department</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat) => {
            const IconComp = cat.icon;
            return (
              <button
                key={cat.name}
                onClick={() => navigate(`/products?category=${cat.name}`)}
                className="glass-panel hover-glow rounded-3xl p-8 text-left block group transform transition-all duration-300 hover:-translate-y-1 w-full"
              >
                <div className="p-4 rounded-2xl bg-dark-950/60 border border-dark-800 text-primary-400 inline-block mb-6 group-hover:text-white group-hover:bg-primary-600 transition-all">
                  <IconComp size={20} />
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-primary-400 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-dark-400 mt-2">
                  {cat.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12">
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary-400">Showcase</span>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">Featured Selections</h2>
          </div>
          <Link to="/products" className="text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors mt-2 sm:mt-0 flex items-center space-x-1.5">
            <span>View All Products</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <ProductGrid products={featuredProducts} />
        )}
      </section>

    </div>
  );
};

export default Home;
export { Home };
