"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import ProductGrid from "@/components/product-grid"
import Cart from "@/components/cart"
import HeroSection from "@/components/hero-section"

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

const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    rating: 4.5,
    reviews: 2430,
    image: "/wireless-headphones.png",
    category: "Electronics",
    inStock: true,
    prime: true,
  },
  {
    id: 2,
    name: "Portable Charger 20000mAh",
    price: 34.99,
    rating: 4.3,
    reviews: 1850,
    image: "/portable-charger-lifestyle.png",
    category: "Electronics",
    inStock: true,
    prime: true,
  },
  {
    id: 3,
    name: "Stainless Steel Water Bottle",
    price: 24.99,
    rating: 4.6,
    reviews: 3200,
    image: "/reusable-water-bottle.png",
    category: "Sports",
    inStock: true,
    prime: false,
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: 49.99,
    rating: 4.4,
    reviews: 1920,
    image: "/bluetooth-speaker.jpg",
    category: "Electronics",
    inStock: true,
    prime: true,
  },
  {
    id: 5,
    name: "USB-C Cable (2-Pack)",
    price: 12.99,
    rating: 4.7,
    reviews: 4100,
    image: "/usb-cable.png",
    category: "Electronics",
    inStock: true,
    prime: true,
  },
  {
    id: 6,
    name: "Desk Organizer Set",
    price: 19.99,
    rating: 4.2,
    reviews: 890,
    image: "/desk-organizer.png",
    category: "Office",
    inStock: true,
    prime: false,
  },
  {
    id: 7,
    name: "Yoga Mat Premium",
    price: 29.99,
    rating: 4.8,
    reviews: 2150,
    image: "/rolled-yoga-mat.png",
    category: "Sports",
    inStock: true,
    prime: true,
  },
  {
    id: 8,
    name: "Phone Stand Adjustable",
    price: 14.99,
    rating: 4.5,
    reviews: 1340,
    image: "/phone-stand.jpg",
    category: "Electronics",
    inStock: false,
    prime: false,
  },
]

export default function Home() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [cartItems, setCartItems] = useState<Array<{ product: Product; quantity: number }>>([])
  const [showCart, setShowCart] = useState(false)

  const categories = [...new Set(products.map((p) => p.category))]

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = !selectedCategory || product.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchTerm, selectedCategory])

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item,
        )
      }
      return [...prev, { product, quantity }]
    })
  }

  const handleRemoveFromCart = (productId: number) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId))
  }

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId)
      return
    }
    setCartItems((prev) => prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item)))
  }

  const handleCheckout = () => {
    router.push(`/checkout?items=${encodeURIComponent(JSON.stringify(cartItems))}`)
  }

  return (
    <main className="min-h-screen bg-background">
      <Header cartCount={cartItems.length} onCartClick={() => setShowCart(!showCart)} onSearch={setSearchTerm} />

      {showCart ? (
        <Cart
          items={cartItems}
          onRemove={handleRemoveFromCart}
          onUpdateQuantity={handleUpdateQuantity}
          onClose={() => setShowCart(false)}
          onCheckout={handleCheckout}
        />
      ) : (
        <>
          {/* Hero Section */}
          <HeroSection onCategorySelect={setSelectedCategory} />

          {/* Products Section */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <ProductGrid
              products={filteredProducts}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onAddToCart={handleAddToCart}
            />
          </div>
        </>
      )}
    </main>
  )
}
