"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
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

interface ConfirmationData {
  orderId: string
  items: CartItem[]
  address: {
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
  timestamp: string
}

export default function OrderConfirmationPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const dataParam = searchParams.get("data")

  if (!dataParam) {
    return (
      <main className="min-h-screen bg-background">
        <Header cartCount={0} onCartClick={() => {}} />
        <div className="max-w-4xl mx-auto p-6">
          <Card className="p-12 text-center">
            <p className="text-lg text-muted-foreground">No order found. Please place an order first.</p>
            <Button className="mt-4" onClick={() => router.push("/")}>
              Continue Shopping
            </Button>
          </Card>
        </div>
      </main>
    )
  }

  const confirmationData: ConfirmationData = JSON.parse(decodeURIComponent(dataParam))
  const orderDate = new Date(confirmationData.timestamp).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const subtotal = confirmationData.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  return (
    <main className="min-h-screen bg-background">
      <Header cartCount={0} onCartClick={() => {}} />

      <div className="max-w-4xl mx-auto p-6">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <CheckCircle className="w-16 h-16 text-accent" />
          </div>
          <h1 className="text-4xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground text-lg">
            Thank you for your order. We will send you an email confirmation shortly.
          </p>
        </div>

        {/* Order Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Order Info */}
          <Card className="p-6">
            <h3 className="font-bold text-lg mb-4">Order Information</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Order ID</p>
                <p className="font-semibold font-mono text-lg">{confirmationData.orderId}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Order Date</p>
                <p className="font-semibold">{orderDate}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Estimated Delivery</p>
                <p className="font-semibold">
                  {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <p className="font-semibold text-accent">Processing</p>
              </div>
            </div>
          </Card>

          {/* Shipping Address */}
          <Card className="p-6">
            <h3 className="font-bold text-lg mb-4">Shipping Address</h3>
            <div className="space-y-2">
              <p className="font-semibold">
                {confirmationData.address.firstName} {confirmationData.address.lastName}
              </p>
              <p className="text-sm">{confirmationData.address.addressLine1}</p>
              {confirmationData.address.addressLine2 && (
                <p className="text-sm">{confirmationData.address.addressLine2}</p>
              )}
              <p className="text-sm">
                {confirmationData.address.city}, {confirmationData.address.state} {confirmationData.address.zipCode}
              </p>
              <p className="text-sm">{confirmationData.address.country}</p>
              <div className="mt-3 pt-3 border-t">
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="text-sm">{confirmationData.address.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="text-sm">{confirmationData.address.phone}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Order Items */}
        <Card className="p-6 mb-6">
          <h3 className="font-bold text-lg mb-4">Order Items</h3>
          <div className="space-y-4">
            {confirmationData.items.map((item) => (
              <div key={item.product.id} className="flex gap-4 pb-4 border-b last:border-0 last:pb-0">
                <img
                  src={item.product.image || "/placeholder.svg"}
                  alt={item.product.name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div className="flex-1">
                  <h4 className="font-semibold">{item.product.name}</h4>
                  <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                  <p className="text-sm font-semibold mt-1">${(item.product.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Order Summary */}
        <Card className="p-6 mb-6">
          <div className="space-y-3 mb-4 pb-4 border-b">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (10%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-accent font-semibold">FREE</span>
            </div>
          </div>
          <div className="flex justify-between font-bold text-xl">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </Card>

        {/* Actions */}
        <div className="flex gap-4 justify-center">
          <Button onClick={() => router.push("/")} className="min-w-40">
            Continue Shopping
          </Button>
          <Button variant="outline" className="min-w-40 bg-transparent">
            Track Order
          </Button>
        </div>
      </div>
    </main>
  )
}
