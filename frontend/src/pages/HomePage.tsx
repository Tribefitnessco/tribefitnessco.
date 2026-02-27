import { useState, useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Zap, Shield, Truck, RotateCcw, SlidersHorizontal } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import BlogCard from "@/components/BlogCard";
import LoadingGrid from "@/components/LoadingGrid";
import { useAllProducts, useAllArticles } from "@/hooks/useQueries";
import { useShopifyProducts } from "@/hooks/useShopifyQueries";
import { isShopifyConfigured } from "@/services/shopify";

const categories = [
  {
    name: "Strength",
    description: "Barbells, dumbbells, and resistance equipment for serious lifters.",
    image: "/assets/generated/category-strength.dim_800x600.jpg",
    href: "/products?category=Strength",
  },
  {
    name: "Cardio",
    description: "Elevate your endurance with premium cardio gear.",
    image: "/assets/generated/category-cardio.dim_800x600.jpg",
    href: "/products?category=Cardio",
  },
  {
    name: "Nutrition",
    description: "Fuel your performance with science-backed supplements.",
    image: "/assets/generated/category-nutrition.dim_800x600.jpg",
    href: "/products?category=Nutrition",
  },
  {
    name: "Apparel",
    description: "Train in gear built for performance and style.",
    image: "/assets/generated/category-gear.dim_800x600.jpg",
    href: "/products?category=Apparel",
  },
];

const features = [
  { icon: Truck, label: "Free Shipping", desc: "On orders over $75" },
  { icon: Shield, label: "Quality Guaranteed", desc: "Premium products only" },
  { icon: Zap, label: "Fast Delivery", desc: "2–5 business days" },
  { icon: RotateCcw, label: "Easy Returns", desc: "30-day return policy" },
];

const SHOP_CATEGORIES = ["All", "Training Equipment", "Apparel", "Supplements", "Nutrition", "Recovery", "Strength", "Cardio"];

