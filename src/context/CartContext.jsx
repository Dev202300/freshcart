import { createContext, useContext, useMemo, useState } from "react";
import { products } from "../data/products";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState({}); // { [productId]: qty }

  const addItem = (productId, qty = 1) => {
    setItems((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + qty,
    }));
  };

  const removeItem = (productId) => {
    setItems((prev) => {
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  };

  const setQty = (productId, qty) => {
    setItems((prev) => {
      if (qty <= 0) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return { ...prev, [productId]: qty };
    });
  };

  const lines = useMemo(
    () =>
      Object.entries(items)
        .map(([id, qty]) => ({
          product: products.find((p) => p.id === Number(id)),
          qty,
        }))
        .filter((l) => l.product),
    [items]
  );

  const cartCount = useMemo(
    () => lines.reduce((sum, l) => sum + l.qty, 0),
    [lines]
  );

  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + l.product.price * l.qty, 0),
    [lines]
  );

  return (
    <CartContext.Provider
      value={{ lines, cartCount, subtotal, addItem, removeItem, setQty }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
