/**
 * @file product-filter.jsx
 * @description Catalog sidebar offering real-time search and filter controls
 */

import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { Input } from '../common/input';
import { Button } from '../common/button';

const categories = ['All', 'Electronics', 'Accessories', 'Furniture', 'Home Decor'];

const ProductFilter = ({ onFilterChange }) => {
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // Propagate filters
  const handleApply = (e) => {
    if (e) e.preventDefault();
    onFilterChange({
      keyword,
      category: category === 'All' ? '' : category,
      minPrice,
      maxPrice
    });
  };

  const handleReset = () => {
    setKeyword('');
    setCategory('All');
    setMinPrice('');
    setMaxPrice('');
    onFilterChange({
      keyword: '',
      category: '',
      minPrice: '',
      maxPrice: ''
    });
  };

  return (
    <div className="glass-panel rounded-3xl p-6 space-y-6">
      
      {/* Search Block */}
      <form onSubmit={handleApply} className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-dark-400">Search</label>
        <div className="relative">
          <input
            type="text"
            placeholder="Type keyword..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-dark-950 border border-dark-800 rounded-xl text-sm focus:outline-none focus:border-primary-500 transition-all text-dark-100"
          />
          <Search size={16} className="absolute left-3.5 top-3.5 text-dark-500" />
        </div>
      </form>

      {/* Category Selectors */}
      <div className="space-y-2.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-dark-400">Categories</label>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-all ${
                category === cat
                  ? 'bg-primary-900/60 border-primary-500/50 text-primary-400'
                  : 'bg-dark-950/40 border-dark-800 text-dark-400 hover:text-white hover:border-dark-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price Boundaries */}
      <div className="space-y-2.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-dark-400">Price Range</label>
        <div className="flex items-center space-x-2">
          <Input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="text-xs"
          />
          <span className="text-dark-500 font-bold">-</span>
          <Input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="text-xs"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col space-y-2 pt-2">
        <Button variant="primary" onClick={handleApply} fullWidth>
          Apply Filters
        </Button>
        <Button variant="outline" onClick={handleReset} fullWidth>
          Reset All
        </Button>
      </div>

    </div>
  );
};

export default ProductFilter;
export { ProductFilter };
