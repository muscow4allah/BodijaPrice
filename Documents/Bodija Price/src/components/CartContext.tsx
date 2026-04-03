import React, { createContext, useContext, useState, ReactNode } from 'react';
export interface CartItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
    unit: string;
    image: string;
    category: string;
}
interface CartContextType {
    items: CartItem[];
    addToCart: (item: Omit<CartItem, 'quantity'>) => void;
    removeFromCart: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    getTotalPrice: () => number;
    getTotalItems: () => number;
    clearCart: () => void;
}
const CartContext = createContext<CartContextType | undefined>(undefined);
export const useCart = ()=>{
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
interface CartProviderProps {
    children: ReactNode;
}
export const CartProvider: React.FC<CartProviderProps> = ({ children })=>{
    const [items, setItems] = useState<CartItem[]>([]);
    const addToCart = (item: Omit<CartItem, 'quantity'>)=>{
        setItems((prevItems)=>{
            const existingItem = prevItems.find((i)=>i.id === item.id);
            if (existingItem) {
                return prevItems.map((i)=>i.id === item.id ? {
                        ...i,
                        quantity: i.quantity + 1
                    } : i);
            }
            return [
                ...prevItems,
                {
                    ...item,
                    quantity: 1
                }
            ];
        });
        console.log('Item added to cart:', item);
    };
    const removeFromCart = (id: string)=>{
        setItems((prevItems)=>prevItems.filter((item)=>item.id !== id));
        console.log('Item removed from cart:', id);
    };
    const updateQuantity = (id: string, quantity: number)=>{
        if (quantity <= 0) {
            removeFromCart(id);
            return;
        }
        setItems((prevItems)=>prevItems.map((item)=>item.id === id ? {
                    ...item,
                    quantity
                } : item));
        console.log('Cart quantity updated:', id, quantity);
    };
    const getTotalPrice = ()=>{
        return items.reduce((total, item)=>total + (item.price * item.quantity), 0);
    };
    const getTotalItems = ()=>{
        return items.reduce((total, item)=>total + item.quantity, 0);
    };
    const clearCart = ()=>{
        setItems([]);
        console.log('Cart cleared');
    };
    return (<CartContext.Provider value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        getTotalPrice,
        getTotalItems,
        clearCart
    }}>
      {children}
    </CartContext.Provider>);
};