export default function HomePage() {
  const shopifyConfigured = isShopifyConfigured();
  const { data: shopifyProducts, isLoading: shopifyLoading } = useShopifyProducts();
  const { data: backendProducts, isLoading: backendLoading } = useAllProducts();
  const { data: articles, isLoading: articlesLoading } = useAllArticles();

  const [shopCategory, setShopCategory] = useState("All");
  const [shopSort, setShopSort] = useState("default");

  const isProductsLoading = shopifyConfigured ? shopifyLoading : backendLoading;

  // Featured products (first 4)
  const featuredProducts = shopifyConfigured
    ? (shopifyProducts ?? []).slice(0, 4)
    : (backendProducts ?? []).slice(0, 4);

  // Shop preview products (up to 12) with filtering/sorting
  const shopPreviewProducts = useMemo(() => {
    if (shopifyConfigured) {
      let products = shopifyProducts ?? [];
      if (shopCategory !== "All") {
        products = products.filter(
          (p) => p.productType?.toLowerCase() === shopCategory.toLowerCase()
        );
      }
      return products.slice(0, 12);
    } else {
      let products = backendProducts ?? [];
      if (shopCategory !== "All") {
        products = products.filter((p) => p.category === shopCategory);
      }
      if (shopSort === "price-asc") {
        products = [...products].sort((a, b) => Number(a.price) - Number(b.price));
      } else if (shopSort === "price-desc") {
        products = [...products].sort((a, b) => Number(b.price) - Number(a.price));
      } else if (shopSort === "rating") {
        products = [...products].sort((a, b) => b.rating - a.rating);
      }
      return products.slice(0, 12);
    }
  }, [shopifyConfigured, shopifyProducts, backendProducts, shopCategory, shopSort]);

  const featuredArticles = (articles ?? []).slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <HeroSection />

      {/* Features Strip */}
      <section className="bg-tribe-charcoal border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
            {features.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-center gap-3 px-6 py-5">
                <Icon className="w-6 h-6 text-tribe-orange flex-shrink-0" />
                <div>
                  <div className="font-condensed font-semibold text-sm text-white tracking-wide uppercase">
                    {label}
                  </div>
                  <div className="font-body text-xs text-white/50">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-20 bg-tribe-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-6 h-0.5 bg-tribe-orange" />
                <span className="font-condensed text-tribe-orange text-xs font-semibold tracking-tribe uppercase">
                  Browse
                </span>
              </div>
              <h2 className="font-display text-5xl text-tribe-black tracking-widest">
                SHOP BY CATEGORY
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden sm:flex items-center gap-2 font-condensed text-sm font-semibold tracking-tribe uppercase text-tribe-orange hover:text-tribe-orange-dark transition-colors"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <CategoryCard key={cat.name} {...cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-6 h-0.5 bg-tribe-orange" />
                <span className="font-condensed text-tribe-orange text-xs font-semibold tracking-tribe uppercase">
                  Top Picks
                </span>
              </div>
              <h2 className="font-display text-5xl text-tribe-black tracking-widest">
                FEATURED PRODUCTS
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden sm:flex items-center gap-2 font-condensed text-sm font-semibold tracking-tribe uppercase text-tribe-orange hover:text-tribe-orange-dark transition-colors"
            >
              Shop All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {isProductsLoading ? (
            <LoadingGrid count={4} cols="4" />
          ) : featuredProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="font-condensed text-tribe-mid-gray tracking-wide uppercase">
                No products yet. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {shopifyConfigured
                ? featuredProducts.map((p: any) => (
                    <ProductCard key={p.id} variant="shopify" product={p} />
                  ))
                : featuredProducts.map((p: any) => (
                    <ProductCard key={p.id} variant="backend" product={p} />
                  ))}
            </div>
          )}

          {/* View All Products CTA */}
          <div className="mt-10 text-center sm:hidden">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 font-condensed text-sm font-semibold tracking-tribe uppercase text-tribe-orange hover:text-tribe-orange-dark transition-colors"
            >
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Shop Preview — Full Catalog Teaser */}
      <section className="py-20 bg-tribe-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-6 h-0.5 bg-tribe-orange" />
                <span className="font-condensed text-tribe-orange text-xs font-semibold tracking-tribe uppercase">
                  Full Catalog
                </span>
              </div>
              <h2 className="font-display text-5xl text-tribe-black tracking-widest">
                SHOP THE COLLECTION
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden sm:flex items-center gap-2 font-condensed text-sm font-semibold tracking-tribe uppercase text-tribe-orange hover:text-tribe-orange-dark transition-colors"
            >
              View Full Catalog
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Filters Row */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            {/* Category Pills */}
            <div className="flex flex-wrap gap-2 flex-1">
              {SHOP_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setShopCategory(cat)}
                  className={`px-4 py-2 font-condensed text-xs font-semibold tracking-tribe uppercase transition-all duration-150 ${
                    shopCategory === cat
                      ? "bg-tribe-orange text-white"
                      : "bg-white border border-tribe-light-gray text-tribe-mid-gray hover:border-tribe-orange hover:text-tribe-orange"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort Dropdown (backend only) */}
            {!shopifyConfigured && (
              <div className="flex items-center gap-2 flex-shrink-0">
                <SlidersHorizontal className="w-4 h-4 text-tribe-mid-gray" />
                <select
                  value={shopSort}
                  onChange={(e) => setShopSort(e.target.value)}
                  className="px-3 py-2 bg-white border border-tribe-light-gray font-condensed text-sm text-tribe-black focus:outline-none focus:border-tribe-orange transition-colors tracking-wide"
                >
                  <option value="default">Sort: Default</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            )}
          </div>

          {/* Product Grid */}
          {isProductsLoading ? (
            <LoadingGrid count={8} cols="4" />
          ) : shopPreviewProducts.length === 0 ? (
            <div className="text-center py-16 bg-white border border-tribe-light-gray">
              <p className="font-display text-2xl text-tribe-mid-gray tracking-widest mb-2">
                NO PRODUCTS IN THIS CATEGORY
              </p>
              <button
                onClick={() => setShopCategory("All")}
                className="mt-3 font-condensed text-xs text-tribe-orange font-semibold tracking-tribe uppercase hover:text-tribe-orange-dark transition-colors"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {shopifyConfigured
                ? shopPreviewProducts.map((p: any) => (
                    <ProductCard key={p.id} variant="shopify" product={p} />
                  ))
                : shopPreviewProducts.map((p: any) => (
                    <ProductCard key={p.id} variant="backend" product={p} />
                  ))}
            </div>
          )}

          {/* View Full Catalog CTA */}
          <div className="mt-10 text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-3 px-10 py-4 bg-tribe-black hover:bg-tribe-charcoal text-white font-condensed font-semibold text-sm tracking-tribe uppercase transition-all duration-200 hover:-translate-y-0.5 shadow-card-hover"
            >
              View Full Catalog
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Training Blog Preview */}
      {(articlesLoading || featuredArticles.length > 0) && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-6 h-0.5 bg-tribe-orange" />
                  <span className="font-condensed text-tribe-orange text-xs font-semibold tracking-tribe uppercase">
                    Knowledge
                  </span>
                </div>
                <h2 className="font-display text-5xl text-tribe-black tracking-widest">
                  TRAINING TIPS
                </h2>
              </div>
              <Link
                to="/blog"
                className="hidden sm:flex items-center gap-2 font-condensed text-sm font-semibold tracking-tribe uppercase text-tribe-orange hover:text-tribe-orange-dark transition-colors"
              >
                All Articles
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {articlesLoading ? (
              <LoadingGrid count={3} cols="3" />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {featuredArticles.map((article) => (
                  <BlogCard key={article.id} article={article} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="relative py-24 bg-tribe-black overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/assets/generated/hero-fitness-bg.dim_1920x900.png')" }}
        />
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-tribe-orange" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-6xl sm:text-7xl text-white tracking-widest mb-4">
            READY TO JOIN THE TRIBE?
          </h2>
          <p className="font-body text-white/60 text-lg mb-10 max-w-xl mx-auto">
            Thousands of athletes trust Tribe Fitness Co. for their training needs. Start your journey today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-10 py-4 bg-tribe-orange hover:bg-tribe-orange-dark text-white font-condensed font-semibold text-base tracking-tribe uppercase transition-all duration-200 shadow-orange hover:-translate-y-0.5"
            >
              Shop Now
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-10 py-4 border-2 border-white/30 hover:border-tribe-orange text-white hover:text-tribe-orange font-condensed font-semibold text-base tracking-tribe uppercase transition-all duration-200"
            >
              Our Story
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
