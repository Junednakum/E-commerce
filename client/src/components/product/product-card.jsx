/**
 * @file product-card.jsx
 * @description Product display card component with high-end micro-interactions and quick checkout adding
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToLocalCart, addItemToDBCart } from '../../redux/slices/cartSlice';
import { ShoppingCart, Star } from 'lucide-react';
import { Button } from '../common/button';

/**
 * Product Card component
 * @param {Object} props
 * @param {Object} props.product - Product object
 */
const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async (e) => {
    e.preventDefault(); // prevent navigation since this resides within a Link wrap
    setAdding(true);

    try {
      if (isAuthenticated) {
        await dispatch(addItemToDBCart({ productId: product.id, quantity: 1 })).unwrap();
      } else {
        dispatch(addToLocalCart(product));
      }
    } catch (err) {
      console.error(err);
    } finally {
      // Add a slight delay to simulate processing beautifully
      setTimeout(() => setAdding(false), 500);
    }
  };

  const isOutOfStock = product.stock <= 0;

  return (
    <Link
      to={`/products/${product.id}`}
      className="glass-panel hover-glow rounded-3xl overflow-hidden flex flex-col group h-full animate-fade-in"
    >
      {/* Product Image */}
      <div className="relative overflow-hidden aspect-[4/3] bg-dark-950">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-dark-950/70 backdrop-blur-xs flex items-center justify-center">
            <span className="text-[10px] tracking-widest font-extrabold uppercase bg-red-600 px-4 py-2 rounded-full text-white">
              Sold Out
            </span>
          </div>
        )}
        <div className="absolute top-4 left-4 bg-dark-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-dark-800/40 flex items-center space-x-1">
          <Star className="text-accent-500 fill-accent-500" size={12} />
          <span className="text-[10px] font-bold text-white">{Number(product.rating).toFixed(1)}</span>
        </div>
      </div>

      {/* Product Content */}
      <div className="p-6 flex flex-col flex-grow">
        <span className="text-[10px] font-bold uppercase tracking-wider text-dark-500">
          {product.category}
        </span>
        <h3 className="text-sm font-bold text-white group-hover:text-primary-400 transition-colors mt-1 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-xs text-dark-400 mt-2 line-clamp-2 flex-grow">
          {product.description}
        </p>

        {/* Action Panel */}
        <div className="mt-5 pt-4 border-t border-dark-800/50 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-semibold text-dark-500">Price</span>
            <span className="text-base font-extrabold text-white">
              ${Number(product.price).toFixed(2)}
            </span>
          </div>

          <Button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            isLoading={adding}
            variant="outline"
            className="p-3 rounded-xl border-dark-800 hover:border-primary-500/30 hover:bg-primary-950/10 text-dark-300 hover:text-primary-400"
          >
            <ShoppingCart size={16} />
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
export { ProductCard };
