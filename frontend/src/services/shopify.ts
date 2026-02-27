import type {
  ShopifyProductsResponse,
  ShopifyProductResponse,
  ShopifyCartCreateResponse,
  ShopifyCartLinesAddResponse,
  ShopifyCartLinesUpdateResponse,
  ShopifyCartLinesRemoveResponse,
  ShopifyCartResponse,
} from '../types/shopify';

// ─── Configuration ────────────────────────────────────────────────────────────

const STORE_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN as string | undefined;
const STOREFRONT_ACCESS_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN as string | undefined;

export function isShopifyConfigured(): boolean {
  return !!(STORE_DOMAIN && STOREFRONT_ACCESS_TOKEN);
}

const SHOPIFY_ENDPOINT = STORE_DOMAIN
  ? `https://${STORE_DOMAIN}/api/2023-10/graphql.json`
  : '';

// ─── Core Fetch ───────────────────────────────────────────────────────────────

async function shopifyGraphQLFetch<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  if (!isShopifyConfigured()) {
    throw new Error('Shopify is not configured. Set VITE_SHOPIFY_STORE_DOMAIN and VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN.');
  }

  const response = await fetch(SHOPIFY_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': STOREFRONT_ACCESS_TOKEN!,
      'Authorization': `Bearer ${STOREFRONT_ACCESS_TOKEN!}`,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error(`Shopify API error: ${response.status} ${response.statusText}`);
  }

  const json = await response.json();

  if (json.errors && json.errors.length > 0) {
    throw new Error(`Shopify GraphQL error: ${json.errors[0].message}`);
  }

  return json.data as T;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function formatMoney(amount: string, currencyCode: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
  }).format(parseFloat(amount));
}

// ─── Shared GraphQL Fragments ─────────────────────────────────────────────────

const PRODUCT_FIELDS = `
  id
  title
  handle
  description
  productType
  tags
  images(first: 5) {
    edges {
      node {
        url
        altText
        width
        height
      }
    }
  }
  variants(first: 20) {
    edges {
      node {
        id
        title
        availableForSale
        price {
          amount
          currencyCode
        }
        compareAtPrice {
          amount
          currencyCode
        }
        selectedOptions {
          name
          value
        }
      }
    }
  }
  priceRange {
    minVariantPrice {
      amount
      currencyCode
    }
    maxVariantPrice {
      amount
      currencyCode
    }
  }
`;

const CART_FIELDS = `
  id
  checkoutUrl
  cost {
    subtotalAmount {
      amount
      currencyCode
    }
    totalAmount {
      amount
      currencyCode
    }
  }
  lines(first: 50) {
    edges {
      node {
        id
        quantity
        merchandise {
          ... on ProductVariant {
            id
            title
            price {
              amount
              currencyCode
            }
            product {
              title
              handle
              images(first: 1) {
                edges {
                  node {
                    url
                    altText
                  }
                }
              }
            }
          }
        }
        cost {
          totalAmount {
            amount
            currencyCode
          }
        }
      }
    }
  }
`;

// ─── Product Queries ──────────────────────────────────────────────────────────

export async function fetchProducts(first = 20): Promise<ShopifyProductsResponse> {
  const query = `
    query GetProducts($first: Int!) {
      products(first: $first) {
        edges {
          node {
            ${PRODUCT_FIELDS}
          }
        }
      }
    }
  `;
  return shopifyGraphQLFetch<ShopifyProductsResponse>(query, { first });
}

export async function fetchProductByHandle(handle: string): Promise<ShopifyProductResponse> {
  const query = `
    query GetProductByHandle($handle: String!) {
      productByHandle(handle: $handle) {
        ${PRODUCT_FIELDS}
      }
    }
  `;
  return shopifyGraphQLFetch<ShopifyProductResponse>(query, { handle });
}

// ─── Cart Mutations ───────────────────────────────────────────────────────────

export async function createCart(): Promise<ShopifyCartCreateResponse> {
  const mutation = `
    mutation CartCreate {
      cartCreate {
        cart {
          ${CART_FIELDS}
        }
        userErrors {
          field
          message
        }
      }
    }
  `;
  return shopifyGraphQLFetch<ShopifyCartCreateResponse>(mutation);
}

export async function addCartLines(
  cartId: string,
  lines: Array<{ merchandiseId: string; quantity: number }>
): Promise<ShopifyCartLinesAddResponse> {
  const mutation = `
    mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart {
          ${CART_FIELDS}
        }
        userErrors {
          field
          message
        }
      }
    }
  `;
  return shopifyGraphQLFetch<ShopifyCartLinesAddResponse>(mutation, { cartId, lines });
}

export async function updateCartLines(
  cartId: string,
  lines: Array<{ id: string; quantity: number }>
): Promise<ShopifyCartLinesUpdateResponse> {
  const mutation = `
    mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart {
          ${CART_FIELDS}
        }
        userErrors {
          field
          message
        }
      }
    }
  `;
  return shopifyGraphQLFetch<ShopifyCartLinesUpdateResponse>(mutation, { cartId, lines });
}

export async function removeCartLines(
  cartId: string,
  lineIds: string[]
): Promise<ShopifyCartLinesRemoveResponse> {
  const mutation = `
    mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart {
          ${CART_FIELDS}
        }
        userErrors {
          field
          message
        }
      }
    }
  `;
  return shopifyGraphQLFetch<ShopifyCartLinesRemoveResponse>(mutation, { cartId, lineIds });
}

export async function getCart(cartId: string): Promise<ShopifyCartResponse> {
  const query = `
    query GetCart($cartId: ID!) {
      cart(id: $cartId) {
        ${CART_FIELDS}
      }
    }
  `;
  return shopifyGraphQLFetch<ShopifyCartResponse>(query, { cartId });
}
