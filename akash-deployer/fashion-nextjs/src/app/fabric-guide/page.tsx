import Navigation from '@/components/Navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown, Leaf } from 'lucide-react'

export default function FabricGuidePage() {
  const fabrics = [
    {
      id: 'cotton',
      name: 'Organic Cotton',
      description:
        'Grown without harmful pesticides or synthetic fertilizers, our organic cotton is as kind to your skin as it is to the earth.',
      features: [
        'Breathable and soft against skin',
        'Naturally hypoallergenic',
        'Absorbs moisture efficiently',
        'Gets softer with each wash',
      ],
      image: '/catalog-images/short_frocks/short_frocks_1.jpg',
    },
    {
      id: 'linen',
      name: 'Pure Linen',
      description:
        'Crafted from the finest flax fibers, pure linen offers unmatched breathability and a luxurious natural drape.',
      features: [
        'Exceptional breathability',
        'Natural temperature regulation',
        'Strong and durable',
        'Sophisticated texture',
      ],
      image: '/catalog-images/palazzos/palazzos_2.jpg',
    },
    {
      id: 'modal',
      name: 'Eco Modal',
      description:
        'Made from sustainably sourced beech trees, eco modal combines luxury with environmental responsibility.',
      features: [
        'Silky smooth texture',
        'Superior drape',
        'Color-retaining properties',
        'Biodegradable material',
      ],
      image: '/catalog-images/nighties/nighties_1.jpg',
    },
  ]

  return (
    <div className="min-h-screen bg-background-light text-text-main antialiased bg-grain">
      <Navigation />
      <main className="pt-[73px]">
      {/* Hero Section */}
      <section className="relative px-6 lg:px-12 py-16 md:py-24 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2 text-primary font-bold tracking-widest text-xs uppercase">
              <span className="w-8 h-[1px] bg-primary" />
              <span>Our Philosophy</span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl lg:text-[72px] font-semibold leading-[1.1] text-text-main">
              Woven from <br />
              <span className="italic text-primary">the Earth.</span>
            </h1>
            <p className="text-lg md:text-xl text-text-muted max-w-md font-light leading-relaxed font-display">
              We believe that true comfort begins with the soil. Our fabrics are chosen
              for their kindness to your skin and their gentleness on the planet.
            </p>
            <div className="pt-4">
              <ChevronDown className="w-8 h-8 text-text-muted animate-bounce" />
            </div>
          </div>

          <div className="relative h-[400px] md:h-[500px] w-full rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-surface to-accent" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="flex items-center gap-4 text-text-main/90 backdrop-blur-md bg-white/10 p-4 rounded-xl inline-flex">
                <Leaf className="w-5 h-5" />
                <span className="text-sm font-medium">100% Natural Fibers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Fabric Nav */}
      <div className="sticky top-[73px] z-30 w-full bg-background-light/95 backdrop-blur border-b border-accent/30 py-4 overflow-x-auto no-scrollbar">
        <div className="flex justify-center px-4 min-w-max">
          <nav className="flex p-1 bg-surface rounded-full">
            <Link
              href="#cotton"
              className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all bg-primary text-white shadow-md whitespace-nowrap"
            >
              Organic Cotton
            </Link>
            <Link
              href="#linen"
              className="px-6 py-2.5 rounded-full text-sm font-medium text-text-muted hover:text-primary hover:bg-white/50 transition-all whitespace-nowrap"
            >
              Pure Linen
            </Link>
            <Link
              href="#modal"
              className="px-6 py-2.5 rounded-full text-sm font-medium text-text-muted hover:text-primary hover:bg-white/50 transition-all whitespace-nowrap"
            >
              Eco Modal
            </Link>
          </nav>
        </div>
      </div>

      {/* Fabric Sections */}
      {fabrics.map((fabric, index) => (
        <section
          key={fabric.id}
          id={fabric.id}
          className="py-20 px-6 lg:px-12 scroll-mt-32 max-w-[1440px] mx-auto"
        >
          <div className="bg-white rounded-3xl p-6 md:p-12 lg:p-16 shadow-sm border border-accent/20">
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center ${index === 0 ? 'order-1' : ''}`}>
              <div className={index === 0 ? 'order-2 md:order-1' : ''}>
                <div className="aspect-[4/5] rounded-2xl overflow-hidden relative bg-surface">
                  <Image
                    src={fabric.image}
                    alt={fabric.name}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                </div>
              </div>

              <div className={index === 0 ? 'order-1 md:order-2' : ''}>
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
                  Fabric #{index + 1}
                </span>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-text-main mb-6">
                  {fabric.name}
                </h2>
                <p className="text-lg text-text-muted mb-8 leading-relaxed font-light">
                  {fabric.description}
                </p>

                <div className="space-y-6 mb-8">
                  <h3 className="font-semibold text-text-main">Key Features</h3>
                  <ul className="space-y-3">
                    {fabric.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3 text-text-muted">
                        <div className="w-6 h-6 rounded-full bg-accent/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                        </div>
                        <span className="text-base leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-hover transition-all shadow-soft"
                >
                  View {fabric.name} Collection
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Commitment Section */}
      <section className="py-20 px-6 lg:px-12 bg-surface">
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-text-main mb-6">
            Our Commitment
          </h2>
          <p className="text-lg text-text-muted max-w-3xl mx-auto mb-12 leading-relaxed font-light">
            We partner with suppliers who share our values of sustainability, fair labor practices,
            and minimal environmental impact. Every fabric we use tells a story of responsible
            sourcing and expert craftsmanship.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Leaf className="w-8 h-8" />
              </div>
              <h3 className="font-display text-xl font-semibold text-text-main mb-3">
                Sustainable Sourcing
              </h3>
              <p className="text-text-muted text-sm">
                All our materials come from certified sustainable sources that prioritize environmental
                stewardship.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-semibold text-text-main mb-3">
                Fair Labor Practices
              </h3>
              <p className="text-text-muted text-sm">
                We work exclusively with manufacturers who ensure fair wages and safe working conditions.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-semibold text-text-main mb-3">
                Quality Craftsmanship
              </h3>
              <p className="text-text-muted text-sm">
                Every piece is crafted with attention to detail, ensuring exceptional quality and longevity.
              </p>
            </div>
          </div>
        </div>
      </section>
      </main>
    </div>
  )
}
