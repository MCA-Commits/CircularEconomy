import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export const CART_STORAGE_KEY = 'recircle-cart';
const CART_EVENT = 'recircle:cart-updated';
const CartContext = createContext(null);

function readStoredCart() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY) || '[]');
    return Array.isArray(stored)
      ? stored.filter((item) => item && typeof item.id === 'string' && Number.isInteger(item.quantity) && item.quantity > 0)
      : [];
  } catch (error) {
    console.error('Unable to read the saved cart.', error);
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart);

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent(CART_EVENT, { detail: items }));
  }, [items]);

  useEffect(() => {
    const syncCart = (event) => {
      if (event.type === 'storage' && event.key !== CART_STORAGE_KEY) return;
      setItems(Array.isArray(event.detail) ? event.detail : readStoredCart());
    };
    window.addEventListener(CART_EVENT, syncCart);
    window.addEventListener('storage', syncCart);
    return () => {
      window.removeEventListener(CART_EVENT, syncCart);
      window.removeEventListener('storage', syncCart);
    };
  }, []);

  const addToCart = (product) => {
    setItems((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) => (
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        ));
      }
      return [...current, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 1) return;
    setItems((current) => current.map((item) => (
      item.id === productId ? { ...item, quantity } : item
    )));
  };

  const removeFromCart = (productId) => {
    setItems((current) => current.filter((item) => item.id !== productId));
  };

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const value = useMemo(
    () => ({ items, itemCount, addToCart, updateQuantity, removeFromCart }),
    [items, itemCount],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider.');
  return context;
}
