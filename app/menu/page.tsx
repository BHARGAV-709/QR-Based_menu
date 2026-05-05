'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import MenuList from '@/components/menu/menu-list'
import Cart from '@/components/menu/cart'
import { Button } from '@/components/ui/button'
import { ShoppingCart, ArrowLeft, UtensilsCrossed } from 'lucide-react'
import type { MenuItem, CartItem } from '@/types/menu'
import { toast } from 'sonner'

function MenuContent() {
  const searchParams = useSearchParams()
  const tableNumber = searchParams.get('table')
  const [cart, setCart] = useState<CartItem[]>([])
  const [isReviewOpen, setIsReviewOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('cafe-direct-cart')
      if (savedCart) setCart(JSON.parse(savedCart))
    } catch (e) {
      console.error('Failed to parse cart:', e)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('cafe-direct-cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        toast.success(`Added another ${item.name}`)
        return prev.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)
      }
      toast.success(`${item.name} added to cart`)
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity < 1) return
    setCart((prev) => prev.map((i) => i.id === itemId ? { ...i, quantity } : i))
  }

  const removeItem = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== itemId))
    toast.info('Item removed from cart')
  }

  const placeOrder = () => {
    setIsReviewOpen(true)
  }

  const confirmOrder = () => {
    toast.success('Order placed successfully!', {
      description: `Your order for Table ${tableNumber ?? 'N/A'} has been sent to the kitchen.`,
    })
    setCart([])
    localStorage.removeItem('cafe-direct-cart')
    setIsReviewOpen(false)
    setIsCartOpen(false)
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Navigation */}
      <nav className="w-full border-b border-border/40 py-5 px-6 md:px-12 flex items-center justify-between bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex-1"></div>
        <span className="text-2xl font-serif font-bold tracking-widest text-primary uppercase">Café Direct</span>
        <div className="flex-1 flex justify-end">
          {tableNumber && (
            <div className="px-4 py-2 bg-muted text-muted-foreground text-sm font-medium rounded-md">
              Table {tableNumber}
            </div>
          )}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-serif italic text-xl mb-3">Our Offerings</p>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-foreground tracking-tight">A Menu for Every Palate</h1>
          <div className="w-24 h-1 bg-primary/20 mx-auto mb-8 rounded-full" />
          <p className="text-foreground/70 max-w-2xl mx-auto leading-relaxed font-light text-lg">
            Every single dish on our thoughtfully curated menu is crafted with the utmost care and attention to detail, reflecting our unwavering commitment to quality, flavor, and exceptional dining experiences.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Menu Section */}
          <div className="flex-1">
            <MenuList onAddToCart={addToCart} />
          </div>

          {/* Sidebar Cart (Desktop) */}
          <aside className="hidden lg:block w-96">
            <Cart
              items={cart}
              onUpdateQuantity={updateQuantity}
              onRemoveItem={removeItem}
              onPlaceOrder={placeOrder}
            />
          </aside>
        </div>
      </main>

      {/* Mobile Cart Overlay */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsCartOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-card border-l border-border">
            <div className="h-full flex flex-col overflow-y-auto">
              <div className="p-6 border-b border-border flex items-center justify-between">
                <h2 className="text-xl font-bold text-card-foreground">Your Order</h2>
                <Button
                  variant="ghost"
                  onClick={() => setIsCartOpen(false)}
                  className="text-muted-foreground hover:text-card-foreground"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" /> Back
                </Button>
              </div>
              <Cart
                items={cart}
                onUpdateQuantity={updateQuantity}
                onRemoveItem={removeItem}
                onPlaceOrder={placeOrder}
                isMobile
              />
            </div>
          </div>
        </div>
      )}

      {/* Review Order Popup */}
      {isReviewOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsReviewOpen(false)}
          />
          <div className="relative bg-card rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-bold text-card-foreground mb-4">Review Your Order</h2>
              
              {/* Order Items */}
              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                    <div className="flex-1">
                      <h3 className="font-medium text-card-foreground">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">₹{item.price} × {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-card-foreground">₹{item.price * item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="border-t border-border pt-4 mb-6">
                <div className="flex justify-between text-sm text-muted-foreground mb-2">
                  <span>Subtotal</span>
                  <span>₹{cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground mb-2">
                  <span>Service Charge (5%)</span>
                  <span>₹{(cart.reduce((sum, item) => sum + item.price * item.quantity, 0) * 0.05).toFixed(0)}</span>
                </div>
                <div className="flex justify-between font-bold text-card-foreground pt-2 border-t border-border">
                  <span>Total</span>
                  <span>₹{(cart.reduce((sum, item) => sum + item.price * item.quantity, 0) * 1.05).toFixed(0)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  onClick={() => setIsReviewOpen(false)}
                  variant="outline"
                  className="flex-1 border-border text-card-foreground hover:bg-muted"
                >
                  Change Items
                </Button>
                <Button
                  onClick={confirmOrder}
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Confirm Order
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Floating Cart Button */}
      {totalItems > 0 && !isCartOpen && (
        <div className="fixed bottom-8 right-8 z-50 lg:hidden">
          <button
            onClick={() => setIsCartOpen(true)}
            aria-label="View cart"
            className="w-16 h-16 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors flex items-center justify-center relative"
          >
            <ShoppingCart className="w-7 h-7" />
            <span className="absolute -top-1 -right-1 bg-background text-foreground text-[10px] font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-primary">
              {totalItems}
            </span>
          </button>
        </div>
      )}
    </div>
  )
}

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <p className="text-muted-foreground font-medium text-2xl animate-pulse">Loading menu...</p>
        </div>
      }
    >
      <MenuContent />
    </Suspense>
  )
}
