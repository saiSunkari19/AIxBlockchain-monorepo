import Navigation from '@/components/Navigation'
import Cart from './Cart'

export default function CartPage() {
  return (
    <div className="bg-grain min-h-screen">
      <Navigation />
      <div className="min-h-screen bg-surface pt-[73px]">
        <Cart />
      </div>
    </div>
  )
}
