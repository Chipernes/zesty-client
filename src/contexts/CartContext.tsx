import {
  createContext, useContext, useState, useEffect, ReactNode, useMemo, useCallback,
} from 'react';

type Dish = {
  _id: string;
  title: string;
  description: string;
  price: number;
  photo: string;
  status: string;
  menu: {
    _id: string;
    title: string;
  };
};

export type CartItem = {
  dish: Dish;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (dish: CartItem['dish'], quantity?: number) => void;
  removeItem: (dishId: string) => void;
  updateQuantity: (dishId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (dishId: string) => boolean;
  getItemQuantity: (dishId: string) => number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

type CartProviderProps = {
  children: ReactNode;
};

const CART_STORAGE_KEY = 'zesty-cart';

export const CartProvider = ({ children }: CartProviderProps) => {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (storedCart) {
      try {
        const parsedCart = JSON.parse(storedCart) as CartItem[];
        setItems(parsedCart);
      } catch {
        localStorage.removeItem(CART_STORAGE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((dish: Dish, quantity = 1) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.dish._id === dish._id);

      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }

      return [...prev, { dish, quantity }];
    });
  }, []);

  const removeItem = useCallback((dishId: string) => {
    setItems((prev) => prev.filter((item) => item.dish._id !== dishId));
  }, []);

  const updateQuantity = useCallback((dishId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(dishId);
      return;
    }

    setItems((prev) => prev.map((item) => (item.dish._id === dishId ? { ...item, quantity } : item)));
  }, [removeItem]);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const isInCart = useCallback((dishId: string) => {
    return items.some((item) => item.dish._id === dishId);
  }, [items]);

  const getItemQuantity = useCallback((dishId: string) => {
    const item = items.find((i) => i.dish._id === dishId);
    return item?.quantity ?? 0;
  }, [items]);

  const totalItems = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]);

  const totalPrice = useMemo(() => items.reduce((sum, item) => sum + (item.dish.price * item.quantity), 0),
    [items]);

  const value = useMemo(() => ({
    items,
    totalItems,
    totalPrice,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity,
  }), [items, totalItems, totalPrice, addItem, removeItem, updateQuantity, clearCart, isInCart, getItemQuantity]);

  return (
    <CartContext.Provider value={ value }>
      { children }
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
