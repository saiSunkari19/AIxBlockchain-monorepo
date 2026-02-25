'use client'

import { memo } from 'react'
import { Product } from '@/data/products'
import { ShoppingCart, Heart } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

function ProductCard({ product }: { product: Product }) {
  const [isWishlisted, setIsWishlisted] = useState(false)

  return (
    <div className="group cursor-pointer product-card-hover-trigger animate-fade-up" style={{ animationDelay: `${Math.random() * 0.4}s` }}>
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-surface mb-4 shadow-sm group-hover:shadow-xl transition-shadow duration-300">
          {product.badge && (
            <span
              className={`absolute top-3 left-3 px-3 py-1.5 rounded-full text-xs font-semibold z-20 shadow-sm ${
                product.badgeColor === 'primary'
                  ? 'bg-primary/95 backdrop-blur-sm text-white hover:scale-105 transition-transform'
                  : 'bg-white/95 backdrop-blur-sm text-text-main hover:scale-105 transition-transform'
              } transition-all duration-300`}
            >
              {product.badge}
            </span>
          )}

          <Image
            src={product.image}
            alt={product.name}
            width={400}
            height={533}
            className="product-img-main w-full h-full object-cover transition-all duration-700 ease-out"
            priority={false}
          />

          {/* Quick Add Button - Always visible in production */}
          <button
            className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-primary text-white px-6 py-2.5 rounded-full text-xs font-bold shadow-lg transition-all duration-300 whitespace-nowrap hover:bg-primary-hover hover:scale-105 active:scale-95 flex items-center gap-2 z-20"
            onClick={(e) => {
              e.preventDefault()
              // Add to cart logic here
            }}
          >
            <ShoppingCart className="w-4 h-4" />
            Quick Add
          </button>
        </div>
      </Link>
      <div className="space-y-1.5">
        <div className="flex items-start justify-between">
          <h3 className="font-display text-base font-semibold text-text-main group-hover:text-primary transition-colors truncate flex-1">
            {product.name}
          </h3>
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            className={`p-1.5 rounded-full transition-all duration-300 ml-2 ${
              isWishlisted
                ? 'bg-primary/10 text-primary'
                : 'text-text-muted hover:text-primary hover:bg-surface'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>
        {product.materials && (
          <p className="text-text-muted text-sm">{product.materials}</p>
        )}
        <p className="text-text-main font-bold text-lg">
          {product.currency}{product.price.toLocaleString('en-IN')}
        </p>
      </div>
    </div>
  )
}

// Using memo to prevent unnecessary re-renders - following rerender-memo best practice
export default memo(ProductCard)
