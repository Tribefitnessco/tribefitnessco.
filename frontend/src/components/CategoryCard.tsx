import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  name: string;
  description: string;
  image: string;
  href: string;
}

export default function CategoryCard({ name, description, image, href }: CategoryCardProps) {
  return (
    <Link
      to={href}
      className="group relative block overflow-hidden aspect-[4/3] bg-tribe-charcoal"
    >
      {/* Background Image */}
      <img
        src={image}
        alt={name}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-tribe-black/90 via-tribe-black/40 to-transparent group-hover:from-tribe-black/95 transition-all duration-300" />

      {/* Orange accent line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-tribe-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-5">
        <h3 className="font-display text-2xl text-white tracking-widest mb-1 group-hover:text-tribe-orange transition-colors duration-200">
          {name.toUpperCase()}
        </h3>
        <p className="font-body text-white/60 text-sm leading-snug mb-3 line-clamp-2">
          {description}
        </p>
        <div className="flex items-center gap-2 text-tribe-orange font-condensed text-xs font-semibold tracking-tribe uppercase opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200">
          Explore
          <ArrowRight className="w-3 h-3" />
        </div>
      </div>
    </Link>
  );
}
