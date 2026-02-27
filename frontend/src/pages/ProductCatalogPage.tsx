import { useState, useMemo } from "react";
import { useSearch } from "@tanstack/react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import LoadingGrid from "@/components/LoadingGrid";
import { useAllProducts } from "@/hooks/useQueries";
import { useShopifyProducts } from "@/hooks/useShopifyQueries";
import { isShopifyConfigured } from "@/services/shopify";

const FITNESS_CATEGORIES = [
  "All",
  "Training Equipment",
  "Apparel",
  "Supplements",
  "Nutrition",
  "Recovery",
  "Cardio",
  "Strength",
  "Flexibility",
  "Accessories",
];

export default function ProductCatalogPage() {
  const shopifyConfigured = isShopifyConfigured();
  const { data: shopifyProducts, isLoading: shopifyLoading, error: shopifyError } = useShopifyProducts();
  const { data: backendProducts, isLoading: backendLoading, error: backendError } = useAllProducts();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const isLoading = shopifyConfigured ? shopifyLoading : backendLoading;
  const error = shopifyConfigured ? shopifyError : backendError;

  const filteredProducts = useMemo(() => {
    if (shopifyConfigured) {
      let products = shopifyProducts ?? [];
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        products = products.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.description?.toLowerCase().includes(q) ||
            p.productType?.toLowerCase().includes(q)
        );
      }
      if (selectedCategory !== "All") {
        products = products.filter(
          (p) => p.productType?.toLowerCase() === selectedCategory.toLowerCase()
        );
      }
      return products;
    } else {
      let products = backendProducts ?? [];
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        products = products.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        );
      }
      if (selectedCategory !== "All") {
        products = products.filter((p) => p.category === selectedCategory);
      }
      if (sortBy === "price-asc") {
        products = [...products].sort((a, b) => Number(a.price) - Number(b.price));
      } else if (sortBy === "price-desc") {
        products = [...products].sort((a, b) => Number(b.price) - Number(a.price));
      } else if (sortBy === "rating") {
        products = [...products].sort((a, b) => b.rating - a.rating);
      }
      return products;
    }
  }, [shopifyConfigured, shopifyProducts, backendProducts, selectedCategory, searchQuery, sortBy]);

  return (
    <main className="min-h-screen bg-tribe-off-white">
      {/* Page Header */}
      <div className="bg-tribe-black py-16 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-tribe-orange" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-0.5 bg-tribe-orange" />
            <span className="font-condensed text-tribe-orange text-xs font-semibold tracking-tribe uppercase">
              Tribe Fitness Co.
            </span>
          </div>
          <h1 className="font-display text-6xl text-white tracking-widest">ALL PRODUCTS</h1>
          <p className="font-body text-white/50 mt-2">
            Premium gear and supplements for serious athletes.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filters Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-tribe-mid-gray" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-3 bg-white border border-tribe-light-gray font-body text-sm text-tribe-black placeholder-tribe-mid-gray focus:outline-none focus:border-tribe-orange transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-tribe-mid-gray hover:text-tribe-black"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort */}
          {!shopifyConfigured && (
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-tribe-mid-gray flex-shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-3 bg-white border border-tribe-light-gray font-condensed text-sm text-tribe-black focus:outline-none focus:border-tribe-orange transition-colors tracking-wide"
              >
                <option value="default">Sort: Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          )}
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FITNESS_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 font-condensed text-xs font-semibold tracking-tribe uppercase transition-all duration-150 ${
                selectedCategory === cat
                  ? "bg-tribe-orange text-white"
                  : "bg-white border border-tribe-light-gray text-tribe-mid-gray hover:border-tribe-orange hover:text-tribe-orange"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results Count */}
        {!isLoading && (
          <p className="font-condensed text-xs text-tribe-mid-gray tracking-tribe uppercase mb-6">
            {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"} found
          </p>
        )}

        {/* Product Grid */}
        {isLoading ? (
          <LoadingGrid count={8} cols="4" />
        ) : error ? (
          <div className="text-center py-20">
            <p className="font-condensed text-destructive tracking-wide uppercase">
              Failed to load products. Please try again.
            </p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-display text-3xl text-tribe-mid-gray tracking-widest mb-3">
              NO PRODUCTS FOUND
            </p>
            <p className="font-body text-tribe-mid-gray text-sm">
              Try adjusting your search or filter criteria.
            </p>
            <button
              onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
              className="mt-4 font-condensed text-xs text-tribe-orange font-semibold tracking-tribe uppercase hover:text-tribe-orange-dark transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {shopifyConfigured
              ? filteredProducts.map((p: any) => (
                  <ProductCard key={p.id} variant="shopify" product={p} />
                ))
              : filteredProducts.map((p: any) => (
                  <ProductCard key={p.id} variant="backend" product={p} />
                ))}
          </div>
        )}
      </div>
    </main>
  );
}
