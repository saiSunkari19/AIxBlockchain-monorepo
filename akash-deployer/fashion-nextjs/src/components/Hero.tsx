import Image from 'next/image'
import Link from 'next/link'

const HERO_IMAGE = '/catalog-images/long_frocks/long_frocks_1.jpg'

// Server component - no client-side JS needed, avoiding JavaScript performance issues
export default function Hero() {
  return (
    <section className="relative px-6 py-12 lg:py-20 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="flex flex-col gap-6 order-2 lg:order-1 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface text-primary text-xs font-bold uppercase tracking-wider animate-scale-in">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            New Collection
          </div>
          <h2 className="font-display text-5xl md:text-6xl lg:text-[72px] font-semibold leading-tight text-text-main">
            Comfort in <br/>
            <span className="italic text-primary">Every Stitch.</span>
          </h2>
          <p className="text-lg text-text-muted max-w-md font-light leading-relaxed">
            Ethical essentials for the modern minimalist. Designed to feel like a second skin, crafted with respect for the planet.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="/shop"
              className="group flex items-center gap-2 overflow-hidden rounded-full bg-primary px-8 py-4 text-white shadow-soft transition-all duration-300 hover:bg-primary-hover hover:shadow-lg hover:scale-105 active:scale-95"
            >
              <span className="text-sm font-bold uppercase tracking-wider">Explore Collection</span>
              <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/#about"
              className="group flex items-center gap-2 rounded-full px-8 py-4 text-text-main transition-all duration-300 hover:bg-surface border border-text-muted/20 hover:scale-105 active:scale-95"
            >
              <span className="text-sm font-bold uppercase tracking-wider">Our Story</span>
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end animate-fade-up" style={{ animationDelay: '0.3s' }}>
          <div className="relative w-full max-w-[600px] aspect-[4/5]">
            {/* Organic Background Blob */}
            <div className="absolute -top-10 -right-10 w-[120%] h-[120%] bg-surface rounded-full opacity-60 blur-3xl z-0 animate-pulse" style={{ animationDuration: '4s' }} />
            
            {/* Main Image - with priority for LCP optimization */}
            <div className="relative w-full h-full overflow-hidden rounded-3xl z-10 shadow-soft transition-all duration-700 hover:scale-105 hover:shadow-2xl">
              <Image
                src={HERO_IMAGE}
                alt="Elegant long frock in warm earthy tones"
                fill
                priority
                className="object-cover transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
              />
            </div>

            {/* Floating Element - Extracted static content outside render for rendering-hoist-jsx */}
            <FloatingBadge />
          </div>
        </div>
      </div>
    </section>
  )
}

// Hoisted static JSX for performance - rendering-hoist-jsx
function FloatingBadge() {
  return (
    <div className="absolute -bottom-6 -left-6 z-20 bg-background-light p-5 rounded-2xl shadow-xl border border-surface max-w-[220px] animate-scale-in transition-all duration-500 hover:scale-105 hover:shadow-2xl">
      <div className="flex items-center gap-3">
        <div className="bg-primary/10 p-2 rounded-full text-primary">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10S17.523 2 12 22m0-8c-1.657 0-3-4.03-4-6.5V6.9A2.9 2.9 0 0 0 8 4v6.1c3.47 0 5.343 2.343 6.5 5V21.9l-.5 .1V15" />
            <circle cx="12" cy="16" r="2.5" />
          </svg>
        </div>
        <div>
          <p className="text-xs font-bold text-text-main uppercase tracking-wide">100% Organic</p>
          <p className="text-[10px] text-text-muted">Certified Cotton</p>
        </div>
      </div>
    </div>
  )
}
