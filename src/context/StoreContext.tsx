import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Product } from '../data/products';
import type { AccountSession, FitmentResponse, OrderConfirmation } from '../lib/api';

export interface CartItem {
  productId: string;
  sku: string;
  name: string;
  brand: string;
  price: number;
  qty: number;
  image: string;
  stockCount: number;
}

export interface ToastItem {
  id: string;
  message: string;
  actionLabel?: string;
  actionPath?: string;
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (product: Product, qty?: number) => void;
  updateQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string, productName?: string) => void;
  isWishlisted: (productId: string) => boolean;
  activeVehicle: FitmentResponse | null;
  setActiveVehicle: (vehicle: FitmentResponse | null) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  account: AccountSession | null;
  setAccount: (session: AccountSession | null) => void;
  orders: OrderConfirmation[];
  addOrderRecord: (order: OrderConfirmation) => void;
  toasts: ToastItem[];
  pushToast: (message: string, actionLabel?: string, actionPath?: string) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  CART: 'apex_auto_cart_v1',
  WISHLIST: 'apex_auto_wishlist_v1',
  VEHICLE: 'apex_auto_vehicle_v1',
  ACCOUNT: 'apex_auto_account_v1',
  ORDERS: 'apex_auto_orders_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.CART, []));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage<string[]>(STORAGE_KEYS.WISHLIST, []));
  const [activeVehicle, setActiveVehicle] = useState<FitmentResponse | null>(() =>
    readStorage<FitmentResponse | null>(STORAGE_KEYS.VEHICLE, null),
  );
  const [account, setAccount] = useState<AccountSession | null>(() =>
    readStorage<AccountSession | null>(STORAGE_KEYS.ACCOUNT, null),
  );
  const [orders, setOrders] = useState<OrderConfirmation[]>(() =>
    readStorage<OrderConfirmation[]>(STORAGE_KEYS.ORDERS, []),
  );
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // Ignore quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch {
      // Ignore quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      if (activeVehicle) {
        window.localStorage.setItem(STORAGE_KEYS.VEHICLE, JSON.stringify(activeVehicle));
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.VEHICLE);
      }
    } catch {
      // Ignore quota errors
    }
  }, [activeVehicle]);

  useEffect(() => {
    try {
      if (account) {
        window.localStorage.setItem(STORAGE_KEYS.ACCOUNT, JSON.stringify(account));
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.ACCOUNT);
      }
    } catch {
      // Ignore quota errors
    }
  }, [account]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // Ignore quota errors
    }
  }, [orders]);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const pushToast = (message: string, actionLabel?: string, actionPath?: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, actionLabel, actionPath }]);
    window.setTimeout(() => {
      dismissToast(id);
    }, 3800);
  };

  const addToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, qty: Math.min(product.stockCount, item.qty + qty), price: product.price }
            : item,
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          sku: product.sku,
          name: product.name,
          brand: product.brand,
          price: product.price,
          qty: Math.min(product.stockCount, Math.max(1, qty)),
          image: product.image,
          stockCount: product.stockCount,
        },
      ];
    });
    pushToast(`Added ${product.name} to basket`, 'View Basket', '/cart');
  };

  const updateQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, qty: Math.min(item.stockCount, qty) } : item,
      ),
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string, productName?: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      pushToast(
        exists
          ? `Removed ${productName || 'item'} from saved garage`
          : `Saved ${productName || 'item'} to wishlist`,
        'Account',
        '/account',
      );
      return next;
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const addOrderRecord = (order: OrderConfirmation) => {
    setOrders((prev) => [order, ...prev]);
  };

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.qty, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((acc, item) => acc + item.price * item.qty, 0), [cart]);

  const value: StoreContextValue = {
    cart,
    cartCount,
    cartSubtotal,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    wishlist,
    toggleWishlist,
    isWishlisted,
    activeVehicle,
    setActiveVehicle,
    quickViewProduct,
    setQuickViewProduct,
    account,
    setAccount,
    orders,
    addOrderRecord,
    toasts,
    pushToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
