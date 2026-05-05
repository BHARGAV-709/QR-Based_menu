import { Minus, Plus, Trash2 } from 'lucide-react'
import type { CartItem } from '@/types/menu'

interface CartItemProps {
  item: CartItem
  onUpdateQuantity: (quantity: number) => void
  onRemove: () => void
}

export default function CartItemComponent({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemProps) {
  return (
    <div className="p-6 flex gap-4 items-center group">
      {/* Item Info */}
      <div className="flex-1">
        <h4 className="font-bold text-card-foreground mb-1">{item.name}</h4>
        <p className="text-xs text-muted-foreground uppercase tracking-widest">₹{item.price} per selection</p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-4 bg-muted p-1 border border-border rounded">
        <button
          onClick={() => onUpdateQuantity(item.quantity - 1)}
          className="p-2 hover:text-primary transition-colors disabled:opacity-30"
          disabled={item.quantity <= 1}
          aria-label="Decrease quantity"
        >
          <Minus className="w-3 h-3" />
        </button>
        <span className="w-6 text-center font-bold text-sm text-card-foreground">
          {item.quantity}
        </span>
        <button
          onClick={() => onUpdateQuantity(item.quantity + 1)}
          className="p-2 hover:text-primary transition-colors"
          aria-label="Increase quantity"
        >
          <Plus className="w-3 h-3" />
        </button>
      </div>

      {/* Total Price */}
      <div className="w-24 text-right">
        <p className="font-bold text-card-foreground">
          ₹{item.price * item.quantity}
        </p>
      </div>

      {/* Remove Button */}
      <button
        onClick={onRemove}
        className="p-2 text-muted-foreground hover:text-destructive transition-colors"
        aria-label="Remove item"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  )
}

