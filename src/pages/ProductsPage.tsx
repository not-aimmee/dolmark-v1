import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { CatalogueHero } from '../components/CatalogueHeader'
import { ProductCard } from '../components/ProductCard'
import { categories, getProductsByCategory } from '../data/products'

export function ProductsPage() {
  return (
    <>
      <CatalogueHero
        title="General merchandise for diverse markets."
        description="Explore representative products across our key categories. Product specifications, brands and pack formats can be sourced around your market and shipment requirements."
      />

      <nav className="sticky top-0 z-30 border-b border-[#eee4de] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1160px] gap-7 overflow-x-auto px-6 py-4">
          {categories.map((category) => (
            <a
              key={category.slug}
              href={`#${category.slug}`}
              className="shrink-0 text-xs font-bold tracking-[.06em] text-[#8e1015] uppercase hover:text-[#e3181f]"
            >
              {category.shortName}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-[1160px] px-6">
        {categories.map((category, categoryIndex) => {
          const categoryProducts = getProductsByCategory(category.slug).slice(0, 6)

          return (
            <section
              id={category.slug}
              key={category.slug}
              className={`scroll-mt-20 py-16 lg:py-20 ${categoryIndex ? 'border-t border-[#eadfd8]' : ''}`}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow">Category {String(categoryIndex + 1).padStart(2, '0')}</p>
                  <h2 className="mt-3 text-3xl font-bold tracking-[-.03em] text-[#751015] sm:text-4xl">
                    {category.name}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-[#716761]">
                    {category.description}
                  </p>
                </div>
                <span className="text-xs text-[#918780]">Showing 6 of 10 products</span>
              </div>

              <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {categoryProducts.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>

              <div className="mt-9 text-center">
                <Link
                  to={`/products/${category.slug}`}
                  className="inline-flex items-center gap-2 rounded bg-[#b31319] px-6 py-3.5 text-xs font-bold tracking-[.06em] text-white uppercase transition-colors hover:bg-[#861015]"
                >
                  Show all {category.shortName} products <ArrowRight size={15} />
                </Link>
              </div>
            </section>
          )
        })}
      </div>
    </>
  )
}
