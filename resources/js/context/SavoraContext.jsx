import React, { createContext, useContext, useState } from 'react';

const SavoraContext = createContext(null);
const USER_STORAGE_KEY = 'savora:user';

function readStoredUser() {
    try {
        const raw = localStorage.getItem(USER_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed && !parsed.role) parsed.role = 'user';
        return parsed;
    } catch {
        return null;
    }
}

function displayNameFromEmail(email) {
    const local = (email || 'Savora User').split('@')[0];
    return local
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .trim();
}

export function SavoraProvider({ children }) {
    const [favorites, setFavorites] = useState(['ember-burger-house']);
    const [cartItems, setCartItems] = useState([
        {
            id: 'classic-beef-burger',
            name: 'Classic Beef Burger',
            restaurant: 'Ember Burger House',
            category: 'burger',
            rating: 4.9,
            price: 12.90,
            image: '/images/dishes/classic-beef-burger.jpg',
            quantity: 1,
        },
    ]);
    const [addedDishId, setAddedDishId] = useState(null);
    const [language, setLanguage] = useState('EN');
    const [user, setUser] = useState(readStoredUser);

    const login = ({ email, name, role } = {}) => {
        const nextUser = {
            name: (name || '').trim() || displayNameFromEmail(email),
            email: email || '',
            role: role === 'admin' ? 'admin' : 'user',
        };
        setUser(nextUser);
        try {
            localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
        } catch {
            // ignore storage errors (private mode)
        }
        return nextUser;
    };

    const logout = () => {
        setUser(null);
        try {
            localStorage.removeItem(USER_STORAGE_KEY);
        } catch {
            // ignore storage errors
        }
    };

    const toggleFavorite = (restaurantId) => {
        setFavorites((prev) =>
            prev.includes(restaurantId)
                ? prev.filter((id) => id !== restaurantId)
                : [...prev, restaurantId]
        );
    };

    const addToCart = (dish) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === dish.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...dish, quantity: 1 }];
        });
        setAddedDishId(dish.id);
        setTimeout(() => setAddedDishId(null), 1200);
    };

    const updateQuantity = (id, delta) => {
        setCartItems((prev) =>
            prev
                .map((item) =>
                    item.id === id ? { ...item, quantity: item.quantity + delta } : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const removeItem = (id) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
    };

    const clearCart = () => setCartItems([]);

    const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <SavoraContext.Provider
            value={{
                favorites,
                toggleFavorite,
                cartItems,
                addToCart,
                updateQuantity,
                removeItem,
                clearCart,
                totalCartCount,
                subtotal,
                addedDishId,
                language,
                setLanguage,
                user,
                login,
                logout,
            }}
        >
            {children}
        </SavoraContext.Provider>
    );
}

export function useSavora() {
    const ctx = useContext(SavoraContext);
    if (!ctx) {
        throw new Error('useSavora must be used within SavoraProvider');
    }
    return ctx;
}
