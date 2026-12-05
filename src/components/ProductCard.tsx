import {
  ChevronRight,
  PackageCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../data/products'
import { ProductImage } from '../assets/ProductImage'

const categoryStyles = {
  'food-provisions': 'bg-[#fff0ce] text-[#9b5514]',
  beverages: 'bg-[#e8f4ed] text-[#247353]',
  'household-consumer': 'bg-[#eaf0f8] text-[#355f91]',
  plywood: 'bg-[#f2e7dc] text-[#8a4e28]',
  hardware: 'bg-[#edf1f5] text-[#4b6075]',
  'food-packaging': 'bg-[#f8e9d8] text-[#9b5514]',
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/products/${product.category}/${product.slug}`}
      className="product-card group flex h-full flex-col overflow-hidden border border-[#eadfd8] bg-white"
    >
      <div className={`aspect-[4/3] overflow-hidden ${categoryStyles[product.category]}`}>
  <ProductImage
    slug={product.slug}
    name={product.name}
    fallback={<PackageCheck size={66} strokeWidth={1.25} />}
    className="h-full transition-transform duration-500 group-hover:scale-105"
  />
</div>
     <div className="flex flex-1 flex-col p-5">
  <h3 className="text-lg font-bold text-[#5f0d11]">{product.name}</h3>
  <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#716761]">{product.summary}</p>

  <div className="mt-4">
    <p className="text-[10px] font-bold tracking-[.14em] text-[#918780] uppercase">Available as</p>
    <ul className="mt-2 flex flex-wrap gap-1.5">
      {product.packFormats.map((format) => (
        <li
          key={format}
          className="rounded-xl border border-[#e8c4c5] px-4 py-1.5 text-sm font-semibold text-[#861015]"
        >
          {format}
        </li>
      ))}
    </ul>
  </div>

  <span className="mt-auto flex items-center gap-1 pt-5 text-xs font-bold text-[#a81117]">
    View product <ChevronRight size={14} />
  </span>
</div>
    </Link>
  )
}
