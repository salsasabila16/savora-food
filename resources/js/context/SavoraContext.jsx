import React, { createContext, useContext, useState } from 'react';

const SavoraContext = createContext(null);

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
