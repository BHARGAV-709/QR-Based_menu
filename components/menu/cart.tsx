import { Button } from '@/components/ui/button'
import CartItem from './cart-item'
import type { CartItem as CartItemType } from '@/types/menu'
import { ShoppingBag } from 'lucide-react'

interface CartProps {
  items: CartItemType[]
  onUpdateQuantity: (itemId: string, quantity: number) => void
  onRemoveItem: (itemId: string) => void
  onPlaceOrder: () => void
  isMobile?: boolean
}

export default function Cart({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  isMobile = false,
}: CartProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className={`bg-card border border-border/40 rounded-none shadow-xl ${!isMobile && 'sticky top-28'}`}>
      <div className="p-6 border-b border-border/40 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-serif font-bold text-card-foreground flex items-center gap-2 tracking-wide">
            <ShoppingBag className="w-5 h-5 text-primary" /> Your Cart
          </h2>
          <p className="text-[10px] text-primary uppercase tracking-[0.2em] font-bold mt-1">
            {items.length} {items.length === 1 ? 'item' : 'items'} Selected
          </p>
        </div>
      </div>

      {/* Cart Items */}
      <div className={`divide-y divide-border/20 ${isMobile ? 'max-h-[60vh] overflow-y-auto' : 'max-h-[50vh] overflow-y-auto custom-scrollbar'}`}>
        {items.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-muted-foreground text-sm font-light italic">Your selection is empty</p>
          </div>
        ) : (
          items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onUpdateQuantity={(quantity) => onUpdateQuantity(item.id, quantity)}
              onRemove={() => onRemoveItem(item.id)}
            />
          ))
        )}
      </div>

      {/* Cart Summary */}
      {items.length > 0 && (
        <div className="p-6 bg-muted/50 space-y-6">
          <div className="space-y-3">
            <div className="flex justify-between text-xs uppercase tracking-widest text-muted-foreground font-medium">
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>
            <div className="flex justify-between text-xs uppercase tracking-widest text-muted-foreground font-medium">
              <span>Service Charge (5%)</span>
              <span>₹{(total * 0.05).toFixed(0)}</span>
            </div>
            <div className="flex justify-between text-2xl font-serif font-bold text-card-foreground pt-4 border-t border-border/40">
              <span>Total</span>
              <span className="text-primary">₹{(total * 1.05).toFixed(0)}</span>
            </div>
          </div>

          {/* Order Button */}
          <Button
            onClick={onPlaceOrder}
            className="w-full bg-primary text-white hover:bg-foreground hover:text-background transition-colors duration-500 rounded-none uppercase tracking-[0.2em] text-xs font-bold py-6 shadow-lg"
          >
            Place Order
          </Button>
        </div>
      )}
    </div>
  )
}

