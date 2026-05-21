/**
 * @file product-grid.jsx
 * @description Product grid component dynamically managing columns for all responsive viewports
 */

import React from 'react';
import ProductCard from './product-card';

/**
 * Product Grid component
 * @param {Object} props
 * @param {Array} props.products - Product collection
 */
const ProductGrid = ({ products }) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-20 bg-dark-900/10 border border-dark-900 rounded-3xl p-8 glass-panel max-w-lg mx-auto mt-10">
        <h3 className="text-base font-bold text-white uppercase tracking-wider">No Products Found</h3>
        <p className="text-xs text-dark-400 mt-2">
          We couldn't find any products matching your current filters. Try relaxing your parameters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product) => (
        <div key={product.id}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
export { ProductGrid };
