'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Trash2, ShoppingBag, ChevronLeft, Plus, Minus, ArrowRight } from 'lucide-react'
import { featuredProducts, Product } from '@/data/products'

interface CartItem {
  product: Product
  quantity: number
  size: string
}

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      setCartItems(JSON.parse(savedCart))
    } else {
      // Add some sample items for demo
      setCartItems([
        {
          product: featuredProducts[0],
          quantity: 1,
          size: 'M',
        },
        {
          product: featuredProducts[1],
          quantity: 2,
          size: 'L',
        },
      ])
    }
    setIsLoaded(true)
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('cart', JSON.stringify(cartItems))
    }
  }, [cartItems, isLoaded])

  const updateQuantity = (index: number, delta: number) => {
    setCartItems((prev) =>
      prev.map((item, i) =>
        i === index
          ? { ...item, quantity: Math.max(1, Math.min(10, item.quantity + delta)) }
          : item
      )
    )
  }

  const removeItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index))
  }

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )

  const shipping = subtotal >= 999 ? 0 : 99
  const total = subtotal + shipping

  if (!isLoaded) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-surface rounded w-1/3"></div>
          <div className="h-64 bg-surface rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-text-main font-medium mb-4 hover:text-primary transition-colors group"
        >
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Continue Shopping
        </Link>
        <h1 className="font-display text-4xl font-bold text-text-main">Shopping Cart</h1>
        <p className="text-text-muted mt-2">
          {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart
        </p>
      </div>

      {cartItems.length === 0 ? (
        /* Empty Cart State */
        <div className="text-center py-20">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-surface flex items-center justify-center">
            <ShoppingBag className="w-12 h-12 text-text-muted" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-text-main mb-4">
            Your cart is empty
          </h2>
          <p className="text-text-muted mb-8 max-w-md mx-auto">
            Looks like you haven&apos;t added any items to your cart yet. Start shopping to fill it up!
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-hover transition-all shadow-soft"
          >
            Browse Collection
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item, index) => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <div className="flex gap-6">
                  {/* Product Image */}
                  <div className="relative w-32 h-40 flex-shrink-0 rounded-xl overflow-hidden bg-surface">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <Link
                        href={`/product/${item.product.id}`}
                        className="font-display text-lg font-semibold text-text-main hover:text-primary transition-colors no-underline"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        onClick={() => removeItem(index)}
                        className="text-text-muted hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    <p className="text-text-muted text-sm mb-2">{item.product.category}</p>
                    <p className="text-sm text-text-main mb-4">
                      Size: <span className="font-semibold">{item.size}</span>
                    </p>

                    <div className="flex items-center justify-between">
                      {/* Quantity Selector */}
                      <div className="flex items-center border border-accent rounded-lg">
                        <button
                          onClick={() => updateQuantity(index, -1)}
                          className="p-2 hover:bg-surface transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-12 text-center font-semibold text-text-main">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(index, 1)}
                          className="p-2 hover:bg-surface transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Price */}
                      <p className="text-xl font-bold text-text-main">
                        {item.product.currency}
                        {(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h2 className="font-display text-xl font-bold text-text-main mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-text-main font-medium">
                  <span>Subtotal</span>
                  <span>
                    {cartItems[0]?.product.currency || '₹'}
                    {subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between text-text-main font-medium">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-primary' : ''}>
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-text-muted text-xs">
                    Add ₹{(999 - subtotal).toLocaleString('en-IN')} more for free shipping
                  </p>
                )}
                <div className="border-t border-accent pt-4">
                  <div className="flex justify-between text-lg font-bold text-text-main">
                    <span>Total</span>
                    <span>
                      {cartItems[0]?.product.currency || '₹'}
                      {total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              <button className="w-full flex items-center justify-center gap-2 bg-primary text-white px-6 py-4 rounded-2xl font-semibold hover:bg-primary-hover transition-all shadow-soft mb-4">
                <ShoppingBag className="w-5 h-5" />
                Proceed to Checkout
              </button>

              <Link
                href="/shop"
                className="block text-center text-sm text-text-muted hover:text-primary transition-colors"
              >
                Continue Shopping
              </Link>

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-accent">
                <div className="flex items-center justify-center gap-4 text-text-muted text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <span>Secure Payment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </div>
                    <span>Easy Returns</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
