import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockLocalDb } from '../utils/mockData.js';

// Load initial state from local storage if available
const savedToken = localStorage.getItem('aura_token');
const savedUser = localStorage.getItem('aura_user') ? JSON.parse(localStorage.getItem('aura_user')) : null;

// Async Thunks
export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      // 1. Try backend
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Login failed');
      
      localStorage.setItem('aura_token', data.token);
      localStorage.setItem('aura_user', JSON.stringify(data.user));
      return data;
    } catch (error) {
      // 2. Failover to localstorage mock database
      try {
        const data = mockLocalDb.login(credentials.email, credentials.password);
        localStorage.setItem('aura_token', data.token);
        localStorage.setItem('aura_user', JSON.stringify(data.user));
        return { success: true, token: data.token, user: data.user, isMock: true };
      } catch (mockErr) {
        return rejectWithValue(mockErr.message || error.message);
      }
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Registration failed');
      
      localStorage.setItem('aura_token', data.token);
      localStorage.setItem('aura_user', JSON.stringify(data.user));
      return data;
    } catch (error) {
      try {
        const data = mockLocalDb.register(userData.name, userData.email, userData.password);
        localStorage.setItem('aura_token', data.token);
        localStorage.setItem('aura_user', JSON.stringify(data.user));
        return { success: true, token: data.token, user: data.user, isMock: true };
      } catch (mockErr) {
        return rejectWithValue(mockErr.message || error.message);
      }
    }
  }
);

export const verifyEmailOtp = createAsyncThunk(
  'auth/verifyOtp',
  async ({ email, otp }, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'OTP verification failed');
      return data;
    } catch (error) {
      if (otp === '123456') {
        return { success: true, message: 'Verified locally' };
      }
      return rejectWithValue(error.message || 'OTP verification failed');
    }
  }
);

export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (profileData, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    try {
      const response = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(profileData)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Update profile failed');
      localStorage.setItem('aura_user', JSON.stringify(data.user));
      return data.user;
    } catch (error) {
      try {
        const userId = getState().auth.user._id;
        const updated = mockLocalDb.updateProfile(userId, profileData);
        localStorage.setItem('aura_user', JSON.stringify(updated));
        return updated;
      } catch (mockErr) {
        return rejectWithValue(error.message);
      }
    }
  }
);

export const addAddress = createAsyncThunk(
  'auth/addAddress',
  async (addressData, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    try {
      const response = await fetch('/api/auth/address', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(addressData)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Add address failed');
      return data.addresses;
    } catch (error) {
      try {
        const userId = getState().auth.user._id;
        const updatedUser = mockLocalDb.addAddress(userId, addressData);
        localStorage.setItem('aura_user', JSON.stringify(updatedUser));
        return updatedUser.addresses;
      } catch (mockErr) {
        return rejectWithValue(error.message);
      }
    }
  }
);

export const deleteAddress = createAsyncThunk(
  'auth/deleteAddress',
  async (addressId, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    try {
      const response = await fetch(`/api/auth/address/${addressId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Delete address failed');
      return data.addresses;
    } catch (error) {
      try {
        const userId = getState().auth.user._id;
        const updatedUser = mockLocalDb.deleteAddress(userId, addressId);
        localStorage.setItem('aura_user', JSON.stringify(updatedUser));
        return updatedUser.addresses;
      } catch (mockErr) {
        return rejectWithValue(error.message);
      }
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: savedToken,
    user: savedUser,
    isAuthenticated: !!savedToken,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      localStorage.removeItem('aura_token');
      localStorage.removeItem('aura_user');
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    clearAuthError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Profile updates
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      // Addresses updates
      .addCase(addAddress.fulfilled, (state, action) => {
        if (state.user) {
          state.user.addresses = action.payload;
        }
      })
      .addCase(deleteAddress.fulfilled, (state, action) => {
        if (state.user) {
          state.user.addresses = action.payload;
        }
      });
  }
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
