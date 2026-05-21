/**
 * @file App.jsx
 * @description Master app assembly managing navigation layout frame, routing definitions, and active token session hydration
 */

import React, { useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { refreshSession, logoutUser } from './redux/slices/authSlice';
import { clearLocalCart } from './redux/slices/cartSlice';

// Import Reusable layouts
import Navbar from './components/common/navbar';
import Footer from './components/common/footer';
import ProtectedRoute from './components/common/protected-route';

// Import Pages
import Home from './pages/home';
import ProductList from './pages/product-list';
import ProductDetail from './pages/product-detail';
import Cart from './pages/cart';
import Checkout from './pages/checkout';
import Orders from './pages/orders';
import Login from './pages/login';
import Register from './pages/register';
import AdminDashboard from './pages/admin-dashboard';

const App = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    // Proactively refresh active access token from httpOnly refresh token cookie on boot
    dispatch(refreshSession());

    // Listen for global session expiry events (triggered by Axios interceptors)
    const handleSessionExpired = () => {
      dispatch(logoutUser());
      dispatch(clearLocalCart());
      navigate('/login');
      alert('Your login session has expired. Please sign in again.');
    };

    window.addEventListener('session-expired', handleSessionExpired);
    return () => {
      window.removeEventListener('session-expired', handleSessionExpired);
    };
  }, [dispatch, navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-dark-950">
      
      {/* Navigation Header */}
      <Navbar />

      {/* Main Page Content Frame */}
      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Customer Routes */}
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />

          {/* Administrative Control Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Catch-all fallback redirect */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {/* Footer copyright */}
      <Footer />

    </div>
  );
};

export default App;
export { App };
