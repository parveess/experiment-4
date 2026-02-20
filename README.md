# Experiment 4: Implement State Management in SPA

**Developed by:** Parv  
**Email:** 23bai70057@cuchd.in  
**Date:** February 2026

---

## 🎯 Objectives

The primary goal of this experiment is to implement state management in a React Single Page Application (SPA) using both the Context API and Redux Toolkit.

### Learning Outcomes

1. Understand state management concepts and challenges
2. Implement Context API for simple global state
3. Set up Redux Toolkit for complex applications
4. Create actions, reducers, and store
5. Use hooks: `useContext`, `useSelector`, `useDispatch`
6. Handle asynchronous actions with Redux Thunk

---

## 📖 Theory & Concepts

### Why State Management?

In modern frontend development, passing data from a parent component down to deeply nested child components is known as **Prop Drilling**. This makes the code hard to maintain, tightly couples components, and causes unnecessary re-renders.

A centralized state provides a **single source of truth**. It allows direct access to data from any component, ensures predictable state updates, and vastly improves debugging.

### The Problem with Prop Drilling

Consider this component hierarchy:
```
App → Header → UserMenu → UserProfile → Avatar
```

If `Avatar` needs user data that lives in `App`, you must pass it through every intermediate component (`Header`, `UserMenu`, `UserProfile`), even though they don't use it. This is prop drilling.

**Problems:**
- Makes code harder to maintain
- Tightly couples components
- Causes unnecessary re-renders
- Makes refactoring difficult

### Context API vs. Redux Toolkit

| Feature | Context API | Redux Toolkit |
|---------|-------------|---------------|
| **Complexity** | Simple, built into React | More complex, external library |
| **Use Case** | Simple global state (theme, auth, language) | Complex state with frequent updates |
| **Learning Curve** | Low | Moderate |
| **Boilerplate** | Minimal | Reduced (compared to plain Redux) |
| **DevTools** | Basic | Advanced time-travel debugging |
| **Middleware** | Limited | Extensive (thunks, saga, etc.) |
| **Performance** | Can cause re-renders | Optimized with selectors |
| **Best For** | Small to medium apps | Large-scale applications |

#### Context API
Built directly into React, the Context API is ideal for simple global state such as themes, user authentication, and language preferences. It experiences low-frequency updates and requires no extra dependencies.

**When to use Context API:**
- Theme switching (dark/light mode)
- User authentication status
- Language/localization preferences
- Simple app-wide settings

#### Redux Toolkit (RTK)
Redux Toolkit is the industry standard for complex state logic. It is best suited for large applications with frequent updates, requiring middleware (like async data fetching) and time-travel debugging capabilities.

**When to use Redux Toolkit:**
- E-commerce carts and checkout flows
- Real-time data updates
- Complex data relationships
- Need for time-travel debugging
- Multiple data sources with caching

RTK utilizes a unidirectional data flow:
```
Component → dispatch(action) → Reducer → Store → Component (via selector)
```

---

## 🛠️ Project Structure

```
experiment-4/
├── src/
│   ├── components/
│   │   ├── ContextApp.jsx       # Context API demo dashboard
│   │   ├── ReduxApp.jsx          # Redux e-commerce app
│   │   └── Navigation.jsx        # App navigation
│   ├── context/
│   │   ├── AuthContext.jsx       # User authentication context
│   │   ├── ThemeContext.jsx      # Theme toggle context
│   │   └── LanguageContext.jsx   # Language preference context
│   ├── redux/
│   │   ├── store.js              # Redux store configuration
│   │   └── slices/
│   │       ├── productsSlice.js  # Products state & async thunk
│   │       └── cartSlice.js      # Shopping cart with localStorage
│   ├── App.jsx                   # Main app with routing
│   ├── main.jsx                  # Entry point with providers
│   ├── index.css                 # Tailwind directives
│   └── App.css                   # Custom styles
├── public/
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## 🚀 Project Deliverables

This repository contains two distinct applications demonstrating different state management complexities:

### 1. Context API App (Simple State)

Located at `/` route, this app demonstrates:

#### **User Authentication Context**
- Manages login/logout state globally
- Stores user information
- Demonstrates `useContext` hook usage

#### **Theme Toggle Context**
- Switches the application UI between light and dark modes
- Applies theme class to document body
- Persists theme preference across components

#### **Language Preference Context**
- Changes the display language of the application (English/Spanish)
- Provides translation function `t(key)`
- Demonstrates internationalization (i18n) basics

**Key Code Concepts:**
```jsx
// Creating a context
const ThemeContext = createContext();

// Custom hook for easy consumption
export const useTheme = () => useContext(ThemeContext);

// Using in components
const { theme, toggleTheme } = useTheme();
```

### 2. Redux Toolkit App (Advanced State)

Located at `/redux` route, this app demonstrates:

#### **Shopping Cart**
- Add and remove items from cart
- Increase/decrease quantity
- Calculate total price
- Persist to localStorage

#### **Product List**
- Displays products fetched from FakeStore API
- Functional category filters
- Loading and error states

#### **Async Data Fetching**
- Utilizes `createAsyncThunk` to fetch product data
- Handles loading, success, and error states
- Demonstrates Redux middleware usage

#### **State Persistence**
- Saves shopping cart data to `localStorage`
- Automatically restores cart on page reload
- Survives browser refresh

#### **DevTools Integration**
- Connected with Redux DevTools
- Action replay and time-travel debugging
- State inspection and monitoring

**Key Code Concepts:**
```jsx
// Creating async thunk
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    const response = await fetch('https://fakestoreapi.com/products');
    return response.json();
  }
);

// Using in components
const dispatch = useDispatch();
const products = useSelector(selectAllProducts);

