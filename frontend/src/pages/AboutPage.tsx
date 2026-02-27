import { Link } from '@tanstack/react-router';
import { ArrowRight, Target, Users, Zap, Shield, Trophy, Flame } from 'lucide-react';

const VALUES = [
  {
    icon: Target,
    title: 'Performance First',
    description: 'Every product we recommend is tested for real-world athletic performance. No fluff, no gimmicks — only gear that delivers results.',
  },
  {
    icon: Users,
    title: 'Community Driven',
    description: 'We are built by athletes, for athletes. Our tribe of 50,000+ members shapes every recommendation and review we publish.',
  },
  {
    icon: Zap,
    title: 'Expert Knowledge',
    description: 'Our team of certified coaches and sports scientists ensures every training tip and product review is backed by real expertise.',
  },
  {
    icon: Shield,
    title: 'Honest Reviews',
    description: 'We only recommend products we genuinely believe in. Our affiliate partnerships never compromise our editorial integrity.',
  },
];

const MILESTONES = [
  {
    year: '2020',
    title: 'Tribe Founded',
    description: 'Started as a small community blog by two personal trainers sharing honest gear reviews and training advice.',
  },
  {
    year: '2021',
    title: '10K Athletes Joined',
    description: 'Our community grew to 10,000 active members. Launched our first curated product collection for home gym setups.',
  },
  {
    year: '2022',
    title: 'Expert Team Expanded',
    description: 'Brought on certified strength coaches, nutritionists, and sports scientists to elevate our content quality.',
  },
  {
    year: '2023',
    title: 'Athlete Partnerships',
    description: 'Partnered with professional athletes and coaches to co-create training programs and exclusive gear bundles.',
  },
  {
    year: '2024',
    title: '50K Strong',
    description: 'Reached 50,000 active athletes in our tribe. Expanded to cover footwear, recovery, and advanced nutrition.',
  },
  {
    year: '2025',
    title: 'Tribe Fitness Co Launched',
    description: 'Rebranded as Tribe Fitness Co — a full-service sports and fitness destination for athletes at every level.',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative bg-[oklch(0.12_0.015_240)] py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary rounded-full -translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-0.5 bg-primary" />
            <Flame className="w-5 h-5 text-primary" />
            <div className="w-8 h-0.5 bg-primary" />
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6 tracking-wide">
            WE ARE TRIBE FITNESS CO
          </h1>
          <p className="font-sans text-xl text-white/70 leading-relaxed max-w-2xl mx-auto">
            A community of athletes, coaches, and fitness enthusiasts united by one goal: helping you train smarter, perform better, and live stronger.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-0.5 bg-primary" />
                <span className="font-condensed text-xs font-bold text-primary tracking-widest uppercase">Our Story</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6 tracking-wide">
                Built By Athletes, For Athletes
              </h2>
              <div className="space-y-4 font-sans text-muted-foreground leading-relaxed">
                <p>
                  Tribe Fitness Co was born out of frustration. As personal trainers, we were tired of wading through sponsored content and misleading reviews to find gear that actually worked. So we built the resource we always wished existed.
                </p>
                <p>
                  We test every product ourselves — in real gyms, on real trails, and in real training sessions. Our reviews are honest, our recommendations are earned, and our community keeps us accountable.
                </p>
                <p>
                  Today, Tribe Fitness Co is home to 50,000+ athletes who trust us to cut through the noise and deliver the best in training equipment, performance apparel, nutrition, and recovery gear.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '50K+', label: 'Active Athletes', icon: Users },
                { value: '500+', label: 'Products Reviewed', icon: Trophy },
                { value: '4.9★', label: 'Community Rating', icon: Target },
                { value: '6+', label: 'Years of Expertise', icon: Zap },
              ].map(({ value, label, icon: Icon }) => (
                <div key={label} className="bg-[oklch(0.12_0.015_240)] p-6 text-center border border-white/10 hover:border-primary/40 transition-colors">
                  <Icon className="w-6 h-6 text-primary mx-auto mb-3" />
                  <div className="font-display text-3xl font-bold text-white mb-1 tracking-wide">{value}</div>
                  <div className="font-sans text-xs text-white/50 uppercase tracking-widest">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-0.5 bg-primary" />
            <span className="font-condensed text-xs font-bold text-primary tracking-widest uppercase">Our Mission</span>
            <div className="w-8 h-0.5 bg-primary" />
          </div>
          <blockquote className="font-display text-2xl md:text-3xl font-bold text-foreground leading-snug tracking-wide">
            "TO EQUIP EVERY ATHLETE WITH THE KNOWLEDGE AND GEAR THEY NEED TO REACH THEIR PEAK PERFORMANCE — REGARDLESS OF THEIR STARTING POINT."
          </blockquote>
          <p className="font-sans text-muted-foreground mt-6 text-base leading-relaxed">
            Whether you're a seasoned competitor or just starting your fitness journey, Tribe Fitness Co is your trusted partner for honest gear reviews, expert training advice, and a community that pushes you forward.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-6 h-0.5 bg-primary" />
              <span className="font-condensed text-xs font-bold text-primary tracking-widest uppercase">What We Stand For</span>
              <div className="w-6 h-0.5 bg-primary" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-wide">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-card border border-border p-6 hover:border-primary/40 transition-colors card-shadow group">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2 tracking-wide">{title}</h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-[oklch(0.12_0.015_240)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-6 h-0.5 bg-primary" />
              <span className="font-condensed text-xs font-bold text-primary tracking-widest uppercase">Our Journey</span>
              <div className="w-6 h-0.5 bg-primary" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-wide">Milestones</h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-white/10" />
            <div className="space-y-8">
              {MILESTONES.map((milestone, index) => (
                <div key={milestone.year} className="relative flex gap-6 items-start">
                  <div className="relative z-10 w-12 h-12 bg-primary flex items-center justify-center flex-shrink-0">
                    <span className="font-display text-xs font-bold text-white">{milestone.year.slice(2)}</span>
                  </div>
                  <div className="flex-1 pb-2">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-condensed text-xs font-bold text-primary tracking-widest">{milestone.year}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white mb-1 tracking-wide">{milestone.title}</h3>
                    <p className="font-sans text-sm text-white/60 leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Affiliate Disclosure */}
      <section className="py-10 bg-muted/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-border bg-card p-6">
            <h3 className="font-display text-base font-bold text-foreground mb-2 tracking-wide">Affiliate Disclosure</h3>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed">
              Tribe Fitness Co participates in affiliate marketing programs. When you click on product links and make a purchase, we may earn a small commission at no additional cost to you. This helps us keep the lights on and continue providing honest, expert reviews. We only recommend products we genuinely believe in and have tested ourselves.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-wide">
            JOIN THE TRIBE
          </h2>
          <p className="font-sans text-muted-foreground mb-8 leading-relaxed">
            Ready to take your training to the next level? Explore our curated selection of elite fitness gear and expert training resources.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white font-condensed text-base font-bold tracking-widest uppercase hover:bg-[oklch(0.55_0.22_42)] transition-colors shadow-orange"
            >
              Shop Gear <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-border text-foreground font-condensed text-base font-bold tracking-widest uppercase hover:bg-muted transition-colors"
            >
              Training Tips
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
