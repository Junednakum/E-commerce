/**
 * @file login.jsx
 * @description Sign-in credentials portal featuring a sleek responsive glassmorphic layout
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, clearAuthError } from '../redux/slices/authSlice';
import { Input } from '../components/common/input';
import { Button } from '../components/common/button';
import { LogIn } from 'lucide-react';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { isAuthenticated, error, loading } = useSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');

  // Destination path (defaults to home or previous route before auth lock)
  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    // Clear errors on load
    dispatch(clearAuthError());
    setFormError('');
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!email || !password) {
      return setFormError('All fields are required');
    }

    const resultAction = await dispatch(loginUser({ email, password }));
    if (loginUser.fulfilled.match(resultAction)) {
      navigate(from, { replace: true });
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center py-24 px-4 sm:px-6 lg:px-8">
      <div className="glass-panel max-w-md w-full rounded-3xl p-8 space-y-8 relative overflow-hidden animate-fade-in">
        
        {/* Visual Gradients */}
        <div className="absolute -top-24 -left-24 h-48 w-48 bg-primary-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 h-48 w-48 bg-secondary-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center relative">
          <div className="inline-flex p-3.5 bg-primary-950/40 border border-primary-500/20 text-primary-400 rounded-2xl mb-4">
            <LogIn size={24} />
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Welcome Back</h2>
          <p className="text-xs text-dark-400 mt-1">Sign in to resume premium shopping</p>
        </div>

        {/* Form */}
        <form className="space-y-5 relative" onSubmit={handleSubmit}>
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
            label="Email Address"
            type="email"
            placeholder="name@domain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="pt-2">
            <Button
              type="submit"
              isLoading={loading}
              fullWidth
            >
              Sign In
            </Button>
          </div>
        </form>

        <div className="text-center text-xs text-dark-400 pt-4 border-t border-dark-900/60 relative">
          <span>Don't have an account? </span>
          <Link to="/register" className="font-semibold text-primary-400 hover:text-primary-300 transition-colors">
            Register Here
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Login;
export { Login };
