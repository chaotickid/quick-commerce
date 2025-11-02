"use client"

import { Search } from "lucide-react"
import { Input } from "./ui/input"
import ProductCard from "./product-card"

interface Product {
  id: number
  name: string
  price: number
  rating: number
  reviews: number
  image: string
  category: string
  inStock: boolean
  prime: boolean
}

interface ProductGridProps {
  products: Product[]
  searchTerm: string
  onSearchChange: (term: string) => void
  onAddToCart: (product: Product) => void
}

export default function ProductGrid({ products, searchTerm, onSearchChange, onAddToCart }: ProductGridProps) {
  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 py-6 text-lg border-2 border-border"
        />
      </div>

      {/* Results Count */}
      <div className="text-sm text-muted-foreground">
        {products.length} {products.length === 1 ? "result" : "results"} found
      </div>

      {/* Products Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-lg text-muted-foreground">No products found matching your search.</p>
        </div>
      )}
    </div>
  )
}
