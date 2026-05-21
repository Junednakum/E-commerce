/**
 * @file cart.jsx
 * @description Shopping cart overview rendering detailed listing summaries, quantity controls, and stripe navigation triggers
 */

import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchDBCart, 
  updateDBCartItem, 
  updateLocalCartQty, 
  removeItemFromDBCart, 
  removeFromLocalCart,
  clearDBCart,
  clearLocalCart
} from '../redux/slices/cartSlice';
import { Button } from '../components/common/button';
import { ShoppingBag, Trash2, ArrowRight, Minus, Plus, ChevronLeft } from 'lucide-react';

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { isAuthenticated } = useSelector((state) => state.auth);
  const { cartItems, totalAmount, totalQuantity } = useSelector((state) => state.cart);

  // Sync / fetch cart on mount
  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchDBCart());
    }
  }, [dispatch, isAuthenticated]);

  const handleQtyChange = async (productId, currentQty, newQty) => {
    const qty = Math.max(1, newQty);
    if (isAuthenticated) {
      try {
        await dispatch(updateDBCartItem({ productId, quantity: qty })).unwrap();
      } catch (err) {
        console.error(err);
      }
    } else {
      dispatch(updateLocalCartQty({ productId, quantity: qty }));
    }
  };

  const handleRemove = async (productId) => {
    if (isAuthenticated) {
      try {
        await dispatch(removeItemFromDBCart(productId)).unwrap();
      } catch (err) {
        console.error(err);
      }
    } else {
      dispatch(removeFromLocalCart(productId));
    }
  };

  const handleClear = async () => {
    if (window.confirm('Are you sure you want to clear your entire cart?')) {
      if (isAuthenticated) {
        try {
          await dispatch(clearDBCart()).unwrap();
        } catch (err) {
          console.error(err);
        }
      } else {
        dispatch(clearLocalCart());
      }
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto py-40 px-4 text-center">
        <div className="glass-panel p-10 rounded-3xl space-y-6 animate-fade-in">
          <div className="inline-flex p-4 bg-dark-900 border border-dark-800 text-dark-500 rounded-2xl">
            <ShoppingBag size={32} />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider">Your Cart is Empty</h3>
            <p className="text-xs text-dark-400">
              Browse our catalog of premium products and add some items to your cart!
            </p>
          </div>
          <Link to="/products" className="block">
            <Button variant="primary" fullWidth>Browse Catalog</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-28 sm:px-6 lg:px-8">
      
      {/* Title */}
      <div className="border-b border-dark-900 pb-8 mb-12">
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Your Shopping Cart</h1>
        <p className="text-xs text-dark-400">You have {totalQuantity} items in your bag</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        
        {/* Left: Cart Items Table List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel rounded-3xl overflow-hidden border-dark-800/80">
            <div className="p-6 border-b border-dark-800 flex justify-between items-center">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">Selected Items</h3>
              <button
                onClick={handleClear}
                className="text-xs font-semibold text-red-400 hover:text-red-300 transition-colors flex items-center space-x-1"
              >
                <Trash2 size={14} />
                <span>Clear All</span>
              </button>
            </div>

            <div className="divide-y divide-dark-900">
              {cartItems.map((item) => (
                <div key={item.productId} className="p-6 flex flex-col sm:flex-row items-center sm:justify-between gap-6">
                  
                  {/* Thumbnail & Description */}
                  <div className="flex items-center space-x-4 flex-grow w-full sm:w-auto">
                    <img
                      src={item.Product?.imageUrl}
                      alt={item.Product?.name}
                      className="h-16 w-16 object-cover rounded-xl bg-dark-950 border border-dark-800/40"
                    />
                    <div className="space-y-0.5">
                      <span className="text-[9px] font-extrabold uppercase tracking-wider text-dark-500">
                        {item.Product?.category}
                      </span>
                      <h4 className="text-sm font-bold text-white line-clamp-1">
                        {item.Product?.name}
                      </h4>
                      <p className="text-xs font-semibold text-dark-400">
                        ${Number(item.Product?.price).toFixed(2)} each
                      </p>
                    </div>
                  </div>

                  {/* Quantity and Line Total Controls */}
                  <div className="flex items-center justify-between sm:justify-end gap-8 w-full sm:w-auto border-t sm:border-transparent pt-4 sm:pt-0">
                    
                    <div className="flex items-center bg-dark-950 border border-dark-800 rounded-lg overflow-hidden">
                      <button
                        onClick={() => handleQtyChange(item.productId, item.quantity, item.quantity - 1)}
                        className="px-2.5 py-1.5 hover:bg-dark-800 text-dark-400 hover:text-white transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-4 text-xs font-bold text-white">{item.quantity}</span>
                      <button
                        onClick={() => handleQtyChange(item.productId, item.quantity, item.quantity + 1)}
                        className="px-2.5 py-1.5 hover:bg-dark-800 text-dark-400 hover:text-white transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <div className="text-right flex flex-col justify-center min-w-[70px]">
                      <span className="text-sm font-bold text-white">
                        ${(Number(item.Product?.price) * item.quantity).toFixed(2)}
                      </span>
                    </div>

                    <button
                      onClick={() => handleRemove(item.productId)}
                      className="p-2 bg-dark-950 hover:bg-red-950/20 border border-dark-850 hover:border-red-500/20 text-dark-500 hover:text-red-400 rounded-xl transition-all"
                    >
                      <Trash2 size={14} />
                    </button>

                  </div>

                </div>
              ))}
            </div>

          </div>

          <Link
            to="/products"
            className="inline-flex items-center space-x-2 text-xs font-bold text-primary-400 hover:text-primary-300 transition-colors pl-2"
          >
            <ChevronLeft size={14} />
            <span>Continue Shopping</span>
          </Link>
        </div>

        {/* Right: Cart Summary card */}
        <div className="lg:col-span-1">
          <div className="glass-panel rounded-3xl p-6 space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-dark-800/80 pb-4">
              Order Summary
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex justify-between text-dark-400">
                <span>Total Items</span>
                <span className="font-semibold text-white">{totalQuantity}</span>
              </div>
              <div className="flex justify-between text-dark-400">
                <span>Shipping</span>
                <span className="font-semibold text-secondary-400 uppercase tracking-wider">Free</span>
              </div>
              <div className="border-t border-dark-900 pt-4 flex justify-between items-end">
                <span className="text-sm font-bold text-white">Estimated Total</span>
                <span className="text-xl font-extrabold text-white tracking-tight">
                  ${Number(totalAmount).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => navigate(isAuthenticated ? '/checkout' : '/login?redirect=checkout')}
                className="w-full inline-flex items-center justify-center font-bold text-sm bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white rounded-xl py-3.5 shadow-lg shadow-primary-900/20 transition-all transform active:scale-[0.98] space-x-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} />
              </button>
            </div>

            {!isAuthenticated && (
              <p className="text-[10px] text-center text-dark-500 italic mt-4">
                You will be prompted to log in or register before completing checkout
              </p>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};

export default Cart;
export { Cart };
