/**
 * @file store.js
 * @description Configures the global Redux Toolkit store combining all application feature slices
 */

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import cartReducer from './slices/cartSlice';
import productReducer from './slices/productSlice';
import orderReducer from './slices/orderSlice';

/**
 * Configure global store
 */
export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    products: productReducer,
    orders: orderReducer
  },
  devTools: process.env.NODE_ENV !== 'production'
});

export default store;
