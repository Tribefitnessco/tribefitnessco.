import { useParams, Link } from "@tanstack/react-router";
import { Calendar, User, ArrowLeft, BookOpen } from "lucide-react";
import { useArticle, useAllArticles } from "@/hooks/useQueries";
import BlogCard from "@/components/BlogCard";
import { Skeleton } from "@/components/ui/skeleton";

export default function ArticleDetailPage() {
  const { articleId } = useParams({ strict: false }) as { articleId: string };
  const { data: article, isLoading, isError } = useArticle(articleId);
  const { data: allArticles } = useAllArticles();

  if (isLoading) {
    return (
      <main className="container mx-auto px-6 lg:px-12 py-12 max-w-4xl">
        <Skeleton className="h-6 w-48 mb-8" />
        <Skeleton className="h-12 w-3/4 mb-4" />
        <Skeleton className="h-4 w-1/2 mb-8" />
        <Skeleton className="aspect-video w-full rounded-2xl mb-8" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </main>
    );
  }

  if (isError || !article) {
    return (
      <main className="container mx-auto px-6 lg:px-12 py-20 text-center">
        <BookOpen className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
        <h1 className="font-serif text-2xl font-bold text-foreground mb-2">Article Not Found</h1>
        <p className="text-muted-foreground mb-6">This article may have been removed or doesn't exist.</p>
        <Link to="/blog" className="text-rose-gold font-semibold hover:underline">
          ← Back to Blog
        </Link>
      </main>
    );
  }

  const imageUrl = article.image?.getDirectURL?.() || "";
  const fallbackImage = "/assets/generated/blog-skincare-routine.dim_800x500.png";

  const related = (allArticles ?? [])
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

  return (
    <main>
      <div className="container mx-auto px-6 lg:px-12 py-10">
        {/* Breadcrumb */}
        <nav className="text-xs text-muted-foreground mb-8 flex items-center gap-1.5">
          <Link to="/" className="hover:text-rose-gold transition-colors">Home</Link>
          <span>/</span>
          <Link to="/blog" className="hover:text-rose-gold transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-foreground line-clamp-1">{article.title}</span>
        </nav>

        {/* Article Header */}
        <div className="max-w-3xl mx-auto mb-10">
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-5 leading-tight">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground mb-6 pb-6 border-b border-border/50">
            <span className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-rose-gold/20 flex items-center justify-center">
                <User className="w-3.5 h-3.5 text-rose-gold" />
              </div>
              <span className="font-medium text-foreground">{article.author}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {article.date}
            </span>
          </div>

          {/* Excerpt */}
          <blockquote className="border-l-4 border-rose-gold pl-5 py-1 mb-8">
            <p className="font-serif text-lg text-foreground/75 italic leading-relaxed">
              {article.excerpt}
            </p>
          </blockquote>
        </div>

        {/* Hero Image */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="rounded-2xl overflow-hidden shadow-hero aspect-video">
            <img
              src={imageUrl || fallbackImage}
              alt={article.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = fallbackImage;
              }}
            />
          </div>
        </div>

        {/* Article Content */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="prose prose-lg max-w-none text-foreground/80 leading-relaxed">
            {article.content.split("\n").map((paragraph, i) =>
              paragraph.trim() ? (
                <p key={i} className="mb-4 text-base leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ) : null
            )}
          </div>
        </div>

        {/* Back to Blog */}
        <div className="max-w-3xl mx-auto mb-16">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-rose-gold font-semibold text-sm hover:gap-3 transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <section>
            <h2 className="font-serif text-2xl font-bold text-foreground mb-8">
              More Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((a) => (
                <BlogCard key={a.id} article={a} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
