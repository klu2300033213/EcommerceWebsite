import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getCart, addToCart, updateQuantity, removeFromCart, clearCart } from '../services/cartService';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) { setCartItems([]); return; }
    try {
      const data = await getCart();
      setCartItems(data);
    } catch {
      setCartItems([]);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addItem = async (productId, quantity = 1) => {
    await addToCart(productId, quantity);
    await fetchCart();
    setIsCartOpen(true);
  };

  const updateItem = async (itemId, quantity) => {
    await updateQuantity(itemId, quantity);
    await fetchCart();
  };

  const removeItem = async (itemId) => {
    await removeFromCart(itemId);
    await fetchCart();
  };

  const clearAll = async () => {
    await clearCart();
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems, cartCount, cartTotal,
      isCartOpen, setIsCartOpen,
      addItem, updateItem, removeItem, clearAll, fetchCart,
      loading
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
};
