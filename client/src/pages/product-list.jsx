/**
 * @file product-list.jsx
 * @description Catalog portal rendering grid listings alongside comprehensive real-time sidebar filter panels
 */

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/slices/productSlice';
import ProductGrid from '../components/product/product-grid';
import ProductFilter from '../components/product/product-filter';
import LoadingSpinner from '../components/common/loading-spinner';
import { SlidersHorizontal } from 'lucide-react';

const ProductList = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  
  const { products, loading, error } = useSelector((state) => state.products);

  // Read URL query parameter for category (e.g. from Home page category buttons)
  const initialCategory = searchParams.get('category') || '';

  const [filters, setFilters] = useState({
    keyword: '',
    category: initialCategory,
    minPrice: '',
    maxPrice: ''
  });

  // Re-fetch products when filters modify
  useEffect(() => {
    dispatch(fetchProducts(filters));
  }, [dispatch, filters]);

  // Synchronize category filter if URL parameter changes
  useEffect(() => {
    const cat = searchParams.get('category') || '';
    setFilters(prev => ({ ...prev, category: cat }));
  }, [searchParams]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-28 sm:px-6 lg:px-8">
      
      {/* Title */}
      <div className="border-b border-dark-900 pb-8 mb-12 flex items-center justify-between">
        <div className="space-y-1.5">
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Shop Catalog</h1>
          <p className="text-xs text-dark-400">Discover our collection of premium, handcrafted products</p>
        </div>
        <div className="flex items-center space-x-2 text-dark-500 font-semibold bg-dark-900/30 border border-dark-800 px-4 py-2 rounded-xl text-xs">
          <SlidersHorizontal size={14} />
          <span className="uppercase tracking-wider">Filters Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 items-start">
        
        {/* Sidebar Filters */}
        <div className="lg:col-span-1">
          <ProductFilter onFilterChange={handleFilterChange} />
        </div>

        {/* Product Grid showcase */}
        <div className="lg:col-span-3">
          {error && (
            <div className="p-4 bg-red-950/40 border border-red-500/20 text-red-400 rounded-3xl text-sm font-semibold text-center mb-8">
              {error}
            </div>
          )}

          {loading ? (
            <LoadingSpinner message="Refining catalog..." />
          ) : (
            <ProductGrid products={products} />
          )}
        </div>

      </div>

    </div>
  );
};

export default ProductList;
export { ProductList };
