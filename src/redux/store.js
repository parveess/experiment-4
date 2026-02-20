import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './slices/productsSlice';
import cartReducer from './slices/cartSlice';

// Configure the Redux store
// configureStore automatically sets up Redux DevTools and includes helpful defaults
export const store = configureStore({
  reducer: {
    // Register reducers here
    products: productsReducer, // Manages product listing and filtering
    cart: cartReducer, // Manages shopping cart state
  },
  // Redux DevTools is enabled by default in configureStore
  // No additional configuration needed for DevTools integration
});

// Export types for TypeScript (optional, but good practice)
// Infer the `RootState` and `AppDispatch` types from the store itself
export const selectRootState = (state) => state;
