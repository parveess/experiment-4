import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk to fetch products from FakeStore API
// createAsyncThunk automatically generates pending/fulfilled/rejected action types
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts', // Action type prefix
  async () => {
    const response = await fetch('https://fakestoreapi.com/products');
    const data = await response.json();
    return data;
  }
);

// Initial state for products slice
const initialState = {
  items: [], // Array of products
  filteredItems: [], // Products after applying filters
  selectedCategory: 'all', // Currently selected category filter
  status: 'idle', // Loading status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null, // Error message if fetch fails
};

// Create the products slice
// A slice automatically generates action creators and action types
const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    // Reducer to set the selected category filter
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
      // Filter products based on category
      if (action.payload === 'all') {
        state.filteredItems = state.items;
      } else {
        state.filteredItems = state.items.filter(
          (product) => product.category === action.payload
        );
      }
    },
  },
  extraReducers: (builder) => {
    // Handle fetchProducts async thunk lifecycle
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
        state.filteredItems = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

// Export actions
export const { setCategory } = productsSlice.actions;

// Export selectors to access state
export const selectAllProducts = (state) => state.products.filteredItems;
export const selectProductsStatus = (state) => state.products.status;
export const selectProductsError = (state) => state.products.error;
export const selectCategories = (state) => {
  const categories = [...new Set(state.products.items.map((p) => p.category))];
  return ['all', ...categories];
};
export const selectSelectedCategory = (state) => state.products.selectedCategory;

// Export reducer
export default productsSlice.reducer;
