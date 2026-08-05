"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { InventoryItem } from "../data/inventory";

export type CartLineItem = {
  id: string;
  name: string;
  retailPriceRWF: number;
  quantity: number;
  maxStock: number;
};

type CartContextValue = {
  cartItems: CartLineItem[];
  totalItems: number;
  cartTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  toastMessage: string | null;
  addItem: (product: InventoryItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  clearToast: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartLineItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 4000);
  }, []);

  const clearToast = useCallback(() => setToastMessage(null), []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const addItem = useCallback((product: InventoryItem) => {
    if (product.stockQuantity === 0) return;
    const existing = cartItems.find((line) => line.id === product.id);

    if (existing) {
      const confirmAdd = window.confirm(`You already have "${product.name}" in your cart. Do you want to add another one?`);
      if (!confirmAdd) return;
      if (existing.quantity >= product.stockQuantity) {
        showToast(`Only ${product.stockQuantity} in stock for ${product.name}`);
        return;
      }
      setCartItems((prev) => prev.map((line) => line.id === product.id ? { ...line, quantity: line.quantity + 1 } : line));
      showToast(`${product.name} updated! Please click the cart button in the top right corner.`);
    } else {
      setCartItems((prev) => [...prev, { id: product.id, name: product.name, retailPriceRWF: product.retailPriceRWF, quantity: 1, maxStock: product.stockQuantity }]);
      showToast(`Item added to cart! Please click the cart button in the top right corner.`);
    }
  }, [cartItems, showToast]);

  const removeFromCart = useCallback((id: string) => setCartItems((prev) => prev.filter((line) => line.id !== id)), []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems((prev) => prev.map((line) => {
      if (line.id !== id) return line;
      if (quantity > line.maxStock) {
        showToast(`Only ${line.maxStock} in stock for ${line.name}`);
        return { ...line, quantity: line.maxStock };
      }
      return { ...line, quantity };
    }));
  }, [removeFromCart, showToast]);

  const totalItems = useMemo(() => cartItems.reduce((sum, line) => sum + line.quantity, 0), [cartItems]);

  // Restored: Simple total calculation
  const cartTotal = useMemo(() => cartItems.reduce((sum, line) => sum + line.retailPriceRWF * line.quantity, 0), [cartItems]);

  const value = useMemo(() => ({
    cartItems, totalItems, cartTotal, isCartOpen, setIsCartOpen, toastMessage, addItem, removeFromCart, updateQuantity, clearCart, clearToast,
  }), [cartItems, totalItems, cartTotal, isCartOpen, toastMessage, addItem, removeFromCart, updateQuantity, clearCart, clearToast]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}