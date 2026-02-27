import { Link } from "@tanstack/react-router";
import { ShoppingCart, Star, ExternalLink } from "lucide-react";
import { Product } from "@/backend";
import { ShopifyProduct } from "@/types/shopify";
import { useCart } from "@/contexts/CartContext";

export type ProductCardProps =
  | { product: Product; variant?: "backend" }
  | { product: ShopifyProduct; variant: "shopify" };

function formatPrice(amount: number, currency: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-3 h-3 ${
            star <= rating
              ? "fill-tribe-orange text-tribe-orange"
              : "fill-tribe-light-gray text-tribe-light-gray"
          }`}
        />
      ))}
    </div>
  );
}

function BackendProductCard({ product }: { product: Product }) {
  const imageUrl = product.image.getDirectURL();
  const price = Number(product.price) / 100;

  return (
    <div className="group bg-white border border-tribe-light-gray hover:border-tribe-orange/30 transition-all duration-300 hover-lift overflow-hidden">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-tribe-light-gray">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              "/assets/generated/hero-fitness.dim_1600x700.png";
          }}
        />
        {product.discountBadge && (
          <div className="absolute top-3 left-3 bg-tribe-orange text-white font-condensed text-xs font-semibold tracking-tribe uppercase px-2 py-1">
            {product.discountBadge}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        <div className="font-condensed text-xs text-tribe-mid-gray tracking-tribe uppercase mb-1">
          {product.category}
        </div>

        {/* Name */}
        <h3 className="font-condensed font-semibold text-base text-tribe-black leading-tight mb-2 line-clamp-2 group-hover:text-tribe-orange transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={product.rating} />
          <span className="font-body text-xs text-tribe-mid-gray">
            ({Number(product.reviewCount).toLocaleString()})
          </span>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between">
          <span className="font-condensed font-bold text-xl text-tribe-black">
            ${price.toFixed(2)}
          </span>
          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-tribe-orange hover:bg-tribe-orange-dark text-white font-condensed text-xs font-semibold tracking-tribe uppercase transition-colors duration-200"
          >
            Shop Now
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

function ShopifyProductCard({ product }: { product: ShopifyProduct }) {
  const { addToCart, isAddingToCart } = useCart();
  const imageUrl =
    product.images?.edges?.[0]?.node?.url ??
    "/assets/generated/hero-fitness.dim_1600x700.png";
  const imageAlt =
    product.images?.edges?.[0]?.node?.altText ?? product.title;
  const firstVariant = product.variants?.edges?.[0]?.node;
  const price = firstVariant?.price ? parseFloat(firstVariant.price.amount) : 0;
  const compareAtPrice = firstVariant?.compareAtPrice
    ? parseFloat(firstVariant.compareAtPrice.amount)
    : null;
  const isOnSale = compareAtPrice !== null && compareAtPrice > price;
  const currencyCode = firstVariant?.price?.currencyCode ?? "USD";

  const handleAddToCart = () => {
    if (firstVariant?.id) {
      addToCart(firstVariant.id, 1);
    }
  };

  return (
    <div className="group bg-white border border-tribe-light-gray hover:border-tribe-orange/30 transition-all duration-300 hover-lift overflow-hidden">
      {/* Image */}
      <Link
        to="/products/$productId"
        params={{ productId: product.handle }}
        className="block relative aspect-square overflow-hidden bg-tribe-light-gray"
      >
        <img
          src={imageUrl}
          alt={imageAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {isOnSale && (
          <div className="absolute top-3 left-3 bg-tribe-orange text-white font-condensed text-xs font-semibold tracking-tribe uppercase px-2 py-1">
            Sale
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Product Type */}
        {product.productType && (
          <div className="font-condensed text-xs text-tribe-mid-gray tracking-tribe uppercase mb-1">
            {product.productType}
          </div>
        )}

        {/* Title */}
        <Link
          to="/products/$productId"
          params={{ productId: product.handle }}
        >
          <h3 className="font-condensed font-semibold text-base text-tribe-black leading-tight mb-3 line-clamp-2 group-hover:text-tribe-orange transition-colors">
            {product.title}
          </h3>
        </Link>

        {/* Price & CTA */}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-condensed font-bold text-xl text-tribe-black">
              {formatPrice(price, currencyCode)}
            </span>
            {isOnSale && compareAtPrice !== null && (
              <span className="font-condensed text-sm text-tribe-mid-gray line-through">
                {formatPrice(compareAtPrice, currencyCode)}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={isAddingToCart || !firstVariant?.id}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-tribe-orange hover:bg-tribe-orange-dark disabled:opacity-50 disabled:cursor-not-allowed text-white font-condensed text-xs font-semibold tracking-tribe uppercase transition-colors duration-200"
          >
            {isAddingToCart ? (
              <span className="w-3 h-3 border border-white/40 border-t-white rounded-full animate-spin" />
            ) : (
              <ShoppingCart className="w-3 h-3" />
            )}
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProductCard(props: ProductCardProps) {
  if (props.variant === "shopify") {
    return <ShopifyProductCard product={props.product} />;
  }
  return <BackendProductCard product={props.product as Product} />;
}
