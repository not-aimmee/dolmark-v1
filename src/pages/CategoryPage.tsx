import { ChevronLeft, Home } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { CatalogueHero } from '../components/CatalogueHeader'
import { ProductCard } from '../components/ProductCard'
import { getCategory, getProductsByCategory } from '../data/products'
import { NotFoundPage } from './NotFoundPage'

export function CategoryPage() {
  const { categorySlug } = useParams()
  const category = getCategory(categorySlug)

  if (!category) return <NotFoundPage />

  const categoryProducts = getProductsByCategory(category.slug)

  return (
    <>
      <CatalogueHero
        title={category.name}
        description={category.description}
        image="/images/wholesale-retail.webp"
      />
      <div className="mx-auto max-w-[1160px] px-6 py-14 lg:py-20">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <nav className="flex items-center gap-2 text-xl text-[#80756e]" aria-label="Breadcrumb">
            <Link to="/" aria-label="Home"><Home size={22} /></Link>
            <span>/</span>
            <Link to="/products">Products</Link>
            <span>/</span>
            <span className="font-semibold text-[#8e1015]">{category.name}</span>
          </nav>
          <Link to="/products" className="flex items-center gap-2 text-xl font-bold text-[#a81117]">
            <ChevronLeft size={22} /> All categories
          </Link>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categoryProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <p className="mt-10 border-l-2 border-[#e3ad2e] bg-[#fff8e9] px-5 py-4 text-sm leading-6 text-[#6d625b]">
          {category.note}
        </p>
      </div>
    </>
  )
}
