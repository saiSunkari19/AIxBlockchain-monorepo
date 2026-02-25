import Navigation from '@/components/Navigation'
import ClientShopPage from './ClientShopPage'

export default function ShopPage() {
  return (
    <div className="bg-grain min-h-screen">
      <Navigation />
      <div className="flex flex-col lg:flex-row">
        {/* Main Content Area */}
        <ClientShopPage />
      </div>
    </div>
  )
}
