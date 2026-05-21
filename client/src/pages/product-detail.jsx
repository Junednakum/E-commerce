/**
 * @file product-detail.jsx
 * @description Product spec details view page featuring split-screen media layouts and quantity selectors
 */

import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById, resetProductState } from '../redux/slices/productSlice';
import { addToLocalCart, addItemToDBCart } from '../redux/slices/cartSlice';
import LoadingSpinner from '../components/common/loading-spinner';
import { Button } from '../components/common/button';
import { ChevronLeft, ShoppingCart, Star, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { product, loading, error } = useSelector((state) => state.products);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    dispatch(fetchProductById(id));
    return () => {
      dispatch(resetProductState());
    };
  }, [dispatch, id]);

  const handleQtyChange = (val) => {
    if (product) {
      const q = Math.max(1, Math.min(product.stock, val));
      setQuantity(q);
    }
  };

  const handleAddToCart = async () => {
    if (!product) return;
    setAdding(true);

    try {
      if (isAuthenticated) {
        await dispatch(addItemToDBCart({ productId: product.id, quantity })).unwrap();
      } else {
        // Mock adding multiple quantities to local cart
        for (let i = 0; i < quantity; i++) {
          dispatch(addToLocalCart(product));
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setTimeout(() => setAdding(false), 500);
    }
  };

  if (loading) return <div className="pt-28"><LoadingSpinner message="Fetching details..." /></div>;

  if (error) {
    return (
      <div className="max-w-md mx-auto py-40 px-4 text-center">
        <div className="glass-panel p-8 rounded-3xl space-y-4">
          <h3 className="text-lg font-bold text-white">Oops! Error loading product</h3>
          <p className="text-xs text-dark-400">{error}</p>
          <Link to="/products">
            <Button variant="primary">Return to Catalog</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const isOutOfStock = product.stock <= 0;

  return (
    <div className="max-w-7xl mx-auto px-4 py-28 sm:px-6 lg:px-8">
      
      {/* Back Button */}
      <Link
        to="/products"
        className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-dark-400 hover:text-white transition-colors mb-12"
      >
        <ChevronLeft size={16} />
        <span>Back to Catalog</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* Left: Product Image */}
        <div className="glass-panel rounded-3xl p-4 overflow-hidden relative aspect-[4/3] bg-dark-900/20 border-dark-850">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover rounded-2xl"
          />
          {isOutOfStock && (
            <div className="absolute inset-0 bg-dark-950/70 backdrop-blur-xs flex items-center justify-center">
              <span className="text-xs tracking-widest font-extrabold uppercase bg-red-600 px-6 py-2.5 rounded-full text-white">
                Sold Out
              </span>
            </div>
          )}
        </div>

        {/* Right: Spec Contents */}
        <div className="space-y-8">
          
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-primary-400">
              {product.category}
            </span>
            <h1 className="text-3xl font-extrabold text-white tracking-tight leading-none">
              {product.name}
            </h1>
            
            {/* Stars */}
            <div className="flex items-center space-x-4 pt-1">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i < Math.floor(product.rating)
                        ? 'text-accent-500 fill-accent-500'
                        : 'text-dark-700'
                    }
                  />
                ))}
              </div>
              <span className="text-xs text-dark-400 font-semibold">
                {Number(product.rating).toFixed(1)} / 5.0 (User Rating)
              </span>
            </div>
          </div>

          {/* Pricing */}
          <div className="p-6 bg-dark-900/30 border border-dark-800 rounded-3xl flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[10px] uppercase font-bold text-dark-500">Retail price</span>
              <span className="text-3xl font-extrabold text-white tracking-tight">
                ${Number(product.price).toFixed(2)}
              </span>
            </div>
            
            <span className={`text-xs font-bold px-3.5 py-1.5 rounded-lg border uppercase tracking-wider ${
              isOutOfStock 
                ? 'bg-red-950/40 border-red-500/20 text-red-400' 
                : product.stock < 5 
                ? 'bg-accent-950/40 border-accent-500/20 text-accent-400'
                : 'bg-secondary-950/40 border-secondary-500/20 text-secondary-400'
            }`}>
              {isOutOfStock ? 'No Stock' : product.stock < 5 ? `Only ${product.stock} left!` : 'In Stock'}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-dark-400">Description</h3>
            <p className="text-sm text-dark-300 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Actions & Quantity */}
          {!isOutOfStock && (
            <div className="space-y-6 pt-4 border-t border-dark-900">
              
              <div className="flex items-center space-x-4">
                <span className="text-xs font-bold uppercase tracking-wider text-dark-400">Quantity</span>
                <div className="flex items-center bg-dark-900 border border-dark-800 rounded-xl overflow-hidden">
                  <button
                    onClick={() => handleQtyChange(quantity - 1)}
                    className="px-4 py-2 hover:bg-dark-800 text-dark-300 hover:text-white transition-colors"
                  >
                    -
                  </button>
                  <span className="px-6 text-sm font-semibold text-white">{quantity}</span>
                  <button
                    onClick={() => handleQtyChange(quantity + 1)}
                    className="px-4 py-2 hover:bg-dark-800 text-dark-300 hover:text-white transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Button
                  onClick={handleAddToCart}
                  isLoading={adding}
                  size="lg"
                  className="flex-grow flex items-center justify-center space-x-2"
                >
                  <ShoppingCart size={18} />
                  <span>Add {quantity} to Cart</span>
                </Button>
              </div>

            </div>
          )}

          {/* Guarantees */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-dark-900 text-center">
            <div className="flex flex-col items-center p-3 bg-dark-900/10 border border-dark-900/60 rounded-2xl space-y-1">
              <ShieldCheck className="text-secondary-400" size={18} />
              <span className="text-[10px] font-bold text-white uppercase tracking-wider">1 Year Warranty</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-dark-900/10 border border-dark-900/60 rounded-2xl space-y-1">
              <Truck className="text-primary-400" size={18} />
              <span className="text-[10px] font-bold text-white uppercase tracking-wider">Free Delivery</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-dark-900/10 border border-dark-900/60 rounded-2xl space-y-1">
              <RefreshCw className="text-accent-500" size={18} />
              <span className="text-[10px] font-bold text-white uppercase tracking-wider">30-day Return</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default ProductDetail;
export { ProductDetail };
