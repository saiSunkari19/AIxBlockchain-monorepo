import Image from 'next/image'
import Link from 'next/link'
import { Category } from '@/data/products'

// Server component - no client-side JS needed
export default function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/shop?category=${category.slug}`}
      className="group relative w-[280px] h-[360px] flex-shrink-0 cursor-pointer snap-start animate-scale-in"
      style={{ animationDelay: `${Math.random() * 0.3}s` }}
    >
      <div className="absolute inset-0 overflow-hidden rounded-2xl bg-gray-200 shadow-md group-hover:shadow-2xl transition-all duration-500 ease-out">
        <Image
          src={category.image}
          alt={`${category.name} collection`}
          width={280}
          height={360}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 group-hover:from-black/70" />
      </div>
      <div className="absolute bottom-0 left-0 p-6 transition-all duration-300 group-hover:-translate-y-3">
        <h4 className="font-display text-2xl font-bold text-white group-hover:scale-105 transition-transform duration-300">
          {category.name}
        </h4>
        <p className="mt-1 text-sm text-white/90 opacity-0 transform translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          {category.subtitle}
        </p>
      </div>
    </Link>
  )
}
