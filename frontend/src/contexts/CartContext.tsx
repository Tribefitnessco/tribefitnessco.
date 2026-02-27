import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ShopifyCart } from '../types/shopify';
import {
  useShopifyCart,
  useCreateCart,
  useAddToCart,
  useUpdateCartLine,
  useRemoveCartLine,
} from '../hooks/useShopifyQueries';
import { isShopifyConfigured } from '../services/shopify';

const CART_ID_KEY = 'shopify_cart_id';

interface CartContextValue {
  cart: ShopifyCart | null;
  cartId: string | null;
  isLoading: boolean;
  isAddingToCart: boolean;
  itemCount: number;
  addToCart: (merchandiseId: string, quantity?: number) => Promise<void>;
  updateLineQuantity: (lineId: string, quantity: number) => Promise<void>;
  removeLine: (lineId: string) => Promise<void>;
  getCheckoutUrl: () => string | null;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartId, setCartId] = useState<string | null>(() => {
    if (!isShopifyConfigured()) return null;
    try {
      return localStorage.getItem(CART_ID_KEY);
    } catch {
      return null;
    }
  });

  const shopifyEnabled = isShopifyConfigured();

  // Fetch existing cart from Shopify
  const { data: cart, isLoading: isCartLoading } = useShopifyCart(cartId);

  // Mutations
  const createCartMutation = useCreateCart();
  const addToCartMutation = useAddToCart();
  const updateCartLineMutation = useUpdateCartLine();
  const removeCartLineMutation = useRemoveCartLine();

  // Persist cartId to localStorage whenever it changes
  useEffect(() => {
    if (!shopifyEnabled) return;
    try {
      if (cartId) {
        localStorage.setItem(CART_ID_KEY, cartId);
      } else {
        localStorage.removeItem(CART_ID_KEY);
      }
    } catch {
      // localStorage not available
    }
  }, [cartId, shopifyEnabled]);

  // If the stored cart is no longer valid (null returned from Shopify), clear it
  useEffect(() => {
    if (!shopifyEnabled) return;
    if (cartId && cart === null && !isCartLoading) {
      // Cart expired or not found — clear it so a new one is created on next add
      setCartId(null);
    }
  }, [cart, cartId, isCartLoading, shopifyEnabled]);

  const ensureCart = useCallback(async (): Promise<string> => {
    if (cartId) return cartId;
    const newCart = await createCartMutation.mutateAsync();
    setCartId(newCart.id);
    return newCart.id;
  }, [cartId, createCartMutation]);

  const addToCart = useCallback(
    async (merchandiseId: string, quantity = 1) => {
      if (!shopifyEnabled) return;
      const id = await ensureCart();
      await addToCartMutation.mutateAsync({ cartId: id, merchandiseId, quantity });
    },
    [shopifyEnabled, ensureCart, addToCartMutation]
  );

  const updateLineQuantity = useCallback(
    async (lineId: string, quantity: number) => {
      if (!shopifyEnabled || !cartId) return;
      await updateCartLineMutation.mutateAsync({ cartId, lineId, quantity });
    },
    [shopifyEnabled, cartId, updateCartLineMutation]
  );

  const removeLine = useCallback(
    async (lineId: string) => {
      if (!shopifyEnabled || !cartId) return;
      await removeCartLineMutation.mutateAsync({ cartId, lineId });
    },
    [shopifyEnabled, cartId, removeCartLineMutation]
  );

  const getCheckoutUrl = useCallback((): string | null => {
    return cart?.checkoutUrl ?? null;
  }, [cart]);

  const itemCount =
    cart?.lines.edges.reduce((sum, { node }) => sum + node.quantity, 0) ?? 0;

  const isAddingToCart =
    createCartMutation.isPending ||
    addToCartMutation.isPending ||
    updateCartLineMutation.isPending ||
    removeCartLineMutation.isPending;

  const value: CartContextValue = {
    cart: cart ?? null,
    cartId,
    isLoading: isCartLoading,
    isAddingToCart,
    itemCount,
    addToCart,
    updateLineQuantity,
    removeLine,
    getCheckoutUrl,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
