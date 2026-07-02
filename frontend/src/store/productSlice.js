import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockLocalDb } from '../utils/mockData.js';

// Async Thunks
export const fetchProducts = createAsyncThunk(
  'products/fetchAll',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const queryParams = new URLSearchParams();
      Object.keys(filters).forEach(key => {
        if (filters[key] !== undefined && filters[key] !== null && filters[key] !== '') {
          queryParams.append(key, filters[key]);
        }
      });

      const response = await fetch(`/api/products?${queryParams.toString()}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Fetch failed');
      return data;
    } catch (error) {
      // Fallback
      const products = mockLocalDb.getProducts(filters);
      return {
        success: true,
        products,
        total: products.length,
        isMock: true
      };
    }
  }
);

export const fetchProductDetails = createAsyncThunk(
  'products/fetchDetails',
  async (idOrSlug, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/products/${idOrSlug}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Fetch failed');
      return data;
    } catch (error) {
      // Fallback
      const data = mockLocalDb.getProduct(idOrSlug);
      if (!data) return rejectWithValue('Product not found in mock store');
      return {
        success: true,
        product: data.product,
        reviews: data.reviews,
        isMock: true
      };
    }
  }
);

export const fetchFiltersMeta = createAsyncThunk(
  'products/fetchFiltersMeta',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/products/filters/meta');
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Fetch failed');
      return data;
    } catch (error) {
      // Fallback: Scan local db
      const list = mockLocalDb.getProducts();
      let brands = [];
      let colors = new Set();
      let sizes = new Set();
      let minPrice = Infinity;
      let maxPrice = 0;

      list.forEach(p => {
        if (p.brand) brands.push(p.brand);
        if (p.price < minPrice) minPrice = p.price;
        if (p.price > maxPrice) maxPrice = p.price;
        if (p.variants) {
          if (p.variants.colors) p.variants.colors.forEach(c => colors.add(c));
          if (p.variants.sizes) p.variants.sizes.forEach(s => sizes.add(s));
        }
      });
      return {
        success: true,
        brands: [...new Set(brands)],
        colors: [...colors],
        sizes: [...sizes],
        minPrice: minPrice === Infinity ? 0 : minPrice,
        maxPrice
      };
    }
  }
);

export const addProductReview = createAsyncThunk(
  'products/addReview',
  async ({ productId, rating, comment }, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    try {
      const response = await fetch(`/api/products/${productId}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ rating, comment })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Add review failed');
      return data.review;
    } catch (error) {
      try {
        const userId = getState().auth.user._id;
        const name = getState().auth.user.name;
        const review = mockLocalDb.addProductReview(userId, name, productId, { rating, comment });
        return review;
      } catch (mockErr) {
        return rejectWithValue(mockErr.message || error.message);
      }
    }
  }
);

export const adminCreateProduct = createAsyncThunk(
  'products/adminCreate',
  async (productData, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(productData)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Create product failed');
      return data.product;
    } catch (error) {
      const newProd = mockLocalDb.createProduct(productData);
      return newProd;
    }
  }
);

export const adminUpdateProduct = createAsyncThunk(
  'products/adminUpdate',
  async ({ productId, productData }, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    try {
      const response = await fetch(`/api/products/${productId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(productData)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Update product failed');
      return data.product;
    } catch (error) {
      const updated = mockLocalDb.updateProduct(productId, productData);
      return updated;
    }
  }
);

export const adminDeleteProduct = createAsyncThunk(
  'products/adminDelete',
  async (productId, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    try {
      const response = await fetch(`/api/products/${productId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Delete product failed');
      return productId;
    } catch (error) {
      mockLocalDb.deleteProduct(productId);
      return productId;
    }
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    currentItem: null,
    currentReviews: [],
    filtersMeta: {
      brands: [],
      colors: [],
      sizes: [],
      minPrice: 0,
      maxPrice: 1000
    },
    loading: false,
    detailLoading: false,
    total: 0,
    error: null,
  },
  reducers: {
    clearCurrentItem: (state) => {
      state.currentItem = null;
      state.currentReviews = [];
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch list
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.products;
        state.total = action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to load products';
      })
      // Fetch details
      .addCase(fetchProductDetails.pending, (state) => {
        state.detailLoading = true;
        state.currentItem = null;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.detailLoading = false;
        state.currentItem = action.payload.product;
        state.currentReviews = action.payload.reviews || [];
      })
      .addCase(fetchProductDetails.rejected, (state, action) => {
        state.detailLoading = false;
        state.error = action.payload || 'Failed to load product details';
      })
      // Fetch filters meta
      .addCase(fetchFiltersMeta.fulfilled, (state, action) => {
        state.filtersMeta = {
          brands: action.payload.brands,
          colors: action.payload.colors,
          sizes: action.payload.sizes,
          minPrice: action.payload.minPrice,
          maxPrice: action.payload.maxPrice
        };
      })
      // Add Review
      .addCase(addProductReview.fulfilled, (state, action) => {
        state.currentReviews.push(action.payload);
      })
      // Admin deletes product from local state
      .addCase(adminDeleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter(p => p._id !== action.payload);
      });
  }
});

export const { clearCurrentItem } = productSlice.actions;
export default productSlice.reducer;
