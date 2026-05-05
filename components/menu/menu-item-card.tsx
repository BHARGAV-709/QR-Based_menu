import Image from 'next/image'
import { Button } from '@/components/ui/button'
import type { MenuItem } from '@/types/menu'

interface MenuItemCardProps {
  item: MenuItem
  onAddToCart: () => void
  priority?: boolean
}

export default function MenuItemCard({ item, onAddToCart, priority = false }: MenuItemCardProps) {
  return (
    <div className="bg-card border border-border/40 rounded-none overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
      {/* Item Image */}
      <div className="relative w-full h-56 overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          loading={priority ? 'eager' : 'lazy'}
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 text-[10px] uppercase tracking-widest font-bold">
          {item.category}
        </div>
      </div>

      {/* Item Details */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-serif font-bold text-card-foreground leading-tight">{item.name}</h3>
          <span className="text-lg font-bold text-primary">₹{item.price}</span>
        </div>
        <p className="text-sm text-muted-foreground mb-6 font-light leading-relaxed line-clamp-2">{item.description}</p>
        <Button
          onClick={onAddToCart}
          className="w-full bg-primary text-white hover:bg-foreground hover:text-background transition-colors duration-500 rounded-none uppercase tracking-widest text-xs font-bold py-6"
        >
          Add to Cart
        </Button>
      </div>
    </div>
  )
}

