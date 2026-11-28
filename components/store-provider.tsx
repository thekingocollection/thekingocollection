'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { initialProducts, type Product } from '@/lib/catalog';

export type CartLine = { productId: string; quantity: number; personalization?: string };
export type OrderStatus = 'Draft' | 'Confirmed' | 'In progress' | 'Shipped' | 'Completed' | 'Cancelled';
export type StoreOrder = {
  id: string;
  createdAt: string;
  items: CartLine[];
  total: number;
  status: OrderStatus;
  customerNote?: string;
};

type StoreContextValue = {
  products: Product[];
  cart: CartLine[];
  orders: StoreOrder[];
  ready: boolean;
  addToCart: (productId: string, quantity?: number, personalization?: string) => void;
  updateQuantity: (productId: string, quantity: number, personalization?: string) => void;
  removeFromCart: (productId: string, personalization?: string) => void;
  clearCart: () => void;
  createOrder: (items: CartLine[], total: number) => StoreOrder;
  setProducts: (products: Product[]) => void;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);
const STORAGE_KEYS = { products: 'kingo-products-v1', cart: 'kingo-cart-v1', orders: 'kingo-orders-v1' };

function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setProducts(readStorage(STORAGE_KEYS.products, initialProducts));
    fetch('/api/catalog').then(response => response.ok ? response.json() : null).then(payload => {
      if (Array.isArray(payload?.products) && payload.products.length) {
        setProducts(payload.products.map((item: any) => ({ id: item.id, slug: item.slug, name: item.name, category: item.category, price: Number(item.price), description: item.description ?? '', image: item.image_url ?? '', personalization: Boolean(item.personalization) })));
      }
    }).catch(() => undefined);
    setCart(readStorage(STORAGE_KEYS.cart, []));
    setOrders(readStorage(STORAGE_KEYS.orders, []));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
    window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [products, cart, orders, ready]);

  const addToCart = useCallback((productId: string, quantity = 1, personalization = '') => {
    setCart(current => {
      const existing = current.find(line => line.productId === productId && (line.personalization || '') === personalization);
      if (existing) return current.map(line => line === existing ? { ...line, quantity: line.quantity + quantity } : line);
      return [...current, { productId, quantity, personalization }];
    });
  }, []);
  const updateQuantity = useCallback((productId: string, quantity: number, personalization = '') => {
    setCart(current => quantity < 1
      ? current.filter(line => !(line.productId === productId && (line.personalization || '') === personalization))
      : current.map(line => line.productId === productId && (line.personalization || '') === personalization ? { ...line, quantity } : line));
  }, []);
  const removeFromCart = useCallback((productId: string, personalization = '') => setCart(current => current.filter(line => !(line.productId === productId && (line.personalization || '') === personalization))), []);
  const clearCart = useCallback(() => setCart([]), []);
  const createOrder = useCallback((items: CartLine[], total: number) => {
    const order: StoreOrder = { id: `KG-${Date.now().toString(36).toUpperCase()}`, createdAt: new Date().toISOString(), items, total, status: 'Draft' };
    setOrders(current => [order, ...current]);
    return order;
  }, []);
  const updateOrderStatus = useCallback((id: string, status: OrderStatus) => setOrders(current => current.map(order => order.id === id ? { ...order, status } : order)), []);

  const value = useMemo(() => ({ products, cart, orders, ready, addToCart, updateQuantity, removeFromCart, clearCart, createOrder, setProducts, updateOrderStatus }), [products, cart, orders, ready, addToCart, updateQuantity, removeFromCart, clearCart, createOrder, updateOrderStatus]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error('useStore must be used inside StoreProvider');
  return value;
}
