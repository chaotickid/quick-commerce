"use client"

import { X, Trash2, ShoppingBag } from "lucide-react"
import { Button } from "./ui/button"
import { Card } from "./ui/card"
import { Input } from "./ui/input"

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

interface CartItem {
  product: Product
  quantity: number
}

interface CartProps {
  items: CartItem[]
  onRemove: (productId: number) => void
  onUpdateQuantity: (productId: number, quantity: number) => void
  onClose: () => void
  onCheckout?: () => void
}

export default function Cart({ items, onRemove, onUpdateQuantity, onClose, onCheckout }: CartProps) {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <ShoppingBag className="w-8 h-8 text-blue-900 font-bold" />
          <h2 className="text-3xl font-bold text-gray-900">Shopping Cart</h2>
          {items.length > 0 && (
            <span className="ml-3 px-3 py-1 bg-blue-900 text-white rounded-full text-sm font-semibold">
              {items.length} item{items.length !== 1 ? "s" : ""}
            </span>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all duration-300"
        >
          <X className="w-6 h-6" />
        </Button>
      </div>

      {items.length === 0 ? (
        <Card className="p-16 text-center bg-gradient-to-b from-gray-50 to-white border border-gray-200">
          <ShoppingBag className="w-20 h-20 text-gray-300 mx-auto mb-4" />
          <p className="text-xl text-gray-600 mb-6 font-medium">Your cart is empty</p>
          <Button onClick={onClose} className="bg-blue-900 text-white hover:bg-blue-800 px-6 py-2 cursor-pointer">
            Continue Shopping
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card
                key={item.product.id}
                className="p-5 flex gap-5 hover:shadow-lg transition-all duration-300 hover:border-blue-200 border border-gray-200 bg-white"
              >
                <div className="relative flex-shrink-0">
                  <img
                    src={item.product.image || "/placeholder.svg"}
                    alt={item.product.name}
                    className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-lg transition-transform duration-300 hover:scale-105"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-base text-gray-900 mb-2">{item.product.name}</h3>
                    <p className="text-blue-900 font-bold text-lg">${item.product.price.toFixed(2)}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 mt-4">
                    <div className="flex items-center gap-1 bg-yellow-50 border-2 border-yellow-400 rounded-lg px-2 py-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        className="h-8 w-8 text-gray-700 hover:bg-yellow-100 font-bold cursor-pointer"
                      >
                        −
                      </Button>
                      <Input
                        type="number"
                        value={item.quantity}
                        onChange={(e) =>
                          onUpdateQuantity(item.product.id, Math.max(1, Number.parseInt(e.target.value) || 1))
                        }
                        className="w-12 h-8 text-center border-0 bg-white font-bold cursor-pointer"
                        min="1"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        className="h-8 w-8 text-gray-700 hover:bg-yellow-100 font-bold cursor-pointer"
                      >
                        +
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onRemove(item.product.id)}
                      className="ml-auto text-red-500 hover:text-red-700 hover:bg-red-50 transition-all duration-300 cursor-pointer"
                    >
                      <Trash2 className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24 bg-white border-2 border-gray-200 shadow-lg rounded-lg">
              <h3 className="font-bold text-xl mb-6 text-gray-900">Order Summary</h3>
              <div className="space-y-4 mb-6 pb-6 border-b-2 border-gray-200">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal ({totalQuantity} items)</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Tax (10%)</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-green-600 font-bold">
                  <span>Shipping</span>
                  <span>FREE</span>
                </div>
              </div>
              <div className="flex justify-between font-bold text-xl mb-6 p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                <span className="text-gray-900">Total</span>
                <span className="text-blue-900">${total.toFixed(2)}</span>
              </div>
              <Button
                className="w-full mb-3 font-bold h-12 rounded-lg bg-yellow-400 text-gray-900 hover:bg-yellow-500 transition-all duration-300 hover:shadow-lg cursor-pointer text-base"
                onClick={onCheckout}
              >
                Proceed to Checkout
              </Button>
              <Button
                variant="outline"
                className="w-full bg-white text-gray-900 border-2 border-gray-300 hover:bg-gray-50 transition-all duration-300 cursor-pointer font-semibold"
                onClick={onClose}
              >
                Continue Shopping
              </Button>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
