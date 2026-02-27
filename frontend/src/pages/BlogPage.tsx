import { Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, User } from "lucide-react";
import BlogCard from "@/components/BlogCard";
import LoadingGrid from "@/components/LoadingGrid";
import { useAllArticles } from "@/hooks/useQueries";

export default function BlogPage() {
  const { data: articles, isLoading, error } = useAllArticles();

  const featuredArticle = articles?.[0];
  const gridArticles = articles?.slice(1) ?? [];

  return (
    <main className="min-h-screen bg-tribe-off-white">
      {/* Page Header */}
      <div className="bg-tribe-black py-16 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-tribe-orange" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-0.5 bg-tribe-orange" />
            <span className="font-condensed text-tribe-orange text-xs font-semibold tracking-tribe uppercase">
              Knowledge Hub
            </span>
          </div>
          <h1 className="font-display text-6xl text-white tracking-widest">
            TRAINING BLOG
          </h1>
          <p className="font-body text-white/50 mt-2">
            Expert tips, workout guides, and nutrition advice for serious athletes.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isLoading ? (
          <LoadingGrid count={6} cols="3" />
        ) : error ? (
          <div className="text-center py-20">
            <p className="font-condensed text-destructive tracking-wide uppercase">
              Failed to load articles. Please try again.
            </p>
          </div>
        ) : !articles || articles.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-display text-3xl text-tribe-mid-gray tracking-widest mb-3">
              NO ARTICLES YET
            </p>
            <p className="font-body text-tribe-mid-gray text-sm">
              Check back soon for training tips and guides.
            </p>
          </div>
        ) : (
          <>
            {/* Featured Article */}
            {featuredArticle && (
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-6 h-0.5 bg-tribe-orange" />
                  <span className="font-condensed text-tribe-orange text-xs font-semibold tracking-tribe uppercase">
                    Featured
                  </span>
                </div>
                <Link
                  to="/blog/$articleId"
                  params={{ articleId: featuredArticle.id }}
                  className="group grid grid-cols-1 lg:grid-cols-2 bg-white border border-tribe-light-gray hover:border-tribe-orange/30 transition-all duration-300 overflow-hidden hover-lift"
                >
                  <div className="aspect-video lg:aspect-auto overflow-hidden bg-tribe-light-gray">
                    <img
                      src={featuredArticle.image.getDirectURL()}
                      alt={featuredArticle.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          "/assets/generated/hero-fitness.dim_1600x700.png";
                      }}
                    />
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-1.5 text-tribe-mid-gray">
                        <User className="w-3 h-3" />
                        <span className="font-condensed text-xs tracking-wide">
                          {featuredArticle.author}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-tribe-mid-gray">
                        <Calendar className="w-3 h-3" />
                        <span className="font-condensed text-xs tracking-wide">
                          {featuredArticle.date}
                        </span>
                      </div>
                    </div>
                    <h2 className="font-display text-4xl text-tribe-black tracking-widest leading-tight mb-4 group-hover:text-tribe-orange transition-colors">
                      {featuredArticle.title.toUpperCase()}
                    </h2>
                    <p className="font-body text-tribe-mid-gray text-sm leading-relaxed mb-6 line-clamp-3">
                      {featuredArticle.excerpt}
                    </p>
                    <div className="inline-flex items-center gap-2 text-tribe-orange font-condensed text-xs font-semibold tracking-tribe uppercase">
                      Read Article
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </Link>
              </div>
            )}

            {/* Articles Grid */}
            {gridArticles.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-6 h-0.5 bg-tribe-orange" />
                  <span className="font-condensed text-tribe-orange text-xs font-semibold tracking-tribe uppercase">
                    All Articles
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {gridArticles.map((article) => (
                    <BlogCard key={article.id} article={article} />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
