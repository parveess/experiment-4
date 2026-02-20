import { createSlice } from '@reduxjs/toolkit';

// Load cart from localStorage if available
const loadCartFromLocalStorage = () => {
  try {
    const serializedCart = localStorage.getItem('cart');
    if (serializedCart === null) {
      return [];
    }
    return JSON.parse(serializedCart);
  } catch (err) {
    console.error('Error loading cart from localStorage:', err);
    return [];
  }
};

// Save cart to localStorage
const saveCartToLocalStorage = (cart) => {
  try {
    const serializedCart = JSON.stringify(cart);
    localStorage.setItem('cart', serializedCart);
  } catch (err) {
    console.error('Error saving cart to localStorage:', err);
  }
};

// Initial state with localStorage persistence
const initialState = {
  items: loadCartFromLocalStorage(), // Load cart items from localStorage
};

// Create the cart slice
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Add item to cart or increase quantity if already exists
    addItem: (state, action) => {
      const existingItem = state.items.find((item) => item.id === action.payload.id);
      
      if (existingItem) {
        // Item already in cart, increase quantity
        existingItem.quantity += 1;
      } else {
        // New item, add to cart with quantity 1
        state.items.push({ ...action.payload, quantity: 1 });
      }
      
      // Save to localStorage after every change
      saveCartToLocalStorage(state.items);
    },
    
    // Remove item from cart completely
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      saveCartToLocalStorage(state.items);
    },
    
    // Increase item quantity
    increaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) {
        item.quantity += 1;
        saveCartToLocalStorage(state.items);
      }
    },
    
    // Decrease item quantity (remove if quantity becomes 0)
    decreaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) {
        if (item.quantity === 1) {
          // Remove item if quantity is 1
          state.items = state.items.filter((i) => i.id !== action.payload);
        } else {
          item.quantity -= 1;
        }
        saveCartToLocalStorage(state.items);
      }
    },
    
    // Clear all items from cart
    clearCart: (state) => {
      state.items = [];
      saveCartToLocalStorage(state.items);
    },
  },
});

// Export actions
export const { addItem, removeItem, increaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions;

// Selectors to access cart state
export const selectCartItems = (state) => state.cart.items;
export const selectCartTotal = (state) =>
  state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0);
export const selectCartItemCount = (state) =>
  state.cart.items.reduce((count, item) => count + item.quantity, 0);

// Export reducer
export default cartSlice.reducer;