// Dispatching actions
dispatch(addItem(product));
dispatch(fetchProducts());
```

---

## 🔧 Tech Stack

- **React 19.2.0** - UI library
- **Vite 7.3.1** - Build tool and dev server
- **Redux Toolkit 2.x** - State management for complex scenarios
- **React Redux** - React bindings for Redux
- **React Router DOM 7.x** - Client-side routing
- **Tailwind CSS 3.x** - Utility-first CSS framework

---

## 📦 Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd experiment-4
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

5. **Install Redux DevTools Extension:**
   - [Chrome Extension](https://chrome.google.com/webstore/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd)
   - [Firefox Extension](https://addons.mozilla.org/en-US/firefox/addon/reduxdevtools/)

### Build for Production
```bash
npm run build
npm run preview
```

---

## 🧪 Testing State Management

### Context API Testing
1. Navigate to the home page (`/`)
2. Test authentication:
   - Enter a username and click Login
   - Verify the username is displayed
   - Click Logout and verify state reset
3. Test theme toggle:
   - Click "Toggle Theme" button
   - Verify UI switches between light and dark mode
4. Test language switching:
   - Click English/Español buttons
   - Verify all text changes language

### Redux Toolkit Testing

1. Navigate to Redux App (`/redux`)
2. Test product fetching:
   - Verify products load from API
   - Check loading spinner appears
3. Test category filtering:
   - Click different category buttons
   - Verify products filter correctly
4. Test shopping cart:
   - Add items to cart
   - Verify cart count badge updates
   - Open cart sidebar
   - Increase/decrease quantities
   - Remove items
   - Check total price calculation
5. Test state persistence:
   - Add items to cart
   - Refresh the page
   - Verify cart items persist
6. Test Redux DevTools:
   - Open browser DevTools
   - Navigate to Redux tab
   - View dispatched actions (`addItem`, `removeItem`, `fetchProducts`)
   - Use time-travel to replay actions
   - Inspect state tree

---

## 🎓 Key Concepts Demonstrated

### Context API Concepts

1. **Creating Context**: `createContext()`
2. **Provider Component**: Wraps app to provide state
3. **Consumer Hook**: `useContext()` to access state
4. **Custom Hooks**: e.g., `useAuth()`, `useTheme()`
5. **Context Composition**: Multiple providers wrapping the app

### Redux Toolkit Concepts

1. **Store Configuration**: `configureStore()`
2. **Slices**: `createSlice()` for reducer + actions
3. **Async Thunks**: `createAsyncThunk()` for API calls
4. **Selectors**: Functions to extract specific state
5. **Dispatch**: `useDispatch()` to send actions
6. **Subscribe**: `useSelector()` to read state
7. **Middleware**: Built-in thunk middleware
8. **DevTools**: Automatic integration
9. **Persistence**: Manual localStorage integration

---

## 📊 Data Flow Diagrams

### Context API Flow
```
User Action → Context Provider Updates State → All Subscribed Components Re-render
```

### Redux Flow
```
User Action → dispatch(action) → Reducer → Store Updates → useSelector Notifies Components → Re-render
```

---

## 🎨 UI Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Dark Mode Support**: Consistent theming across both apps
- **Loading States**: Spinners and skeleton screens
- **Error Handling**: User-friendly error messages
- **Smooth Transitions**: CSS transitions for better UX
- **Card-based Layout**: Clean, modern design
- **Sticky Navigation**: Always accessible app switching
- **Cart Badge**: Real-time item count display
- **Modal Sidebar**: Sliding cart drawer

---

## 🔍 Code Highlights

### localStorage Persistence (Cart Slice)
```javascript
const loadCartFromLocalStorage = () => {
  try {
    const serializedCart = localStorage.getItem('cart');
    return serializedCart ? JSON.parse(serializedCart) : [];
  } catch (err) {
    return [];
  }
};

const saveCartToLocalStorage = (cart) => {
  localStorage.setItem('cart', JSON.stringify(cart));
};
```

### Async Thunk for API Fetching
```javascript
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    const response = await fetch('https://fakestoreapi.com/products');
    return response.json();
  }
);
```

### Custom Context Hook
```javascript
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
```

---

## 🚨 Common Issues & Solutions

### Issue: Cart doesn't persist after refresh
**Solution**: Check browser's localStorage in DevTools → Application → Local Storage

### Issue: Redux DevTools not working
**Solution**: Install the browser extension and refresh the page

### Issue: Products not loading
**Solution**: Check internet connection and FakeStore API status

### Issue: Dark mode not applying
**Solution**: Verify ThemeProvider wraps the entire app in `main.jsx`

---

## 📚 Further Learning Resources

- [React Context Documentation](https://react.dev/learn/passing-data-deeply-with-context)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [React Router Documentation](https://reactrouter.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [FakeStore API](https://fakestoreapi.com/)

---

## 📝 Conclusion

This experiment successfully demonstrates two approaches to state management in React:

1. **Context API** for simple, infrequent state updates (theme, auth, language)
2. **Redux Toolkit** for complex state with frequent updates, async operations, and advanced debugging

Both approaches have their place in modern React development. Choose Context API for simplicity and Redux Toolkit for scalability and advanced features.

---

## 📄 License

This project is created for educational purposes as part of university practical coursework.

---

## 👤 Author

**Parv**  
Email: 23bai70057@cuchd.in  
University ID: 23BAI70057  
Course: Full Stack Development  
Experiment: 4 - State Management in SPA

---

## 🙏 Acknowledgments

- FakeStore API for providing free product data
- React and Redux Toolkit teams for excellent documentation
- Tailwind CSS for the utility-first CSS framework
- Vite for the blazing-fast build tool

---

**Happy Coding! 🚀**
