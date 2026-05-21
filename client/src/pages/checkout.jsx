/**
 * @file checkout.jsx
 * @description Stripe billing details collection and checkout session trigger portal
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createCheckoutSession, resetOrderState } from '../redux/slices/orderSlice';
import { Input } from '../components/common/input';
import { Button } from '../components/common/button';
import { ChevronLeft, CreditCard, ShieldCheck } from 'lucide-react';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { cartItems, totalAmount, totalQuantity } = useSelector((state) => state.cart);
  const { checkoutSession, loading, error } = useSelector((state) => state.orders);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    // Auth guard
    if (!isAuthenticated) {
      navigate('/login?redirect=checkout');
    }
    
    // Cart guard
    if (cartItems.length === 0) {
      navigate('/cart');
    }

    return () => {
      dispatch(resetOrderState());
    };
  }, [isAuthenticated, cartItems, navigate, dispatch]);

  useEffect(() => {
    // If Stripe session is generated successfully, redirect user immediately!
    if (checkoutSession && checkoutSession.url) {
      window.location.href = checkoutSession.url;
    }
  }, [checkoutSession]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!address || !city || !postalCode || !country) {
      return setFormError('All fields are required');
    }

    const fullShippingAddress = `${address}, ${city}, ${postalCode}, ${country}`;

    // Dispatch the Stripe checkout session creator thunk!
    dispatch(createCheckoutSession({ shippingAddress: fullShippingAddress }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-28 sm:px-6 lg:px-8">
      
      {/* Back link */}
      <Link
        to="/cart"
        className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-dark-400 hover:text-white transition-colors mb-12"
      >
        <ChevronLeft size={16} />
        <span>Return to Cart</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        
        {/* Left: Billing Form */}
        <div className="lg:col-span-2">
          <div className="glass-panel rounded-3xl p-8 relative overflow-hidden animate-fade-in">
            <div className="absolute -top-24 -left-24 h-48 w-48 bg-primary-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center space-x-3 mb-8">
              <div className="p-3 bg-primary-950/40 border border-primary-500/20 text-primary-400 rounded-2xl">
                <CreditCard size={20} />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-white tracking-tight">Shipping Information</h2>
                <p className="text-xs text-dark-400">Where should we deliver your luxury parcel?</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 relative">
              {formError && (
                <div className="p-3 bg-red-950/40 border border-red-500/20 text-red-400 rounded-xl text-xs font-semibold text-center">
                  {formError}
                </div>
              )}

              {error && (
                <div className="p-3 bg-red-950/40 border border-red-500/20 text-red-400 rounded-xl text-xs font-semibold text-center">
                  {error}
                </div>
              )}

              <Input
                label="Street Address"
                placeholder="123 Luxury Lane"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  label="City"
                  placeholder="Beverly Hills"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="sm:col-span-1"
                />
                <Input
                  label="Postal Code"
                  placeholder="90210"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="sm:col-span-1"
                />
                <Input
                  label="Country"
                  placeholder="United States"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="sm:col-span-1"
                />
              </div>

              <div className="pt-4 border-t border-dark-900 flex items-center justify-between text-xs text-dark-500">
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck size={16} className="text-secondary-400" />
                  <span>Secure 256-bit Stripe transaction</span>
                </div>
                <span>SSL Encrypted</span>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  isLoading={loading}
                  size="lg"
                  fullWidth
                >
                  Proceed to Secure Payment
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Right: Checkout summary list */}
        <div className="lg:col-span-1">
          <div className="glass-panel rounded-3xl p-6 space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-dark-800/80 pb-4">
              Your Order
            </h3>

            <div className="divide-y divide-dark-900 max-h-60 overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div key={item.productId} className="py-4 flex justify-between items-center text-xs">
                  <div className="flex items-center space-x-3 pr-2">
                    <img
                      src={item.Product?.imageUrl}
                      alt={item.Product?.name}
                      className="h-10 w-10 object-cover rounded-lg border border-dark-850"
                    />
                    <div className="space-y-0.5 max-w-[120px]">
                      <span className="font-semibold text-white block truncate">{item.Product?.name}</span>
                      <span className="text-[10px] text-dark-500">Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <span className="font-semibold text-white">
                    ${(Number(item.Product?.price) * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-dark-800/80 pt-4 space-y-3 text-xs">
              <div className="flex justify-between text-dark-400">
                <span>Items Subtotal</span>
                <span className="font-semibold text-white">${Number(totalAmount).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-dark-400">
                <span>Shipping Fee</span>
                <span className="font-semibold text-secondary-400 tracking-wider uppercase">Free</span>
              </div>
              <div className="border-t border-dark-900 pt-4 flex justify-between items-end">
                <span className="text-sm font-bold text-white">Grand Total</span>
                <span className="text-xl font-extrabold text-white tracking-tight">
                  ${Number(totalAmount).toFixed(2)}
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};

export default Checkout;
export { Checkout };
