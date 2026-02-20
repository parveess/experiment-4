import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProducts,
  selectAllProducts,
  selectProductsStatus,
  selectProductsError,
  selectCategories,
  selectSelectedCategory,
  setCategory,
} from '../redux/slices/productsSlice';
import {
  addItem,
  selectCartItems,
  selectCartItemCount,
  selectCartTotal,
  removeItem,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from '../redux/slices/cartSlice';
import { useTheme } from '../context/ThemeContext';

// Redux Toolkit App Component
// Demonstrates useSelector and useDispatch hooks for Redux state management
const ReduxApp = () => {
  // useDispatch hook: Returns the dispatch function to send actions to the store
  const dispatch = useDispatch();
  
  // useSelector hooks: Extract data from the Redux store state
  const products = useSelector(selectAllProducts);
  const productsStatus = useSelector(selectProductsStatus);
  const productsError = useSelector(selectProductsError);
  const categories = useSelector(selectCategories);
  const selectedCategory = useSelector(selectSelectedCategory);
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const cartItemCount = useSelector(selectCartItemCount);

  const { theme } = useTheme();
  const [showCart, setShowCart] = useState(false);

  // Fetch products when component mounts
  useEffect(() => {
    if (productsStatus === 'idle') {
      // Dispatch the async thunk action
      dispatch(fetchProducts());
    }
  }, [productsStatus, dispatch]);

  // Handler to add product to cart
  const handleAddToCart = (product) => {
    // Dispatch addItem action with product data
    dispatch(addItem(product));
  };

  // Handler to change category filter
  const handleCategoryChange = (category) => {
    // Dispatch setCategory action
    dispatch(setCategory(category));
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header with Cart Button */}
      <div className={`sticky top-0 z-10 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold">Redux Toolkit E-Commerce</h1>
          <button
            onClick={() => setShowCart(!showCart)}
            className="relative bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg transition"
          >
            🛒 Cart
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Cart Sidebar */}
        {showCart && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-20" onClick={() => setShowCart(false)}>
            <div
              className={`fixed right-0 top-0 h-full w-full md:w-96 ${
                theme === 'dark' ? 'bg-gray-800' : 'bg-white'
              } shadow-lg overflow-y-auto`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold">Shopping Cart</h2>
                  <button
                    onClick={() => setShowCart(false)}
                    className="text-2xl font-bold hover:text-red-500"
                  >
                    ×
                  </button>
                </div>

                {cartItems.length === 0 ? (
                  <p className="text-center text-gray-500">Your cart is empty</p>
                ) : (
                  <>
                    <div className="space-y-4 mb-6">
                      {cartItems.map((item) => (
                        <div
                          key={item.id}
                          className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}
                        >
                          <div className="flex gap-4">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-16 h-16 object-contain"
                            />
                            <div className="flex-1">
                              <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                              <p className="text-green-600 font-bold">${item.price.toFixed(2)}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <button
                                  onClick={() => dispatch(decreaseQuantity(item.id))}
                                  className="bg-gray-500 hover:bg-gray-600 text-white w-6 h-6 rounded"
                                >
                                  -
                                </button>
                                <span className="font-bold">{item.quantity}</span>
                                <button
                                  onClick={() => dispatch(increaseQuantity(item.id))}
                                  className="bg-gray-500 hover:bg-gray-600 text-white w-6 h-6 rounded"
                                >
                                  +
                                </button>
                                <button
                                  onClick={() => dispatch(removeItem(item.id))}
                                  className="ml-auto bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className={`border-t pt-4 ${theme === 'dark' ? 'border-gray-700' : 'border-gray-300'}`}>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xl font-bold">Total:</span>
                        <span className="text-2xl font-bold text-green-600">${cartTotal.toFixed(2)}</span>
                      </div>
                      <button
                        onClick={() => dispatch(clearCart())}
                        className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded mb-2"
                      >
                        Clear Cart
                      </button>
                      <button className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 rounded">
                        Checkout
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Category Filters */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-3">Categories</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-lg font-semibold capitalize transition ${
                  selectedCategory === category
                    ? 'bg-blue-500 text-white'
                    : theme === 'dark'
                    ? 'bg-gray-800 hover:bg-gray-700'
                    : 'bg-white hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {productsStatus === 'loading' && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            <p className="mt-4 text-lg">Loading products...</p>
          </div>
        )}

        {productsStatus === 'failed' && (
          <div className="text-center py-12">
            <p className="text-red-500 text-lg">Error: {productsError}</p>
          </div>
        )}

        {productsStatus === 'succeeded' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className={`rounded-lg shadow-lg overflow-hidden ${
                  theme === 'dark' ? 'bg-gray-800' : 'bg-white'
                }`}
              >
                <div className="h-48 flex items-center justify-center p-4">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm mb-2 line-clamp-2">{product.title}</h3>
                  <p className={`text-xs mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {product.category}
                  </p>
                  <div className="flex items-center mb-2">
                    <span className="text-yellow-500">★</span>
                    <span className="ml-1 text-sm">{product.rating.rate}</span>
                    <span className={`ml-1 text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                      ({product.rating.count})
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-green-600">${product.price.toFixed(2)}</span>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Info Section */}
        <div className={`mt-8 p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className="text-xl font-semibold mb-3">About Redux Toolkit</h3>
          <p className="mb-2">
            This e-commerce demo showcases Redux Toolkit for advanced state management:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>
              <strong>useSelector:</strong> Extracts data from the Redux store (products, cart items, etc.)
            </li>
            <li>
              <strong>useDispatch:</strong> Sends actions to update the store (addItem, removeItem, etc.)
            </li>
            <li>
              <strong>createAsyncThunk:</strong> Handles async operations like fetching products from API
            </li>
            <li>
              <strong>localStorage Persistence:</strong> Cart state is saved and restored on page reload
            </li>
            <li>
              <strong>Redux DevTools:</strong> Open browser DevTools to inspect actions and time-travel debug
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ReduxApp;
