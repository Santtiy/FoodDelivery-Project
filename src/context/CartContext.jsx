import { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState({});

  const addToCart = (food) => {
    setCartItems((prev) => ({
      ...prev,
      [food.id]: { ...food, quantity: (prev[food.id]?.quantity || 0) + 1 },
    }));
  };

  const removeFromCart = (foodId) => {
    setCartItems((prev) => {
      const updated = { ...prev };
      if (updated[foodId]?.quantity > 1) {
        updated[foodId] = { ...updated[foodId], quantity: updated[foodId].quantity - 1 };
      } else {
        delete updated[foodId];
      }
      return updated;
    });
  };

  const clearCart = () => setCartItems({});

  const cartList = Object.values(cartItems);
  const subtotal = cartList.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = cartList.length > 0 ? 2.99 : 0;
  const total = subtotal + deliveryFee;
  const cartCount = cartList.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, cartList, addToCart, removeFromCart, clearCart, subtotal, deliveryFee, total, cartCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
