import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import CategoryCard from '@/components/CategoryCard'
import ProductCard from '@/components/ProductCard'
import { categories, featuredProducts } from '@/data/products'
import Image from 'next/image'

// Using Page component following Next.js 14 App Router patterns
export default function Home() {
  return (
    <div className="bg-grain overflow-x-hidden">
      <Navigation />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Curated Categories */}
        <section className="py-16 bg-surface/50 border-y border-surface">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-text-main">
                  Curated Categories
                </h3>
                <p className="text-text-muted mt-2">Find your perfect fit for every occasion</p>
              </div>
              <div className="hidden md:flex gap-2">
                <button className="p-2 rounded-full border border-text-muted/20 hover:bg-surface text-text-main transition-colors cursor-pointer">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button className="p-2 rounded-full border border-text-muted/20 hover:bg-surface text-text-main transition-colors cursor-pointer">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="w-full overflow-x-auto no-scrollbar pb-8 snap-x snap-mandatory">
              <div className="flex gap-6 w-max pr-6">
                {categories.map((category) => (
                  <CategoryCard key={category.id} category={category} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products Grid */}
        <section className="py-16 px-6 lg:px-12">
          <div className="max-w-[1440] mx-auto">
            <div className="text-center mb-12">
              <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">
                Season&apos;s Best
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-text-main">
                Featured Collection
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center mt-12">
              <a
                href="/shop"
                className="inline-flex items-center gap-2 bg-transparent border-2 border-primary text-primary px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-all cursor-pointer"
              >
                View All Products
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* Sustainability Section */}
        <section className="bg-surface py-20 relative overflow-hidden" id="about">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />

          <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-text-main mb-4">
                Why Earth &amp; Thread?
              </h2>
              <p className="text-text-muted">
                Fashion shouldn&apos;t cost the earth. We believe in slow production, fair wages, and materials that return to nature.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-background-light flex items-center justify-center text-primary shadow-sm border border-accent/20">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10S17.523 2 12 22m0-8c-1.657 0-3-4.03-4-6.5V6.9A2.9 2.9 0 0 0 8 4v6.1c3.47 0 5.343 2.343 6.5 5V21.9l-.5 .1V15" />
                    <circle cx="12" cy="16" r="2.5" />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-bold text-text-main">
                  Natural Fabrics
                </h3>
                <p className="text-text-muted text-sm leading-relaxed max-w-xs">
                  We exclusively use organic cotton, linen, and hemp. Breathable materials that are kind to your skin.
                </p>
              </div>
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-background-light flex items-center justify-center text-primary shadow-sm border border-accent/20">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 4.354a4 4 0 1 1-4 4V16a4 4 0 1 1 4 4V4.354zM12 0a4 4 0 0 0-4 4v16a4 4 0 0 0 4 4 0A4 4 0 0 0 12 0ZM12 20a2 2 0 1 0 2-2 2 2 0 0 0-2-2 2 2 0 0 0 2 2Z" />
                    <circle cx="12" cy="10" r="2.5" />
                    <circle cx="16" cy="10" r="1" />
                    <circle cx="16" cy="14" r="1" />
                    <circle cx="16" cy="18" r="1" />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-bold text-text-main">
                  Ethical Production
                </h3>
                <p className="text-text-muted text-sm leading-relaxed max-w-xs">
                  Every garment is stitched in fair-trade certified facilities. We know our makers by name.
                </p>
              </div>
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-background-light flex items-center justify-center text-primary shadow-sm border border-accent/20">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm-1 17.93c-3.95-.49-7-3.41-7-7.93 0-.03 0-.05 0-.05.03C3.94 12.5 7 11.53 7 7.93Zm-7-5.79c.41 0 .75.34.75.75 0-.41 0-.75-.34-.75-.75.75 0 .41 0 .75.34.75.75.75Z" />
                    <circle cx="12" cy="12" r="1.5" />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-bold text-text-main">
                  Artisan Crafted
                </h3>
                <p className="text-text-muted text-sm leading-relaxed max-w-xs">
                  Each piece is handcrafted by skilled artisans using traditional techniques passed down generations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact / Address Section */}
        <section className="py-20 bg-background-light relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

          <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-text-main mb-4 animate-fade-up">
                Visit Our Boutique
              </h2>
              <p className="text-text-muted max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
                Experience our collections in person. Our boutique offers personalized styling and the full Earth &amp; Thread experience.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 animate-fade-up" style={{ animationDelay: '0.2s' }}>
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-surface">
                  <div className="aspect-[4/3] relative">
                    <Image
                      src="/address.jpeg"
                      alt="Earth & Thread Boutique Address"
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="font-display text-2xl font-bold text-text-main mb-4">
                      Get Directions
                    </h3>
                    <p className="text-text-muted mb-6">
                      We&apos;re located in the heart of the city, easily accessible by public transport and with ample parking available.
                    </p>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-hover transition-all duration-300 hover:scale-105"
                    >
                      Open in Maps
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-8 order-1 lg:order-2 animate-fade-up" style={{ animationDelay: '0.3s' }}>
                <div className="bg-white rounded-2xl p-6 shadow-md border border-surface hover:shadow-lg transition-all duration-300 hover:scale-105">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10S17.523 2 12 22m0-8c-1.657 0-3-4.03-4-6.5V6.9A2.9 2.9 0 0 0 8 4v6.1c3.47 0 5.343 2.343 6.5 5V21.9l-.5 .1V15" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-text-main mb-1">Address</h4>
                      <p className="text-text-muted">123 Fashion Street, Eco District, City - 100001</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-md border border-surface hover:shadow-lg transition-all duration-300 hover:scale-105">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 16a6 6 0 1 1 6-6 6 6 0 0 1-6 6Z" />
                        <circle cx={12} cy={12} r={3} />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-text-main mb-1">Hours</h4>
                      <p className="text-text-muted">
                        Mon - Sat: 10:00 AM - 8:00 PM<br />
                        Sunday: 11:00 AM - 6:00 PM
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-md border border-surface hover:shadow-lg transition-all duration-300 hover:scale-105">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.05 12.05 0 0 0 .57 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.03 12.03 0 0 0 2.81.57A2 2 0 0 1 22 16.92Z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-text-main mb-1">Contact</h4>
                      <p className="text-text-muted">
                        Phone: +91 98765 43210<br />
                        Email: hello@earthandthread.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-20 px-6 text-center max-w-[1440px] mx-auto">
          <h2 className="font-display text-3xl font-bold text-text-main mb-4">
            Join the Slow Fashion Movement
          </h2>
          <p className="text-text-muted mb-8 max-w-lg mx-auto">
            Sign up for our newsletter to receive early access to new collections and 10% off your first order.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              className="flex-grow rounded-full border border-accent bg-white px-6 py-3 text-text-main focus:border-primary focus:ring-primary shadow-sm"
              placeholder="Your email address"
              required
              type="email"
            />
            <button
              type="submit"
              className="bg-primary text-white font-bold rounded-full px-8 py-3 hover:bg-primary-hover transition-colors shadow-md cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-text-main text-surface py-12 border-t border-text-muted/20">
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <svg className="w-6 h-6 text-surface" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10S17.523 2 12 22m0-8c-1.657 0-3-4.03-4-6.5V6.9A2.9 2.9 0 0 0 8 4v6.1c3.47 0 5.343 2.343 6.5 5V21.9l-.5 .1V15" />
            </svg>
            <span className="font-display font-bold text-xl">
              Earth &amp; Thread
            </span>
          </div>
          <div className="text-sm text-text-muted">
            © 2025 Earth &amp; Thread. Comfort in every stitch.
          </div>
        </div>
      </footer>
    </div>
  )
}
