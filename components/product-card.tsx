"use client"

import { Star, ShoppingCart } from "lucide-react"
import { Button } from "./ui/button"
import { Card } from "./ui/card"
import { useState } from "react"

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

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product, quantity: number) => void
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1)
  const [isAdding, setIsAdding] = useState(false)

  const handleAddToCart = () => {
    setIsAdding(true)
    onAddToCart(product, quantity)
    setQuantity(1)
    setTimeout(() => setIsAdding(false), 500)
  }

  return (
    <Card className="flex flex-col overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300 bg-white h-full">
      {/* Product Image */}
      <div className="relative bg-gray-50 aspect-square overflow-hidden flex items-center justify-center group">
        <img
          src={product.image || "/placeholder.svg?height=300&width=300&query=product"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.prime && (
          <div className="absolute top-3 right-3 bg-blue-900 text-white px-2.5 py-1.5 rounded-md text-xs font-bold shadow-md">
            Prime
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <h3 className="font-semibold text-sm leading-5 line-clamp-2 text-gray-900">{product.name}</h3>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${i < Math.round(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600 font-medium">({product.reviews.toLocaleString()})</span>
        </div>

        {/* Price */}
        <div className="py-2">
          <span className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
        </div>

        {/* Quantity and Add to Cart */}
        <div className="mt-auto space-y-3">
          {product.inStock && (
            <div className="flex items-center justify-center gap-0 border-2 border-yellow-400 rounded-lg bg-yellow-50">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="flex-1 h-9 text-gray-700 hover:bg-yellow-100 font-bold text-lg transition-colors cursor-pointer"
              >
                −
              </button>
              <span className="flex-1 text-center text-sm font-bold text-gray-900 border-l border-r border-yellow-400">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="flex-1 h-9 text-gray-700 hover:bg-yellow-100 font-bold text-lg transition-colors cursor-pointer"
              >
                +
              </button>
            </div>
          )}

          <Button
            onClick={handleAddToCart}
            disabled={!product.inStock || isAdding}
            className={`w-full font-bold text-sm py-3 gap-2 rounded-lg transition-all duration-200 shadow-sm cursor-pointer ${
              product.inStock
                ? "bg-yellow-400 text-gray-900 hover:bg-yellow-500 hover:shadow-md"
                : "bg-gray-300 text-gray-600 cursor-not-allowed"
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            {isAdding ? "Added ✓" : "Add to Cart"}
          </Button>
        </div>
      </div>
    </Card>
  )
}
