/**
 * @file navbar.jsx
 * @description Application header with dynamic responsive routes, cart totals, and profile interactions
 */

import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logoutUser } from '../../redux/slices/authSlice';
import { clearLocalCart } from '../../redux/slices/cartSlice';
import { ShoppingBag, User, LogOut, LayoutDashboard, Menu, X, Receipt } from 'lucide-react';
import { Button } from './button';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { totalQuantity } = useSelector((state) => state.cart);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    dispatch(clearLocalCart());
    setMobileMenuOpen(false);
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="glass-navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-extrabold tracking-tight text-white font-sans flex items-center">
              Luxe<span className="text-gradient">Cart</span>
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/products"
              className={`text-sm font-semibold tracking-wide transition-colors ${
                isActive('/products') ? 'text-primary-400' : 'text-dark-300 hover:text-white'
              }`}
            >
              Shop Catalog
            </Link>

            {isAuthenticated && (
              <Link
                to="/orders"
                className={`text-sm font-semibold tracking-wide transition-colors flex items-center space-x-1.5 ${
                  isActive('/orders') ? 'text-primary-400' : 'text-dark-300 hover:text-white'
                }`}
              >
                <Receipt size={16} />
                <span>My Orders</span>
              </Link>
            )}

            {isAuthenticated && user?.role === 'admin' && (
              <Link
                to="/admin"
                className="text-xs font-semibold tracking-wider uppercase bg-primary-900/60 border border-primary-500/20 px-3 py-1.5 rounded-lg text-primary-400 hover:bg-primary-900/80 hover:text-white transition-all flex items-center space-x-1.5"
              >
                <LayoutDashboard size={14} />
                <span>Admin Panel</span>
              </Link>
            )}
          </div>

          {/* Actions & Profiles */}
          <div className="hidden md:flex items-center space-x-5">
            {/* Cart Icon */}
            <Link
              to="/cart"
              className="relative p-2.5 bg-dark-900/40 border border-dark-800 rounded-xl hover:bg-dark-800 text-dark-300 hover:text-white transition-all duration-200"
            >
              <ShoppingBag size={20} />
              {totalQuantity > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-primary-600 to-primary-500 text-white text-[10px] font-extrabold h-5 w-5 rounded-full flex items-center justify-center shadow-lg shadow-primary-900/40 scale-100 animate-pulse">
                  {totalQuantity}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center space-x-4 border-l border-dark-800 pl-5">
                <div className="flex flex-col text-right">
                  <span className="text-xs font-semibold text-white">{user?.name}</span>
                  <span className="text-[10px] text-dark-500 capitalize">{user?.role}</span>
                </div>

                <button
                  onClick={handleLogout}
                  className="p-2.5 bg-dark-900/40 border border-dark-800/80 hover:border-red-500/30 hover:bg-red-950/20 text-dark-400 hover:text-red-400 rounded-xl transition-all duration-200"
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3 border-l border-dark-800 pl-5">
                <Link to="/login">
                  <Button variant="outline" size="sm">
                    Log In
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="primary" size="sm">
                    Register
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Buttons */}
          <div className="flex md:hidden items-center space-x-4">
            <Link
              to="/cart"
              className="relative p-2 bg-dark-900 border border-dark-800 rounded-xl text-dark-300"
            >
              <ShoppingBag size={18} />
              {totalQuantity > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-primary-500 text-white text-[9px] font-bold h-4.5 w-4.5 rounded-full flex items-center justify-center">
                  {totalQuantity}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-dark-900 border border-dark-800 rounded-xl text-dark-300 hover:text-white focus:outline-none"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-dark-800 bg-dark-950/95 backdrop-blur-xl animate-fade-in">
          <div className="px-4 pt-4 pb-6 space-y-4">
            <Link
              to="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-semibold py-2 text-dark-300 hover:text-white"
            >
              Shop Catalog
            </Link>

            {isAuthenticated && (
              <Link
                to="/orders"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-semibold py-2 text-dark-300 hover:text-white"
              >
                My Orders
              </Link>
            )}

            {isAuthenticated && user?.role === 'admin' && (
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-semibold py-2 text-primary-400"
              >
                Admin Panel
              </Link>
            )}

            {isAuthenticated ? (
              <div className="pt-4 border-t border-dark-800 space-y-3">
                <div className="flex items-center space-x-3 px-2">
                  <div className="bg-primary-900/60 p-2 rounded-xl text-primary-400">
                    <User size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{user?.name}</p>
                    <p className="text-xs text-dark-500">{user?.email}</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  fullWidth
                  onClick={handleLogout}
                  className="flex items-center justify-center space-x-2 text-red-400 hover:text-red-300"
                >
                  <LogOut size={16} />
                  <span>Log Out</span>
                </Button>
              </div>
            ) : (
              <div className="pt-4 border-t border-dark-800 flex flex-col space-y-2">
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" fullWidth>Log In</Button>
                </Link>
                <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="primary" fullWidth>Register</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
export { Navbar };
