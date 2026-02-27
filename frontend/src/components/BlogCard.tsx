import { Link } from "@tanstack/react-router";
import { Calendar, User, ArrowRight } from "lucide-react";
import { BlogArticle } from "@/backend";

interface BlogCardProps {
  article: BlogArticle;
}

export default function BlogCard({ article }: BlogCardProps) {
  const imageUrl = article.image.getDirectURL();

  return (
    <article className="group bg-white border border-tribe-light-gray hover:border-tribe-orange/30 transition-all duration-300 hover-lift overflow-hidden">
      {/* Image */}
      <Link
        to="/blog/$articleId"
        params={{ articleId: article.id }}
        className="block relative aspect-video overflow-hidden bg-tribe-light-gray"
      >
        <img
          src={imageUrl}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              "/assets/generated/hero-fitness.dim_1600x700.png";
          }}
        />
        {/* Orange overlay on hover */}
        <div className="absolute inset-0 bg-tribe-orange/0 group-hover:bg-tribe-orange/10 transition-colors duration-300" />
      </Link>

      {/* Content */}
      <div className="p-5">
        {/* Meta */}
        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-1.5 text-tribe-mid-gray">
            <User className="w-3 h-3" />
            <span className="font-condensed text-xs tracking-wide">{article.author}</span>
          </div>
          <div className="flex items-center gap-1.5 text-tribe-mid-gray">
            <Calendar className="w-3 h-3" />
            <span className="font-condensed text-xs tracking-wide">{article.date}</span>
          </div>
        </div>

        {/* Title */}
        <Link to="/blog/$articleId" params={{ articleId: article.id }}>
          <h3 className="font-display text-xl text-tribe-black tracking-wide leading-tight mb-2 group-hover:text-tribe-orange transition-colors line-clamp-2">
            {article.title.toUpperCase()}
          </h3>
        </Link>

        {/* Excerpt */}
        <p className="font-body text-tribe-mid-gray text-sm leading-relaxed mb-4 line-clamp-3">
          {article.excerpt}
        </p>

        {/* Read More */}
        <Link
          to="/blog/$articleId"
          params={{ articleId: article.id }}
          className="inline-flex items-center gap-2 text-tribe-orange font-condensed text-xs font-semibold tracking-tribe uppercase hover:gap-3 transition-all duration-200"
        >
          Read Article
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </article>
  );
}
