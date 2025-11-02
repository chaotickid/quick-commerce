"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Header from "@/components/header"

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

interface AddressForm {
  firstName: string
  lastName: string
  email: string
  phone: string
  addressLine1: string
  addressLine2: string
  city: string
  state: string
  zipCode: string
  country: string
}

export default function CheckoutPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const cartItemsParam = searchParams.get("items")
  const cartItems: CartItem[] = cartItemsParam ? JSON.parse(decodeURIComponent(cartItemsParam)) : []

  const [address, setAddress] = useState<AddressForm>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",
  })

  const [paymentMethod, setPaymentMethod] = useState("card")
  const [isProcessing, setIsProcessing] = useState(false)

  const handleInputChange = (field: keyof AddressForm, value: string) => {
    setAddress((prev) => ({ ...prev, [field]: value }))
  }

  const handlePlaceOrder = async () => {
    if (
      !address.firstName ||
      !address.lastName ||
      !address.email ||
      !address.phone ||
      !address.addressLine1 ||
      !address.city ||
      !address.state ||
      !address.zipCode
    ) {
      alert("Please fill in all required fields")
      return
    }

    setIsProcessing(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    const confirmationData = {
      orderId,
      items: cartItems,
      address,
      timestamp: new Date().toISOString(),
    }

    router.push(`/order-confirmation?data=${encodeURIComponent(JSON.stringify(confirmationData))}`)
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  return (
    <main className="min-h-screen bg-gray-50">
      <Header cartCount={0} onCartClick={() => {}} />

      <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
        <Button variant="ghost" className="mb-6 text-blue-600 hover:text-blue-800" onClick={() => router.back()}>
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to Cart
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Left Column - Address & Payment */}
          <div className="lg:col-span-2 space-y-4">
            {/* Delivery Address */}
            <Card className="p-4 sm:p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg sm:text-xl font-bold">Delivering to</h2>
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">Change</button>
              </div>
              <p className="text-sm text-gray-700">
                {address.addressLine1 || "Add address"} {address.city || ""} {address.state || ""}
              </p>
              <button className="text-blue-600 text-sm mt-2">+ Add delivery instructions</button>
            </Card>

            {/* Payment Methods */}
            <Card className="p-4 sm:p-6">
              <h3 className="text-lg font-bold mb-4">Payment method</h3>
              <div className="space-y-3">
                <label className="flex items-center p-3 border border-gray-200 rounded cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3"
                  />
                  <span className="text-sm">Credit & Debit Cards</span>
                </label>
                <label className="flex items-center p-3 border border-gray-200 rounded cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === "upi"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3"
                  />
                  <span className="text-sm">UPI / Wallet</span>
                </label>
                <label className="flex items-center p-3 border border-gray-200 rounded cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3"
                  />
                  <span className="text-sm">Cash on Delivery</span>
                </label>
              </div>
            </Card>

            {/* Address Form */}
            <Card className="p-4 sm:p-6">
              <h2 className="text-lg font-bold mb-4">Shipping Details</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1">First Name *</label>
                  <Input
                    placeholder="First name"
                    value={address.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    className="text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1">Last Name *</label>
                  <Input
                    placeholder="Last name"
                    value={address.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    className="text-sm"
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="block text-xs sm:text-sm font-medium mb-1">Email *</label>
                <Input
                  type="email"
                  placeholder="Email"
                  value={address.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="text-sm"
                />
              </div>

              <div className="mb-3">
                <label className="block text-xs sm:text-sm font-medium mb-1">Phone *</label>
                <Input
                  type="tel"
                  placeholder="Phone number"
                  value={address.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="text-sm"
                />
              </div>

              <div className="mb-3">
                <label className="block text-xs sm:text-sm font-medium mb-1">Address Line 1 *</label>
                <Input
                  placeholder="Street address"
                  value={address.addressLine1}
                  onChange={(e) => handleInputChange("addressLine1", e.target.value)}
                  className="text-sm"
                />
              </div>

              <div className="mb-3">
                <label className="block text-xs sm:text-sm font-medium mb-1">Address Line 2</label>
                <Input
                  placeholder="Apt, suite, etc."
                  value={address.addressLine2}
                  onChange={(e) => handleInputChange("addressLine2", e.target.value)}
                  className="text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1">City *</label>
                  <Input
                    placeholder="City"
                    value={address.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    className="text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1">State *</label>
                  <Input
                    placeholder="State"
                    value={address.state}
                    onChange={(e) => handleInputChange("state", e.target.value)}
                    className="text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1">ZIP *</label>
                  <Input
                    placeholder="ZIP"
                    value={address.zipCode}
                    onChange={(e) => handleInputChange("zipCode", e.target.value)}
                    className="text-sm"
                  />
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <Card className="p-4 sm:p-6 lg:sticky lg:top-20 lg:h-fit bg-yellow-50 border-gray-300">
              <h3 className="font-bold text-base sm:text-lg mb-4">Order Summary</h3>

              <div className="space-y-2 mb-4 max-h-64 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="text-xs sm:text-sm flex justify-between pb-2 border-b">
                    <span className="truncate">{item.product.name}</span>
                    <span className="flex-shrink-0 ml-2 font-medium">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 mb-4 pb-3 border-t pt-3">
                <div className="flex justify-between text-xs sm:text-sm">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm">
                  <span>Tax:</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm text-green-700 font-medium">
                  <span>Delivery:</span>
                  <span>FREE</span>
                </div>
              </div>

              <div className="flex justify-between font-bold text-base sm:text-lg mb-4 pb-3 border-t">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <Button
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                className="w-full bg-yellow-400 text-black hover:bg-yellow-500 font-bold py-2.5 text-sm sm:text-base rounded"
              >
                {isProcessing ? "Processing..." : "Use this payment method"}
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
