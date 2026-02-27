import { useParams, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Star, ShoppingCart, ExternalLink, CheckCircle, Zap } from "lucide-react";
import { useProduct } from "@/hooks/useQueries";
import { useShopifyProduct } from "@/hooks/useShopifyQueries";
import { useCart } from "@/contexts/CartContext";
import { isShopifyConfigured } from "@/services/shopify";
import { Skeleton } from "@/components/ui/skeleton";

function formatPrice(amount: number, currency: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}

function StarRating({ rating, count }: { rating: number; count?: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating
                ? "fill-tribe-orange text-tribe-orange"
                : "fill-tribe-light-gray text-tribe-light-gray"
            }`}
          />
        ))}
      </div>
      {count !== undefined && (
        <span className="font-body text-sm text-tribe-mid-gray">
          ({count.toLocaleString()} reviews)
        </span>
      )}
    </div>
  );
}

function ShopifyProductDetail({ handle }: { handle: string }) {
  const { data: product, isLoading, error } = useShopifyProduct(handle);
  const { addToCart, isAddingToCart } = useCart();
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (isLoading) return <ProductDetailSkeleton />;
  if (error || !product) return <ProductNotFound />;

  const variants = product.variants?.edges?.map((e) => e.node) ?? [];
  const selectedVariant = variants[selectedVariantIndex];
  const images = product.images?.edges?.map((e) => e.node) ?? [];
  const price = selectedVariant?.price ? parseFloat(selectedVariant.price.amount) : 0;
  const compareAtPrice = selectedVariant?.compareAtPrice
    ? parseFloat(selectedVariant.compareAtPrice.amount)
    : null;
  const isOnSale = compareAtPrice !== null && compareAtPrice > price;
  const currencyCode = selectedVariant?.price?.currencyCode ?? "USD";

  const handleAddToCart = async () => {
    if (!selectedVariant?.id) return;
    await addToCart(selectedVariant.id, 1);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  return (
    <main className="min-h-screen bg-tribe-off-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-8 font-condensed text-xs tracking-tribe uppercase text-tribe-mid-gray">
          <Link to="/" className="hover:text-tribe-orange transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/products" className="hover:text-tribe-orange transition-colors">
            Products
          </Link>
          <span>/</span>
          <span className="text-tribe-black">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-3">
            <div className="aspect-square bg-white border border-tribe-light-gray overflow-hidden">
              <img
                src={
                  images[selectedImageIndex]?.url ??
                  "/assets/generated/hero-fitness.dim_1600x700.png"
                }
                alt={images[selectedImageIndex]?.altText ?? product.title}
                className="w-full h-full object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImageIndex(i)}
                    className={`flex-shrink-0 w-16 h-16 border-2 overflow-hidden transition-colors ${
                      i === selectedImageIndex
                        ? "border-tribe-orange"
                        : "border-tribe-light-gray hover:border-tribe-orange/50"
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.altText ?? ""}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {product.productType && (
              <div className="font-condensed text-xs text-tribe-orange tracking-tribe uppercase">
                {product.productType}
              </div>
            )}
            <h1 className="font-display text-5xl text-tribe-black tracking-widest leading-tight">
              {product.title.toUpperCase()}
            </h1>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="font-condensed font-bold text-3xl text-tribe-black">
                {formatPrice(price, currencyCode)}
              </span>
              {isOnSale && compareAtPrice !== null && (
                <>
                  <span className="font-condensed text-xl text-tribe-mid-gray line-through">
                    {formatPrice(compareAtPrice, currencyCode)}
                  </span>
                  <span className="bg-tribe-orange text-white font-condensed text-xs font-semibold tracking-tribe uppercase px-2 py-1">
                    Sale
                  </span>
                </>
              )}
            </div>

            {/* Variants */}
            {variants.length > 1 && (
              <div className="space-y-2">
                <label className="font-condensed text-xs font-semibold tracking-tribe uppercase text-tribe-dark-gray">
                  Select Option
                </label>
                <div className="flex flex-wrap gap-2">
                  {variants.map((variant, i) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariantIndex(i)}
                      className={`px-4 py-2 font-condensed text-sm font-semibold tracking-wide border-2 transition-all duration-150 ${
                        i === selectedVariantIndex
                          ? "border-tribe-orange bg-tribe-orange text-white"
                          : "border-tribe-light-gray text-tribe-dark-gray hover:border-tribe-orange"
                      }`}
                    >
                      {variant.title}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={isAddingToCart || !selectedVariant?.id}
              className="w-full flex items-center justify-center gap-3 py-4 bg-tribe-orange hover:bg-tribe-orange-dark disabled:opacity-60 disabled:cursor-not-allowed text-white font-condensed font-semibold text-base tracking-tribe uppercase transition-all duration-200 shadow-orange"
            >
              {isAddingToCart ? (
                <>
                  <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Adding...
                </>
              ) : addedToCart ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Added to Cart!
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </>
              )}
            </button>

            {/* Description */}
            {product.description && (
              <div className="border-t border-tribe-light-gray pt-6">
                <h3 className="font-condensed font-semibold text-sm tracking-tribe uppercase text-tribe-dark-gray mb-3">
                  Description
                </h3>
                <p className="font-body text-tribe-mid-gray text-sm leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function BackendProductDetail({ id }: { id: string }) {
  const { data: product, isLoading, error } = useProduct(id);

  if (isLoading) return <ProductDetailSkeleton />;
  if (error || !product) return <ProductNotFound />;

  const imageUrl = product.image.getDirectURL();
  const price = Number(product.price) / 100;

  return (
    <main className="min-h-screen bg-tribe-off-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-8 font-condensed text-xs tracking-tribe uppercase text-tribe-mid-gray">
          <Link to="/" className="hover:text-tribe-orange transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/products" className="hover:text-tribe-orange transition-colors">
            Products
          </Link>
          <span>/</span>
          <span className="text-tribe-black">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="aspect-square bg-white border border-tribe-light-gray overflow-hidden">
            <img
              src={imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src =
                  "/assets/generated/hero-fitness.dim_1600x700.png";
              }}
            />
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div className="font-condensed text-xs text-tribe-orange tracking-tribe uppercase">
              {product.category}
            </div>
            <h1 className="font-display text-5xl text-tribe-black tracking-widest leading-tight">
              {product.name.toUpperCase()}
            </h1>

            <StarRating
              rating={product.rating}
              count={Number(product.reviewCount)}
            />

            <div className="flex items-baseline gap-3">
              <span className="font-condensed font-bold text-3xl text-tribe-black">
                ${price.toFixed(2)}
              </span>
              {product.discountBadge && (
                <span className="bg-tribe-orange text-white font-condensed text-xs font-semibold tracking-tribe uppercase px-2 py-1">
                  {product.discountBadge}
                </span>
              )}
            </div>

            <p className="font-body text-tribe-mid-gray text-sm leading-relaxed">
              {product.description}
            </p>

            {/* Key Benefits */}
            {product.keyBenefits.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-condensed font-semibold text-xs tracking-tribe uppercase text-tribe-dark-gray">
                  Key Benefits
                </h3>
                <ul className="space-y-2">
                  {product.keyBenefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Zap className="w-4 h-4 text-tribe-orange flex-shrink-0 mt-0.5" />
                      <span className="font-body text-sm text-tribe-dark-gray">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <a
              href={product.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 bg-tribe-orange hover:bg-tribe-orange-dark text-white font-condensed font-semibold text-base tracking-tribe uppercase transition-all duration-200 shadow-orange"
            >
              Shop Now
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}

function ProductDetailSkeleton() {
  return (
    <main className="min-h-screen bg-tribe-off-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Skeleton className="aspect-square" />
          <div className="space-y-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
        </div>
      </div>
    </main>
  );
}

function ProductNotFound() {
  return (
    <main className="min-h-screen bg-tribe-off-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-display text-5xl text-tribe-black tracking-widest mb-4">
          PRODUCT NOT FOUND
        </h1>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 font-condensed text-sm font-semibold tracking-tribe uppercase text-tribe-orange hover:text-tribe-orange-dark transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>
      </div>
    </main>
  );
}

export default function ProductDetailPage() {
  const { productId } = useParams({ strict: false }) as { productId: string };
  const shopifyConfigured = isShopifyConfigured();

  if (shopifyConfigured) {
    return <ShopifyProductDetail handle={productId} />;
  }
  return <BackendProductDetail id={productId} />;
}
