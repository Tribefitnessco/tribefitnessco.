import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center overflow-hidden bg-tribe-black">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/generated/hero-fitness-bg.dim_1920x900.png')",
        }}
      />

      {/* Dark Overlay — gradient from left */}
      <div className="absolute inset-0 bg-gradient-to-r from-tribe-black/95 via-tribe-black/70 to-tribe-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-tribe-black/60 via-transparent to-transparent" />

      {/* Orange accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-tribe-orange" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          {/* Pre-headline */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-0.5 bg-tribe-orange" />
            <span className="font-condensed text-tribe-orange text-sm font-semibold tracking-tribe uppercase">
              Tribe Fitness Co.
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-7xl sm:text-8xl lg:text-9xl text-white leading-none tracking-wide mb-6">
            TRAIN
            <br />
            <span className="text-tribe-orange">HARDER.</span>
            <br />
            PERFORM
            <br />
            <span className="text-white/90">BETTER.</span>
          </h1>

          {/* Subheadline */}
          <p className="font-body text-white/70 text-lg sm:text-xl leading-relaxed mb-10 max-w-lg">
            Premium fitness gear, supplements, and training resources built for athletes who refuse to settle for average.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-16">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-4 bg-tribe-orange hover:bg-tribe-orange-dark text-white font-condensed font-semibold text-base tracking-tribe uppercase transition-all duration-200 shadow-orange hover:shadow-orange-lg hover:-translate-y-0.5"
            >
              Shop Now
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-white/40 hover:border-tribe-orange text-white hover:text-tribe-orange font-condensed font-semibold text-base tracking-tribe uppercase transition-all duration-200"
            >
              Train With Us
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center gap-8">
            <div className="text-center">
              <div className="font-display text-3xl text-tribe-orange">10K+</div>
              <div className="font-condensed text-xs text-white/50 tracking-tribe uppercase">Athletes</div>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="text-center">
              <div className="font-display text-3xl text-tribe-orange">500+</div>
              <div className="font-condensed text-xs text-white/50 tracking-tribe uppercase">Products</div>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="text-center">
              <div className="font-display text-3xl text-tribe-orange">4.9★</div>
              <div className="font-condensed text-xs text-white/50 tracking-tribe uppercase">Avg Rating</div>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="text-center">
              <div className="font-display text-3xl text-tribe-orange">Free</div>
              <div className="font-condensed text-xs text-white/50 tracking-tribe uppercase">Shipping $75+</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 animate-bounce">
        <ChevronDown className="w-5 h-5" />
      </div>
    </section>
  );
}
