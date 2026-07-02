import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockLocalDb } from '../utils/mockData.js';

// Load cart state from local storage
const savedCartItems = localStorage.getItem('aura_cart') ? JSON.parse(localStorage.getItem('aura_cart')) : [];
const savedCoupon = localStorage.getItem('aura_coupon') ? JSON.parse(localStorage.getItem('aura_coupon')) : null;
const savedShipping = localStorage.getItem('aura_shipping') ? JSON.parse(localStorage.getItem('aura_shipping')) : null;

// Async Thunks
export const applyCouponCode = createAsyncThunk(
  'cart/applyCoupon',
  async (couponCode, { getState, rejectWithValue }) => {
    const itemsPrice = getState().cart.itemsPrice;
    const token = getState().auth.token;
    try {
      const response = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ code: couponCode, cartAmount: itemsPrice })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Coupon invalid');
      return data.coupon;
    } catch (error) {
      try {
        const cp = mockLocalDb.validateCoupon(couponCode, itemsPrice);
        return cp;
      } catch (mockErr) {
        return rejectWithValue(mockErr.message || error.message);
      }
    }
  }
);

export const submitOrder = createAsyncThunk(
  'cart/submitOrder',
  async (orderData, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Order failed');
      return data.order;
    } catch (error) {
      try {
        const userId = getState().auth.user._id;
        const newOrder = mockLocalDb.createOrder(userId, orderData);
        return newOrder;
      } catch (mockErr) {
        return rejectWithValue(error.message);
      }
    }
  }
);

// Helpers to compute totals
const calculateTotals = (state) => {
  state.itemsPrice = state.cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  
  // Free shipping on luxury orders over $250, otherwise $15
  state.shippingPrice = state.itemsPrice > 250 || state.itemsPrice === 0 ? 0 : 15;
  
  // 8% tax rate
  state.taxPrice = parseFloat((state.itemsPrice * 0.08).toFixed(2));
  
  // Promo code discounts
  let discount = 0;
  if (state.coupon) {
    if (state.coupon.discountType === 'percentage') {
      discount = (state.itemsPrice * state.coupon.discountAmount) / 100;
    } else {
      discount = state.coupon.discountAmount;
    }
  }
  state.discountAmount = parseFloat(discount.toFixed(2));

  const total = state.itemsPrice + state.shippingPrice + state.taxPrice - state.discountAmount;
  state.totalPrice = parseFloat(Math.max(0, total).toFixed(2));

  // Sync to localStorage
  localStorage.setItem('aura_cart', JSON.stringify(state.cartItems));
  if (state.coupon) {
    localStorage.setItem('aura_coupon', JSON.stringify(state.coupon));
  } else {
    localStorage.removeItem('aura_coupon');
  }
};

const initialState = {
  cartItems: savedCartItems,
  coupon: savedCoupon,
  shippingAddress: savedShipping,
  itemsPrice: 0,
  shippingPrice: 0,
  taxPrice: 0,
  discountAmount: 0,
  totalPrice: 0,
  orderSuccess: null,
  loading: false,
  error: null
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity, color, size, price, name, image } = action.payload;
      // Unique item in cart is product + color + size combination
      const existItem = state.cartItems.find(
        x => x.product === product && x.color === color && x.size === size
      );

      if (existItem) {
        existItem.quantity += quantity;
      } else {
        state.cartItems.push({ product, quantity, color, size, price, name, image });
      }
      calculateTotals(state);
    },
    updateQuantity: (state, action) => {
      const { product, color, size, quantity } = action.payload;
      const existItem = state.cartItems.find(
        x => x.product === product && x.color === color && x.size === size
      );
      if (existItem) {
        existItem.quantity = Math.max(1, quantity);
      }
      calculateTotals(state);
    },
    removeFromCart: (state, action) => {
      const { product, color, size } = action.payload;
      state.cartItems = state.cartItems.filter(
        x => !(x.product === product && x.color === color && x.size === size)
      );
      calculateTotals(state);
    },
    saveShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
      localStorage.setItem('aura_shipping', JSON.stringify(action.payload));
    },
    removeCoupon: (state) => {
      state.coupon = null;
      calculateTotals(state);
    },
    resetCart: (state) => {
      state.cartItems = [];
      state.coupon = null;
      state.shippingAddress = null;
      state.itemsPrice = 0;
      state.shippingPrice = 0;
      state.taxPrice = 0;
      state.discountAmount = 0;
      state.totalPrice = 0;
      state.orderSuccess = null;
      localStorage.removeItem('aura_cart');
      localStorage.removeItem('aura_coupon');
      localStorage.removeItem('aura_shipping');
    },
    clearOrderSuccess: (state) => {
      state.orderSuccess = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Apply coupon
      .addCase(applyCouponCode.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(applyCouponCode.fulfilled, (state, action) => {
        state.loading = false;
        state.coupon = action.payload;
        calculateTotals(state);
      })
      .addCase(applyCouponCode.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Submit order
      .addCase(submitOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(submitOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.orderSuccess = action.payload;
        // Clean cart after purchase
        state.cartItems = [];
        state.coupon = null;
        state.itemsPrice = 0;
        state.shippingPrice = 0;
        state.taxPrice = 0;
        state.discountAmount = 0;
        state.totalPrice = 0;
        localStorage.removeItem('aura_cart');
        localStorage.removeItem('aura_coupon');
      })
      .addCase(submitOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

// Run calculation immediately on slice import to populate initial values
initialState.cartItems = savedCartItems;
initialState.coupon = savedCoupon;

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  saveShippingAddress,
  removeCoupon,
  resetCart,
  clearOrderSuccess
} = cartSlice.actions;

export default cartSlice.reducer;
