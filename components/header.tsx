"use client"

import type React from "react"

import { ShoppingCart, Menu, X } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "./ui/button"

interface HeaderProps {
  cartCount: number
  onCartClick: () => void
  onSearch?: (query: string) => void
  searchQuery?: string
}

export default function Header({ cartCount, onCartClick, onSearch, searchQuery = "" }: HeaderProps) {
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchInput, setSearchInput] = useState(searchQuery)

  const handleLogoClick = () => {
    router.push("/")
    setMobileMenuOpen(false)
  }

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchInput(value)
    onSearch?.(value)
  }

  return (
    <header className="bg-gradient-to-b from-blue-900 to-blue-950 sticky top-0 z-50 shadow-md">
      <div className="bg-blue-950 text-white py-2 px-4 text-center text-xs sm:text-sm font-medium">
        Free delivery on orders over $50
      </div>

      {/* Main Header */}
      <div className="border-b border-blue-800">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between py-4 gap-2 sm:gap-4">
            <button
              onClick={handleLogoClick}
              className="flex-shrink-0 hover:opacity-90 transition-opacity duration-200"
            >
              <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Quick<span className="text-yellow-400 ml-1">Shop</span>
              </div>
            </button>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Right Actions - Desktop */}
            <div className="hidden md:flex items-center gap-6">
              <button className="flex flex-col items-center gap-0.5 text-white text-xs hover:text-yellow-300 transition-colors duration-200 hover:bg-blue-800 px-3 py-2 rounded">
                <span className="font-semibold text-sm">Hello, Sign in</span>
                <span className="text-xs">Accounts & Lists</span>
              </button>
              <button className="flex flex-col items-center gap-0.5 text-white text-xs hover:text-yellow-300 transition-colors duration-200 hover:bg-blue-800 px-3 py-2 rounded">
                <span className="font-semibold text-sm">Returns</span>
                <span className="text-xs">& Orders</span>
              </button>
              <button
                onClick={onCartClick}
                className="relative flex flex-col items-center gap-0.5 text-white text-xs hover:text-yellow-300 transition-colors duration-200 hover:bg-blue-800 px-3 py-2 rounded cursor-pointer"
              >
                <ShoppingCart className="w-6 h-6" />
                <span className="font-semibold text-sm">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-yellow-400 text-blue-900 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile Actions */}
            <div className="md:hidden flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="relative text-white hover:bg-blue-800 hover:text-yellow-300 cursor-pointer"
                onClick={onCartClick}
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-yellow-400 text-blue-900 text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-blue-800 hover:text-yellow-300"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
