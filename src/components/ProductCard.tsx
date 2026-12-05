import {
  Box,
  ChevronRight,
  CookingPot,
  CupSoda,
  Drill,
  Droplets,
  GlassWater,
  Hammer,
  Package,
  PanelsTopLeft,
  Sandwich,
  Soup,
  SprayCan,
  Toilet,
  Wheat,
  Wine,
} from 'lucide-react'
import { Link } from 'react-router'
import type { Product } from '../data/products'

const categoryStyles = {
  'food-provisions': 'bg-[#fff0ce] text-[#9b5514]',
  beverages: 'bg-[#e8f4ed] text-[#247353]',
  'household-consumer': 'bg-[#eaf0f8] text-[#355f91]',
  plywood: 'bg-[#f2e7dc] text-[#8a4e28]',
}

const iconSets = {
  'food-provisions': [CookingPot, Wheat, Soup, Sandwich],
  beverages: [Wine, CupSoda, GlassWater, Droplets],
  'household-consumer': [SprayCan, Toilet, Package, Droplets],
  plywood: [PanelsTopLeft, Hammer, Drill, Box],
}

function getProductIcon(product: Product) {
  const icons = iconSets[product.category]
  const value = [...product.slug].reduce((total, character) => total + character.charCodeAt(0), 0)
  return icons[value % icons.length]
}

export function ProductCard({ product }: { product: Product }) {
  const Icon = getProductIcon(product)

  return (
    <Link
      to={`/products/${product.category}/${product.slug}`}
      className="product-card group flex h-full flex-col overflow-hidden border border-[#eadfd8] bg-white"
    >
      <div className={`grid aspect-[4/3] place-items-center ${categoryStyles[product.category]}`}>
        <Icon size={66} strokeWidth={1.25} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-bold tracking-[.13em] text-[#b31319] uppercase">
          {product.packFormats}
        </p>
        <h3 className="mt-3 text-lg font-bold text-[#5f0d11]">{product.name}</h3>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#716761]">{product.summary}</p>
        <span className="mt-5 flex items-center gap-1 text-xs font-bold text-[#a81117]">
          View product <ChevronRight size={14} />
        </span>
      </div>
    </Link>
  )
}
