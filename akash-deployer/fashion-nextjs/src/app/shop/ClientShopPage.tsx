'use client'

import { useState } from 'react'
import Link from 'next/link'
import { categories, featuredProducts, Product } from '@/data/products'
import ProductCard from '@/components/ProductCard'
import { Check, X, ChevronDown, Search } from 'lucide-react'

export default function ClientShopPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['All Products'])
  const [selectedSize, setSelectedSize] = useState('M')
  const [priceRange, setPriceRange] = useState([500, 3000])
  const [sortBy, setSortBy] = useState('featured')
  const [searchQuery, setSearchQuery] = useState('')
  const [isCategoryOpen, setIsCategoryOpen] = useState(true)
  const [isSizeOpen, setIsSizeOpen] = useState(true)
  const [isPriceOpen, setIsPriceOpen] = useState(true)

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

  const filteredProducts = featuredProducts.filter((product) => {
    const matchesCategory =
      selectedCategories.includes('All Products') ||
      selectedCategories.includes(product.category)

    const matchesPrice =
      product.price >= priceRange[0] && product.price <= priceRange[1]

    const matchesSearch =
      searchQuery === '' ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesCategory && matchesPrice && matchesSearch
  })

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) => {
      if (category === 'All Products') {
        return ['All Products']
      }
      const newCategories = prev.filter(
        (c) => c !== 'All Products' && c !== category
      )
      if (prev.includes(category)) {
        if (newCategories.length === 0) return ['All Products']
        return newCategories
      }
      return [...newCategories, category]
    })
  }

  const clearFilters = () => {
    setSelectedCategories(['All Products'])
    setSelectedSize('M')
    setPriceRange([500, 3000])
    setSearchQuery('')
  }

  return (
    <>
      {/* Sidebar Filters (Sticky on Desktop) */}
      <aside className="w-full lg:w-72 lg:flex-shrink-0 border-b lg:border-b-0 lg:border-r border-[#f3eae8] bg-background-light lg:sticky lg:top-20 lg:h-[calc(100vh-80px)] overflow-y-auto no-scrollbar p-6">
        <div className="flex flex-col gap-8">
          <div className="space-y-2">
            <Link href="/" className="no-underline">
              <h1 className="font-display text-3xl font-bold text-text-main hover:text-primary transition-colors">
                Shop All
              </h1>
            </Link>
            <p className="text-text-muted text-sm leading-relaxed">
              Conscious comfort for every moment.
            </p>
          </div>

          {/* Search */}
          <div className="hidden lg:flex items-center bg-surface rounded-full px-4 py-2 border border-transparent focus-within:border-accent transition-colors">
            <Search className="w-5 h-5 text-primary" />
            <input
              className="bg-transparent border-none focus:ring-0 text-sm text-text-main w-full placeholder-text-muted/70 ml-2"
              placeholder="Search collection..."
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Filters */}
          <div className="space-y-6">
            {/* Category Filter */}
            <div className="group border-b border-accent/30 pb-4">
              <div
                className="flex items-center justify-between cursor-pointer mb-3"
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
              >
                <span className="font-display font-semibold text-lg text-text-main">
                  Category
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-text-muted transform transition-transform ${
                    isCategoryOpen ? 'rotate-180' : ''
                  }`}
                />
              </div>
              {isCategoryOpen && (
                <div className="space-y-3 pl-1">
                  {categories.map((category) => (
                    <label
                      key={category.id}
                      className="flex items-center gap-3 cursor-pointer group/item"
                    >
                      <div className="relative flex items-center justify-center w-5 h-5 rounded-full border border-accent group-hover/item:border-primary transition-colors">
                        <input
                          checked={selectedCategories.includes(category.name)}
                          onChange={() => toggleCategory(category.name)}
                          className="peer appearance-none w-full h-full rounded-full checked:bg-primary transition-colors"
                          type="checkbox"
                        />
                        <Check className="absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100" />
                      </div>
                      <span className="text-text-main text-sm font-medium">
                        {category.name}
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Size Filter */}
            <div className="group border-b border-accent/30 pb-4">
              <div
                className="flex items-center justify-between cursor-pointer mb-3"
                onClick={() => setIsSizeOpen(!isSizeOpen)}
              >
                <span className="font-display font-semibold text-lg text-text-main">
                  Size
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-text-muted transform transition-transform ${
                    isSizeOpen ? 'rotate-180' : ''
                  }`}
                />
              </div>
              {isSizeOpen && (
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-10 h-10 rounded-xl border text-sm font-medium transition-colors flex items-center justify-center ${
                        selectedSize === size
                          ? 'bg-primary text-white border-primary shadow-sm'
                          : 'border-accent hover:border-primary hover:text-primary text-text-muted bg-white'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Price Filter */}
            <div className="group">
              <div
                className="flex items-center justify-between cursor-pointer mb-3"
                onClick={() => setIsPriceOpen(!isPriceOpen)}
              >
                <span className="font-display font-semibold text-lg text-text-main">
                  Price
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-text-muted transform transition-transform ${
                    isPriceOpen ? 'rotate-180' : ''
                  }`}
                />
              </div>
              {isPriceOpen && (
                <div className="px-1">
                  <div className="relative h-1 w-full bg-accent/30 rounded-full mt-2">
                    <div
                      className="absolute left-0 top-0 h-full bg-primary rounded-full"
                      style={{ width: '50%' }}
                    ></div>
                    <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-white border-2 border-primary rounded-full shadow cursor-pointer"></div>
                  </div>
                  <div className="flex justify-between mt-3 text-sm text-text-muted">
                    <span>₹{priceRange[0].toLocaleString('en-IN')}</span>
                    <span>₹{priceRange[1].toLocaleString('en-IN')}+</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* Product Grid */}
      <main className="flex-1 p-6 lg:p-12">
        {/* Active Filters & Sort */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {selectedSize && (
              <span className="px-3 py-1 rounded-full border border-accent bg-surface text-text-muted text-xs font-medium uppercase tracking-wider flex items-center gap-2">
                {selectedSize}{' '}
                <button
                  onClick={() => setSelectedSize('')}
                  className="cursor-pointer hover:text-primary"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            <button className="text-xs font-medium text-primary hover:underline ml-2">
              Clear all
            </button>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-main">
            <span>Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-none font-medium cursor-pointer focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        {/* Product Count */}
        <p className="text-text-muted text-sm mb-6">
          Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
        </p>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-text-muted text-lg">
              No products found matching your criteria.
            </p>
            <button
              onClick={clearFilters}
              className="mt-4 px-6 py-2 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary-hover transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </main>
    </>
  )
}
