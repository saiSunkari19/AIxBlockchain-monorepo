import { notFound } from 'next/navigation'
import { featuredProducts } from '@/data/products'
import ProductDetail from './ProductDetail'
import Navigation from '@/components/Navigation'

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = featuredProducts.find((p) => p.id === params.id)

  if (!product) {
    notFound()
  }

  return (
    <div className="bg-grain min-h-screen">
      <Navigation />
      <ProductDetail product={product} />
    </div>
  )
}

export async function generateStaticParams() {
  return featuredProducts.map((product) => ({
    id: product.id,
  }))
}
