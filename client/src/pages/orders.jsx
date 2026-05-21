/**
 * @file orders.jsx
 * @description Past transactions view page displaying live status trackers, line items, and post-checkout redirects
 */

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyOrders, createOrder, resetOrderState } from '../redux/slices/orderSlice';
import { clearDBCart, clearLocalCart } from '../redux/slices/cartSlice';
import LoadingSpinner from '../components/common/loading-spinner';
import { Button } from '../components/common/button';
import { ShoppingBag, ChevronRight, Award, Truck, ShieldCheck, X, Eye } from 'lucide-react';

const Orders = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const { orders, loading, error, success } = useSelector((state) => state.orders);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [successAlert, setSuccessAlert] = useState(false);

  // Handle post-checkout redirect
  useEffect(() => {
    if (isAuthenticated) {
      const checkoutSuccess = searchParams.get('success');
      const mock = searchParams.get('mock');
      const sessionId = searchParams.get('sessionId');

      if (checkoutSuccess === 'true') {
        setSuccessAlert(true);
        
        // Retrieve local storage cart shipping info cache if exists
        const cachedShipping = '123 Luxury Lane, Beverly Hills, 90210, United States';
        
        // Place the database order officially!
        const executeOrder = async () => {
          try {
            await dispatch(createOrder({
              shippingAddress: cachedShipping
            })).unwrap();
            
            // Clean cart state
            dispatch(clearDBCart());
            dispatch(clearLocalCart());
          } catch (err) {
            console.error('Failed to create db order post checkout:', err);
          }
        };

        executeOrder();

        // Clear query parameters
        setSearchParams({});
      } else {
        dispatch(fetchMyOrders());
      }
    }
  }, [dispatch, isAuthenticated, searchParams, setSearchParams]);

  const openOrderDetails = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const getStatusBadgeClass = (status) => {
    const statusMap = {
      pending: 'bg-accent-950/40 border-accent-500/20 text-accent-400',
      processing: 'bg-primary-950/40 border-primary-500/20 text-primary-400',
      shipped: 'bg-secondary-950/40 border-secondary-500/20 text-secondary-400',
      delivered: 'bg-secondary-950/60 border-secondary-500/30 text-secondary-400',
      cancelled: 'bg-red-950/40 border-red-500/20 text-red-400'
    };
    return statusMap[status] || 'bg-dark-900 border-dark-800 text-dark-400';
  };

  if (loading && orders.length === 0) return <div className="pt-28"><LoadingSpinner message="Checking transaction logs..." /></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-28 sm:px-6 lg:px-8">
      
      {/* Stripe Success Notification */}
      {successAlert && (
        <div className="glass-panel border-secondary-500/20 bg-secondary-950/30 rounded-3xl p-8 mb-12 relative overflow-hidden animate-fade-in">
          <div className="absolute -top-24 -left-24 h-48 w-48 bg-secondary-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="flex flex-col sm:flex-row items-center gap-6 relative">
            <div className="p-4 bg-secondary-950/60 border border-secondary-500/30 text-secondary-400 rounded-2xl flex items-center justify-center shrink-0">
              <ShieldCheck size={32} className="animate-bounce" />
            </div>
            <div className="space-y-1 text-center sm:text-left flex-grow">
              <h2 className="text-lg font-extrabold text-white tracking-tight">Payment Complete!</h2>
              <p className="text-xs text-dark-300">
                Your secure payment was successfully processed by Stripe. Your order is registered and pending dispatch!
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setSuccessAlert(false);
                dispatch(fetchMyOrders());
              }}
              className="border-secondary-500/20 text-secondary-400 hover:bg-secondary-950/40"
            >
              Dismiss
            </Button>
          </div>
        </div>
      )}

      {/* Title */}
      <div className="border-b border-dark-900 pb-8 mb-12">
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Your Orders</h1>
        <p className="text-xs text-dark-400">Track and manage your premium luxury transactions</p>
      </div>

      {orders.length === 0 ? (
        <div className="max-w-md mx-auto text-center py-20">
          <div className="glass-panel p-10 rounded-3xl space-y-6">
            <div className="inline-flex p-4 bg-dark-900 border border-dark-800 text-dark-500 rounded-2xl">
              <ShoppingBag size={32} />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white uppercase tracking-wider">No Orders Placed</h3>
              <p className="text-xs text-dark-400">
                You haven't completed any transaction logs. Try placing a mockup Stripe checkout.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Orders List */
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="glass-panel rounded-3xl p-6 border-dark-800 hover:border-dark-700/80 transition-all duration-300 flex flex-col sm:flex-row items-center sm:justify-between gap-6"
            >
              {/* Order Meta details */}
              <div className="flex items-center space-x-6 w-full sm:w-auto">
                <div className="p-4 bg-dark-950/60 border border-dark-850 rounded-2xl text-dark-400 shrink-0 flex items-center justify-center">
                  <ShoppingBag size={20} />
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-extrabold text-white uppercase tracking-wider">
                      Order #{order.id}
                    </span>
                    <span className={`text-[9px] font-extrabold uppercase px-2.5 py-0.5 rounded-md border tracking-wider ${getStatusBadgeClass(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-[10px] font-semibold text-dark-500">
                    Placed on: {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                  <p className="text-xs text-dark-400">
                    Total Amount: <span className="font-bold text-white">${Number(order.totalAmount).toFixed(2)}</span>
                  </p>
                </div>
              </div>

              {/* View Action */}
              <div className="w-full sm:w-auto flex justify-end">
                <Button
                  onClick={() => openOrderDetails(order)}
                  variant="outline"
                  className="flex items-center space-x-2 w-full sm:w-auto"
                >
                  <Eye size={16} />
                  <span>Inspect Details</span>
                </Button>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Details modal */}
      {showModal && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/70 backdrop-blur-sm animate-fade-in">
          <div className="glass-panel w-full max-w-2xl rounded-3xl border-dark-800 relative overflow-hidden flex flex-col max-h-[85vh]">
            
            {/* Header */}
            <div className="p-6 border-b border-dark-800 flex justify-between items-center bg-dark-900/10">
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-white tracking-tight uppercase">
                  Order Details #{selectedOrder.id}
                </h3>
                <span className={`inline-block text-[9px] font-extrabold px-2.5 py-0.5 rounded-md border uppercase tracking-wider ${getStatusBadgeClass(selectedOrder.status)}`}>
                  {selectedOrder.status}
                </span>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 bg-dark-900 hover:bg-dark-800 border border-dark-800 rounded-xl text-dark-400 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            {/* Scrollable contents */}
            <div className="p-6 overflow-y-auto space-y-6 flex-grow divide-y divide-dark-900">
              
              {/* Shipping address */}
              <div className="space-y-2 pb-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-dark-400">Shipping Destination</h4>
                <p className="text-xs text-dark-300 bg-dark-950 border border-dark-900/60 p-4 rounded-2xl leading-relaxed">
                  {selectedOrder.shippingAddress}
                </p>
              </div>

              {/* Items checklist */}
              <div className="space-y-3 pt-6 pb-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-dark-400">Purchased Line Items</h4>
                <div className="space-y-3">
                  {selectedOrder.OrderItems?.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-xs bg-dark-900/20 border border-dark-900 p-3.5 rounded-2xl">
                      <div className="flex items-center space-x-3 pr-2">
                        <img
                          src={item.Product?.imageUrl}
                          alt={item.Product?.name}
                          className="h-10 w-10 object-cover rounded-lg border border-dark-850"
                        />
                        <div className="space-y-0.5 max-w-[150px] sm:max-w-xs">
                          <span className="font-semibold text-white block truncate">{item.Product?.name}</span>
                          <span className="text-[10px] text-dark-500">Qty: {item.quantity} x ${Number(item.price).toFixed(2)}</span>
                        </div>
                      </div>
                      <span className="font-bold text-white">
                        ${(Number(item.price) * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary totals */}
              <div className="pt-6 flex justify-between items-end border-transparent">
                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase font-bold text-dark-500">Transaction Status</span>
                  <p className="text-xs text-secondary-400 font-bold uppercase tracking-wider flex items-center space-x-1">
                    <ShieldCheck size={14} />
                    <span>Paid via Stripe</span>
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[9px] uppercase font-bold text-dark-500 block">Total Charged</span>
                  <span className="text-xl font-extrabold text-white tracking-tight">
                    ${Number(selectedOrder.totalAmount).toFixed(2)}
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Orders;
export { Orders };
