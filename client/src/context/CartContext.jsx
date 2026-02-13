import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CART_KEY = 'drugs_app_cart';

const CartContext = createContext(null);

function loadCart() {
    try {
        const raw = localStorage.getItem(CART_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function CartProvider({ children }) {
    const [items, setItems] = useState(loadCart);

    useEffect(() => {
        saveCart(items);
    }, [items]);

    const addToCart = useCallback((drug, quantity = 1) => {
        setItems((prev) => {
            const existing = prev.find((i) => i.id === drug.id);
            if (existing) {
                return prev.map((i) =>
                    i.id === drug.id ? { ...i, quantity: i.quantity + quantity } : i
                );
            }
            return [...prev, { ...drug, quantity }];
        });
    }, []);

    const removeFromCart = useCallback((id) => {
        setItems((prev) => prev.filter((i) => i.id !== id));
    }, []);

    const updateQuantity = useCallback((id, quantity) => {
        const q = Math.max(0, Number(quantity) || 0);
        if (q === 0) {
            setItems((prev) => prev.filter((i) => i.id !== id));
            return;
        }
        setItems((prev) =>
            prev.map((i) => (i.id === id ? { ...i, quantity: q } : i))
        );
    }, []);

    const clearCart = useCallback(() => setItems([]), []);

    const getCartTotal = useCallback(() => {
        return items.reduce((sum, i) => sum + (Number(i.price) || 0) * (i.quantity || 1), 0);
    }, [items]);

    const getCartCount = useCallback(() => {
        return items.reduce((sum, i) => sum + (i.quantity || 1), 0);
    }, [items]);

    const value = {
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used within CartProvider');
    return ctx;
}
