'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { ShoppingCart, Search, Menu, X, Leaf } from 'lucide-react'
import Image from 'next/image'

// Client component for interactive elements only - following rerender-transitions best practice
export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [cartItemCount, setCartItemCount] = useState(3)
  const [isScrolled, setIsScrolled] = useState(false)

  // Handle scroll effect for header background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={`sticky top-0 z-50 flex items-center justify-between border-b border-[#f3eae8] transition-all duration-300 ${
          isScrolled
            ? 'bg-background-light/95 backdrop-blur-md shadow-sm py-4'
            : 'bg-background-light/95 backdrop-blur-sm py-6'
        }`}
      >
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="flex items-center gap-3 text-text-main hover:opacity-80 transition-opacity duration-200"
          >
            <div className="relative w-10 h-10 flex-shrink-0">
              <Image
                src="/logo.jpeg"
                alt="Earth & Thread Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <h2 className="text-text-main font-display text-xl font-bold tracking-tight">
              Earth &amp; Thread
            </h2>
          </Link>

          <nav className="hidden md:flex items-center gap-8 pl-8">
            <Link
              href="/shop"
              className="text-text-main hover:text-primary transition-colors duration-200 text-sm font-medium uppercase tracking-wider relative group"
            >
              Shop
              <span className="absolute bottom-[-4px] left-0 w-full h-0.5 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
            </Link>
            <Link
              href="/fabric-guide"
              className="text-text-main hover:text-primary transition-colors duration-200 text-sm font-medium uppercase tracking-wider relative group"
            >
              Fabric
              <span className="absolute bottom-[-4px] left-0 w-full h-0.5 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
            </Link>
            <Link
              href="/#about"
              className="text-text-main hover:text-primary transition-colors duration-200 text-sm font-medium uppercase tracking-wider relative group"
            >
              Our Story
              <span className="absolute bottom-[-4px] left-0 w-full h-0.5 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2.5 text-text-main hover:text-primary hover:bg-surface transition-all duration-200 rounded-full group">
            <Search className="w-5.5 h-5.5 group-hover:scale-110 transition-transform" />
          </button>

          <Link
            href="/cart"
            className="relative p-2.5 text-text-main hover:text-primary hover:bg-surface transition-all duration-200 rounded-full group"
          >
            <ShoppingCart className="w-5.5 h-5.5 group-hover:scale-110 transition-transform" />
            <span className="absolute top-1.5 right-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white transition-all duration-200 group-hover:scale-110">
              {cartItemCount}
            </span>
          </Link>

          <button
            className="md:hidden p-2.5 text-text-main hover:text-primary hover:bg-surface transition-all duration-200 rounded-full"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-5.5 h-5.5 transition-transform duration-200" />
            ) : (
              <Menu className="w-5.5 h-5.5 transition-transform duration-200" />
            )}
          </button>
        </div>

        {/* Mobile Menu - Only rendered when needed */}
        {isMenuOpen && (
          <div
            className="absolute top-full left-0 right-0 bg-background-light border-b border-[#f3eae8] shadow-lg md:hidden transition-all duration-300 ease-in-out animate-slide-down"
          >
            <nav className="flex flex-col gap-4 p-6">
              <Link
                href="/shop"
                className="text-text-main hover:text-primary transition-colors duration-200 font-medium text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Shop
              </Link>
              <Link
                href="/fabric-guide"
                className="text-text-main hover:text-primary transition-colors duration-200 font-medium text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Fabric
              </Link>
              <Link
                href="/#about"
                className="text-text-main hover:text-primary transition-colors duration-200 font-medium text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Our Story
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Add custom animation styles */}
      <style jsx global>{`
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slide-down {
          animation: slide-down 0.3s ease-out;
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-up {
          animation: fade-in-up 0.6s ease-out;
        }

        .animate-scale-in {
          animation: scale-in 0.5s ease-out;
        }

        /* Smooth page transitions */
        * {
          transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }
      `}</style>
    </>
  )
}
