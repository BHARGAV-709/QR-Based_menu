import { useState } from 'react'
import MenuItemCard from './menu-item-card'
import { menuItems } from '@/data/menu-data'
import type { MenuItem } from '@/types/menu'

interface MenuListProps {
  onAddToCart: (item: MenuItem) => void
}

export default function MenuList({ onAddToCart }: MenuListProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const categories = Array.from(new Set(menuItems.map((item) => item.category)))
  const filteredItems = selectedCategory
    ? menuItems.filter((item) => item.category === selectedCategory)
    : menuItems

  return (
    <div className="space-y-12">
      {/* Category Filter */}
      <div className="flex gap-10 overflow-x-auto pb-4 border-b border-border/20 scrollbar-hide">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`pb-4 whitespace-nowrap font-serif font-bold uppercase tracking-[0.2em] text-xs transition-all border-b-2 ${
            selectedCategory === null
              ? 'border-primary text-primary'
              : 'border-transparent text-foreground/40 hover:text-primary'
          }`}
        >
          All Menu
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`pb-4 whitespace-nowrap font-serif font-bold uppercase tracking-[0.2em] text-xs transition-all border-b-2 ${
              selectedCategory === category
                ? 'border-primary text-primary'
                : 'border-transparent text-foreground/40 hover:text-primary'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item, index) => (
          <MenuItemCard
            key={item.id}
            item={item}
            priority={index < 3}
            onAddToCart={() => onAddToCart(item)}
          />
        ))}
      </div>
    </div>
  )
}

