// Shopify Storefront API TypeScript types

export interface MoneyV2 {
  amount: string;
  currencyCode: string;
}

export interface ShopifyImage {
  url: string;
  altText: string | null;
  width?: number;
  height?: number;
}

export interface SelectedOption {
  name: string;
  value: string;
}

export interface ShopifyProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: MoneyV2;
  compareAtPrice: MoneyV2 | null;
  selectedOptions: SelectedOption[];
}

export interface ShopifyProduct {
  id: string;
  title: string;
  handle: string;
  description: string;
  productType: string;
  tags: string[];
  images: {
    edges: Array<{ node: ShopifyImage }>;
  };
  variants: {
    edges: Array<{ node: ShopifyProductVariant }>;
  };
  priceRange: {
    minVariantPrice: MoneyV2;
    maxVariantPrice: MoneyV2;
  };
}

export interface CartCost {
  subtotalAmount: MoneyV2;
  totalAmount: MoneyV2;
}

export interface CartLineProduct {
  title: string;
  handle: string;
  images: {
    edges: Array<{ node: ShopifyImage }>;
  };
}

export interface CartLineMerchandise {
  id: string;
  title: string;
  price: MoneyV2;
  product: CartLineProduct;
}

export interface CartLine {
  id: string;
  quantity: number;
  merchandise: CartLineMerchandise;
  cost: {
    totalAmount: MoneyV2;
  };
}

export interface ShopifyCart {
  id: string;
  checkoutUrl: string;
  cost: CartCost;
  lines: {
    edges: Array<{ node: CartLine }>;
  };
}

// GraphQL Response wrappers

export interface ShopifyProductsResponse {
  products: {
    edges: Array<{ node: ShopifyProduct }>;
  };
}

export interface ShopifyProductResponse {
  productByHandle: ShopifyProduct | null;
}

export interface ShopifyCartCreateResponse {
  cartCreate: {
    cart: ShopifyCart;
    userErrors: Array<{ field: string[]; message: string }>;
  };
}

export interface ShopifyCartLinesAddResponse {
  cartLinesAdd: {
    cart: ShopifyCart;
    userErrors: Array<{ field: string[]; message: string }>;
  };
}

export interface ShopifyCartLinesUpdateResponse {
  cartLinesUpdate: {
    cart: ShopifyCart;
    userErrors: Array<{ field: string[]; message: string }>;
  };
}

export interface ShopifyCartLinesRemoveResponse {
  cartLinesRemove: {
    cart: ShopifyCart;
    userErrors: Array<{ field: string[]; message: string }>;
  };
}

export interface ShopifyCartResponse {
  cart: ShopifyCart | null;
}
