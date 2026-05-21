/**
 * @file register.jsx
 * @description Account creation registration portal featuring a sleek responsive glassmorphic layout
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, clearAuthError } from '../redux/slices/authSlice';
import { Input } from '../components/common/input';
import { Button } from '../components/common/button';
import { UserPlus } from 'lucide-react';

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthenticated, error, loading } = useSelector((state) => state.auth);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    dispatch(clearAuthError());
    setFormError('');
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!name || !email || !password || !confirmPassword) {
      return setFormError('All fields are required');
    }

    if (password.length < 6) {
      return setFormError('Password must be at least 6 characters long');
    }

    if (password !== confirmPassword) {
      return setFormError('Passwords do not match');
    }

    const resultAction = await dispatch(registerUser({ name, email, password }));
    if (registerUser.fulfilled.match(resultAction)) {
      navigate('/');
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
            <UserPlus size={24} />
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Create Account</h2>
          <p className="text-xs text-dark-400 mt-1">Get started with our premium shopping portal</p>
        </div>

        {/* Form */}
        <form className="space-y-4 relative" onSubmit={handleSubmit}>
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
            label="Full Name"
            type="text"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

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
            placeholder="•••••••• (Min 6 chars)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <div className="pt-2">
            <Button
              type="submit"
              isLoading={loading}
              fullWidth
            >
              Register
            </Button>
          </div>
        </form>

        <div className="text-center text-xs text-dark-400 pt-4 border-t border-dark-900/60 relative">
          <span>Already have an account? </span>
          <Link to="/login" className="font-semibold text-primary-400 hover:text-primary-300 transition-colors">
            Sign In Here
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Register;
export { Register };
