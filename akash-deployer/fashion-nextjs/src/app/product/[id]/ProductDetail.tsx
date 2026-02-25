'use client'

import { useState } from 'react'
import { featuredProducts, Product } from '@/data/products'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingBag, Heart, Share2, ChevronLeft, Plus, Minus, Truck, RefreshCw, Shield } from 'lucide-react'

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState('M')
  const [isWishlisted, setIsWishlisted] = useState(false)

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity)
    }
  }

  const addToCart = () => {
    // Add to cart logic here
    console.log(`Added ${quantity} x ${product.name} (Size: ${selectedSize}) to cart`)
  }

  return (
    <div className="pt-[73px] max-w-[1440px] mx-auto px-6 lg:px-12 py-8 lg:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-text-muted mb-8">
        <Link href="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-primary transition-colors">
          Shop
        </Link>
        <span>/</span>
        <span className="text-text-main">{product.name}</span>
      </nav>

      {/* Back Button */}
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 text-text-main font-medium mb-8 hover:text-primary transition-colors group"
      >
        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-surface">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {product.badge && (
            <span
              className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold ${
                product.badgeColor === 'primary'
                  ? 'bg-primary/95 text-white'
                  : 'bg-white/95 text-text-main border border-accent'
              }`}
            >
              {product.badge}
            </span>
          )}

          <h1 className="font-display text-4xl lg:text-5xl font-bold text-text-main leading-tight">
            {product.name}
          </h1>

          <div className="flex items-center gap-4">
            <p className="text-3xl font-bold text-text-main">
              {product.currency}{product.price.toLocaleString('en-IN')}
            </p>
            {product.materials && (
              <span className="px-3 py-1 rounded-full bg-surface text-text-muted text-sm">
                {product.materials}
              </span>
            )}
          </div>

          <p className="text-text-muted leading-relaxed">
            Ethically crafted with love and care. This piece combines comfort and elegance,
            designed to make you feel confident and beautiful throughout your day.
          </p>

          {/* Size Selection */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-text-main">Size</span>
              <span className="text-sm text-primary">Size Guide</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 rounded-xl border text-sm font-semibold transition-all flex items-center justify-center ${
                    selectedSize === size
                      ? 'bg-primary text-white border-primary shadow-lg'
                      : 'border-accent hover:border-primary hover:text-primary text-text-main bg-white'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <div className="flex items-center border border-accent rounded-2xl bg-white">
              <button
                onClick={() => handleQuantityChange(-1)}
                className="p-3 hover:bg-surface transition-colors rounded-l-2xl"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center font-semibold text-text-main">{quantity}</span>
              <button
                onClick={() => handleQuantityChange(1)}
                className="p-3 hover:bg-surface transition-colors rounded-r-2xl"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={addToCart}
              className="flex-1 flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-semibold hover:bg-primary-hover transition-all shadow-soft"
            >
              <ShoppingBag className="w-5 h-5" />
              Add to Cart
            </button>

            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className={`p-4 rounded-2xl border transition-all ${
                isWishlisted
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-accent hover:border-primary hover:text-primary text-text-main bg-white'
              }`}
            >
              <Heart
                className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`}
              />
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-accent text-text-main hover:border-primary hover:text-primary transition-all bg-white text-sm font-medium">
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>

          {/* Product Features */}
          <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-primary flex-shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-text-main text-sm">Free Shipping</p>
                <p className="text-text-muted text-xs">Orders over ₹999</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-primary flex-shrink-0">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-text-main text-sm">Easy Returns</p>
                <p className="text-text-muted text-xs">7 days return</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-primary flex-shrink-0">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-text-main text-sm">Secure Payment</p>
                <p className="text-text-muted text-xs">100% secure</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Description */}
      <div className="mt-16 lg:mt-24">
        <h2 className="font-display text-2xl lg:text-3xl font-bold text-text-main mb-6">
          Product Details
        </h2>
        <div className="prose prose-lg text-text-muted max-w-3xl">
          <p>
            This {product.name} is meticulously crafted using premium materials to ensure
            both comfort and durability. The design philosophy emphasizes sustainability
            without compromising on style.
          </p>
          <ul className="space-y-2 mt-4">
            <li>• Made with 100% {product.materials || 'organic cotton'}</li>
            <li>• Breathable and lightweight fabric</li>
            <li>• Handcrafted with attention to detail</li>
            <li>• Eco-friendly dyes and processes</li>
            <li>• Machine washable for easy care</li>
          </ul>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-16 lg:mt-24">
        <h2 className="font-display text-2xl lg:text-3xl font-bold text-text-main mb-8">
          You May Also Like
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts
            .filter((p) => p.category === product.category && p.id !== product.id)
            .slice(0, 4)
            .map((relatedProduct) => (
              <Link
                key={relatedProduct.id}
                href={`/product/${relatedProduct.id}`}
                className="group cursor-pointer block"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-surface mb-4">
                  <Image
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-display text-base font-semibold text-text-main group-hover:text-primary transition-colors truncate">
                  {relatedProduct.name}
                </h3>
                <p className="text-text-main font-bold mt-1">
                  {relatedProduct.currency}{relatedProduct.price.toLocaleString('en-IN')}
                </p>
              </Link>
            ))}
        </div>
      </div>
    </div>
  )
}
