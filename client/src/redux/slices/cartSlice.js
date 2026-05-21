/**
 * @file cartSlice.js
 * @description Redux Toolkit slice for managing cart items, calculating totals, and syncing with the MySQL database
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

// Hydrate cart from localStorage for guest/offline sessions
const cachedCart = localStorage.getItem('cartItems') 
  ? JSON.parse(localStorage.getItem('cartItems')) 
  : [];

const initialState = {
  cartItems: cachedCart,
  loading: false,
  error: null,
  totalQuantity: cachedCart.reduce((sum, item) => sum + item.quantity, 0),
  totalAmount: cachedCart.reduce((sum, item) => sum + (Number(item.price || item.Product?.price) * item.quantity), 0)
};

// Helper: Calculate totals
const calculateTotals = (items) => {
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce((sum, item) => {
    const price = Number(item.price || item.Product?.price || 0);
    return sum + (price * item.quantity);
  }, 0);
  return { totalQuantity, totalAmount: parseFloat(totalAmount.toFixed(2)) };
};

// Async Thunks (DB-Sync Actions)
export const fetchDBCart = createAsyncThunk(
  'cart/fetchDBCart',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/cart');
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch cart');
    }
  }
);

export const addItemToDBCart = createAsyncThunk(
  'cart/addItem',
  async ({ productId, quantity }, { rejectWithValue }) => {
    try {
      const response = await api.post('/cart', { productId, quantity });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add item');
    }
  }
);

export const updateDBCartItem = createAsyncThunk(
  'cart/updateItem',
  async ({ productId, quantity }, { rejectWithValue }) => {
    try {
      const response = await api.put('/cart', { productId, quantity });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update item');
    }
  }
);

export const removeItemFromDBCart = createAsyncThunk(
  'cart/removeItem',
  async (productId, { rejectWithValue }) => {
    try {
      const response = await api.delete('/cart', { data: { productId } });
      return response.data.data; // contains the deleted productId
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to remove item');
    }
  }
);

export const clearDBCart = createAsyncThunk(
  'cart/clearCart',
  async (_, { rejectWithValue }) => {
    try {
      await api.delete('/cart/clear');
      return null;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to clear cart');
    }
  }
);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Guest/Local Cart Operations
    addToLocalCart: (state, action) => {
      const product = action.payload;
      const existingItem = state.cartItems.find(item => item.productId === product.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cartItems.push({
          productId: product.id,
          quantity: 1,
          price: product.price,
          Product: product
        });
      }
      
      const { totalQuantity, totalAmount } = calculateTotals(state.cartItems);
      state.totalQuantity = totalQuantity;
      state.totalAmount = totalAmount;
      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
    },
    updateLocalCartQty: (state, action) => {
      const { productId, quantity } = action.payload;
      const existingItem = state.cartItems.find(item => item.productId === productId);
      
      if (existingItem) {
        existingItem.quantity = Math.max(1, quantity);
      }

      const { totalQuantity, totalAmount } = calculateTotals(state.cartItems);
      state.totalQuantity = totalQuantity;
      state.totalAmount = totalAmount;
      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
    },
    removeFromLocalCart: (state, action) => {
      const productId = action.payload;
      state.cartItems = state.cartItems.filter(item => item.productId !== productId);
      
      const { totalQuantity, totalAmount } = calculateTotals(state.cartItems);
      state.totalQuantity = totalQuantity;
      state.totalAmount = totalAmount;
      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
    },
    clearLocalCart: (state) => {
      state.cartItems = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
      localStorage.removeItem('cartItems');
    }
  },
  extraReducers: (builder) => {
    builder
      // FETCH DB CART
      .addCase(fetchDBCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchDBCart.fulfilled, (state, action) => {
        state.loading = false;
        // Map database response to consistent format
        state.cartItems = action.payload.map(item => ({
          id: item.id,
          productId: item.productId,
          quantity: item.quantity,
          price: item.Product.price,
          Product: item.Product
        }));
        const { totalQuantity, totalAmount } = calculateTotals(state.cartItems);
        state.totalQuantity = totalQuantity;
        state.totalAmount = totalAmount;
        localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
      })
      .addCase(fetchDBCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ADD TO DB CART
      .addCase(addItemToDBCart.fulfilled, (state, action) => {
        const newItem = {
          id: action.payload.id,
          productId: action.payload.productId,
          quantity: action.payload.quantity,
          price: action.payload.Product.price,
          Product: action.payload.Product
        };
        const index = state.cartItems.findIndex(item => item.productId === newItem.productId);
        if (index >= 0) {
          state.cartItems[index] = newItem;
        } else {
          state.cartItems.push(newItem);
        }
        const { totalQuantity, totalAmount } = calculateTotals(state.cartItems);
        state.totalQuantity = totalQuantity;
        state.totalAmount = totalAmount;
        localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
      })

      // UPDATE DB CART ITEM
      .addCase(updateDBCartItem.fulfilled, (state, action) => {
        const updatedItem = {
          id: action.payload.id,
          productId: action.payload.productId,
          quantity: action.payload.quantity,
          price: action.payload.Product.price,
          Product: action.payload.Product
        };
        const index = state.cartItems.findIndex(item => item.productId === updatedItem.productId);
        if (index >= 0) {
          state.cartItems[index] = updatedItem;
        }
        const { totalQuantity, totalAmount } = calculateTotals(state.cartItems);
        state.totalQuantity = totalQuantity;
        state.totalAmount = totalAmount;
        localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
      })

      // REMOVE FROM DB CART
      .addCase(removeItemFromDBCart.fulfilled, (state, action) => {
        const deletedId = action.payload.productId;
        state.cartItems = state.cartItems.filter(item => item.productId !== deletedId);
        const { totalQuantity, totalAmount } = calculateTotals(state.cartItems);
        state.totalQuantity = totalQuantity;
        state.totalAmount = totalAmount;
        localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
      })

      // CLEAR DB CART
      .addCase(clearDBCart.fulfilled, (state) => {
        state.cartItems = [];
        state.totalQuantity = 0;
        state.totalAmount = 0;
        localStorage.removeItem('cartItems');
      });
  }
});

export const { 
  addToLocalCart, 
  updateLocalCartQty, 
  removeFromLocalCart, 
  clearLocalCart 
} = cartSlice.actions;

export default cartSlice.reducer;
