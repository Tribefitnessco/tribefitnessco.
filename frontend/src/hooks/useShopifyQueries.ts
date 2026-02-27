import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  fetchProducts,
  fetchProductByHandle,
  createCart,
  addCartLines,
  updateCartLines,
  removeCartLines,
  getCart,
  isShopifyConfigured,
} from '../services/shopify';
import type { ShopifyProduct, ShopifyCart } from '../types/shopify';

// ─── Product Queries ──────────────────────────────────────────────────────────

export function useShopifyProducts(first = 20) {
  return useQuery<ShopifyProduct[]>({
    queryKey: ['shopify', 'products', first],
    queryFn: async () => {
      const data = await fetchProducts(first);
      return data.products.edges.map((e) => e.node);
    },
    enabled: isShopifyConfigured(),
    retry: 1,
  });
}

export function useShopifyProduct(handle: string | undefined) {
  return useQuery<ShopifyProduct | null>({
    queryKey: ['shopify', 'product', handle],
    queryFn: async () => {
      if (!handle) return null;
      const data = await fetchProductByHandle(handle);
      return data.productByHandle;
    },
    enabled: isShopifyConfigured() && !!handle,
    retry: 1,
  });
}

// ─── Cart Queries ─────────────────────────────────────────────────────────────

export function useShopifyCart(cartId: string | null) {
  return useQuery<ShopifyCart | null>({
    queryKey: ['shopify', 'cart', cartId],
    queryFn: async () => {
      if (!cartId) return null;
      const data = await getCart(cartId);
      return data.cart;
    },
    enabled: isShopifyConfigured() && !!cartId,
    retry: 1,
    staleTime: 0,
  });
}

// ─── Cart Mutations ───────────────────────────────────────────────────────────

export function useCreateCart() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const data = await createCart();
      if (data.cartCreate.userErrors.length > 0) {
        throw new Error(data.cartCreate.userErrors[0].message);
      }
      return data.cartCreate.cart;
    },
    onSuccess: (cart) => {
      queryClient.setQueryData(['shopify', 'cart', cart.id], cart);
    },
  });
}

export function useAddToCart() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      cartId,
      merchandiseId,
      quantity,
    }: {
      cartId: string;
      merchandiseId: string;
      quantity: number;
    }) => {
      const data = await addCartLines(cartId, [{ merchandiseId, quantity }]);
      if (data.cartLinesAdd.userErrors.length > 0) {
        throw new Error(data.cartLinesAdd.userErrors[0].message);
      }
      return data.cartLinesAdd.cart;
    },
    onSuccess: (cart) => {
      queryClient.setQueryData(['shopify', 'cart', cart.id], cart);
    },
  });
}

export function useUpdateCartLine() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      cartId,
      lineId,
      quantity,
    }: {
      cartId: string;
      lineId: string;
      quantity: number;
    }) => {
      const data = await updateCartLines(cartId, [{ id: lineId, quantity }]);
      if (data.cartLinesUpdate.userErrors.length > 0) {
        throw new Error(data.cartLinesUpdate.userErrors[0].message);
      }
      return data.cartLinesUpdate.cart;
    },
    onSuccess: (cart) => {
      queryClient.setQueryData(['shopify', 'cart', cart.id], cart);
    },
  });
}

export function useRemoveCartLine() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      cartId,
      lineId,
    }: {
      cartId: string;
      lineId: string;
    }) => {
      const data = await removeCartLines(cartId, [lineId]);
      if (data.cartLinesRemove.userErrors.length > 0) {
        throw new Error(data.cartLinesRemove.userErrors[0].message);
      }
      return data.cartLinesRemove.cart;
    },
    onSuccess: (cart) => {
      queryClient.setQueryData(['shopify', 'cart', cart.id], cart);
    },
  });
}
