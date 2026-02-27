import { Link } from "@tanstack/react-router";
import { Heart, Instagram, Facebook, Youtube } from "lucide-react";
import { SiInstagram, SiFacebook, SiYoutube, SiX } from "react-icons/si";
import { useState } from "react";

const shopLinks = [
  { label: "Training Equipment", href: "/products?category=Training+Equipment" },
  { label: "Apparel", href: "/products?category=Apparel" },
  { label: "Supplements", href: "/products?category=Supplements" },
  { label: "Nutrition", href: "/products?category=Nutrition" },
  { label: "Recovery", href: "/products?category=Recovery" },
  { label: "All Products", href: "/products" },
];

const trainLinks = [
  { label: "Training Blog", href: "/blog" },
  { label: "Workout Programs", href: "/blog" },
  { label: "Nutrition Guides", href: "/blog" },
  { label: "Recovery Tips", href: "/blog" },
];

const supportLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/about" },
  { label: "Shipping Policy", href: "/about" },
  { label: "Returns & Exchanges", href: "/about" },
  { label: "FAQ", href: "/about" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "tribefitnessco");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-tribe-black text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="font-display text-3xl tracking-widest text-white mb-2">
                JOIN THE TRIBE
              </h3>
              <p className="font-body text-white/60 text-sm">
                Get exclusive deals, training tips, and new product drops straight to your inbox.
              </p>
            </div>
            {subscribed ? (
              <div className="flex items-center gap-2 text-tribe-orange font-condensed font-semibold tracking-tribe uppercase">
                <Heart className="w-5 h-5 fill-tribe-orange" />
                You're in the tribe!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex w-full lg:w-auto gap-0">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 lg:w-72 px-4 py-3 bg-white/10 border border-white/20 text-white placeholder-white/40 font-body text-sm outline-none focus:border-tribe-orange transition-colors"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-tribe-orange hover:bg-tribe-orange-dark text-white font-condensed font-semibold text-sm tracking-tribe uppercase transition-colors duration-200 whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-5">
              <img
                src="/assets/generated/tribe-logo.dim_400x120.png"
                alt="Tribe Fitness Co."
                className="h-10 w-auto object-contain brightness-0 invert"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.style.display = "none";
                  const sibling = target.nextElementSibling as HTMLElement;
                  if (sibling) sibling.style.display = "block";
                }}
              />
              <span className="hidden font-display text-2xl tracking-widest text-white">
                TRIBE<span className="text-tribe-orange">FITNESS</span>
              </span>
            </Link>
            <p className="font-body text-white/50 text-sm leading-relaxed mb-6">
              Built for athletes. Designed for performance. Tribe Fitness Co. equips you with the gear and knowledge to train harder and perform better.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-tribe-orange transition-colors">
                <SiInstagram className="w-5 h-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-tribe-orange transition-colors">
                <SiFacebook className="w-5 h-5" />
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-tribe-orange transition-colors">
                <SiX className="w-5 h-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-tribe-orange transition-colors">
                <SiYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h4 className="font-condensed font-semibold text-sm tracking-tribe uppercase text-white mb-5">
              Shop
            </h4>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="font-body text-sm text-white/50 hover:text-tribe-orange transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Train Column */}
          <div>
            <h4 className="font-condensed font-semibold text-sm tracking-tribe uppercase text-white mb-5">
              Train
            </h4>
            <ul className="space-y-3">
              {trainLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="font-body text-sm text-white/50 hover:text-tribe-orange transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h4 className="font-condensed font-semibold text-sm tracking-tribe uppercase text-white mb-5">
              Support
            </h4>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="font-body text-sm text-white/50 hover:text-tribe-orange transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-col md:flex-row items-center gap-4 text-white/30 text-xs font-body">
              <span>© {year} Tribe Fitness Co. All rights reserved.</span>
              <span className="hidden md:inline">·</span>
              <span className="text-center text-white/20 text-xs">
                Affiliate Disclosure: We may earn a commission on purchases made through our links at no extra cost to you.
              </span>
            </div>
            <div className="text-white/25 text-xs font-body">
              Built with{" "}
              <Heart className="inline w-3 h-3 fill-tribe-orange text-tribe-orange mx-0.5" />
              {" "}using{" "}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-tribe-orange hover:text-tribe-orange-light transition-colors"
              >
                caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
