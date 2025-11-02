"use client"

export default function HeroSection({ onCategorySelect }: { onCategorySelect: (category: string | null) => void }) {
  const handleShopAll = () => {
    onCategorySelect(null)
  }

  return (
    <section className="bg-secondary py-12 md:py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div>
              <p className="text-primary font-bold text-sm mb-2">NEW COLLECTION 2025</p>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                Discover Our Latest Products
              </h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-md">
              Explore our curated selection of premium products with exclusive deals and fast delivery
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleShopAll}
                className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Shop All
              </button>
              <button className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors">
                View Deals
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="hidden md:block">
            <img src="/product-showcase.png" alt="Hero product" className="w-full h-auto" />
          </div>
        </div>
      </div>
    </section>
  )
}
