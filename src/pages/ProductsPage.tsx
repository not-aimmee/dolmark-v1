import { ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CatalogueHero } from '../components/CatalogueHeader'
import { ProductCard } from '../components/ProductCard'
import { categories, getProductsByCategory } from '../data/products'

export function ProductsPage() {
  const [active, setActive] = useState(categories[0].slug)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id as typeof active)
          }
        })
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )

    categories.forEach((category) => {
      const section = document.getElementById(category.slug)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <CatalogueHero
        title="General merchandise for diverse markets."
        description="Explore representative products across our key categories. Product specifications, brands and pack formats can be sourced around your market and shipment requirements."
        image="/images/wholesale-retail.webp"
      />

      <div className="mx-auto grid max-w-[1160px] gap-10 px-6 lg:grid-cols-[220px_1fr] lg:gap-16">
        <aside className="hidden lg:block">
          <nav className="sticky top-4 py-10">
            <p className="text-xl font-bold tracking-[.18em] text-[#000000] uppercase">
              Categories
            </p>
            <ul className="mt-6 space-y-1 border-l border-[#eadfd8]">
              {categories.map((category) => (
                <li key={category.slug}>
                  <a
                    href={`#${category.slug}`}
                    className={`-ml-px block border-l-2 py-2 pl-4 text-md transition-colors ${
                      active === category.slug
                        ? 'border-[#b31319] font-bold text-[#b31319]'
                        : 'border-transparent text-[#918780] hover:text-[#751015]'
                    }`}
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div>
          {categories.map((category, categoryIndex) => {
            const categoryProducts = getProductsByCategory(category.slug)
            const displayedProducts = categoryProducts.slice(0, 6)

            return (
              <section
                id={category.slug}
                key={category.slug}
                className={`scroll-mt-24 py-16 lg:py-20 ${
                  categoryIndex ? 'border-t border-[#eadfd8]' : ''
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h2 className="mt-3 text-3xl font-bold tracking-[-.03em] text-[#751015] sm:text-4xl">
                      {category.name}
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-[#716761]">
                      {category.description}
                    </p>
                  </div>
                  <span className="text-sm text-[#918780]">
                    Showing {displayedProducts.length} of {categoryProducts.length} products
                  </span>
                </div>

                <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {displayedProducts.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                </div>

                <div className="mt-9 text-center">
                  <Link
                    to={`/products/${category.slug}`}
                    className="inline-flex items-center gap-2 rounded bg-[#b31319] px-6 py-3.5 text-xs font-bold tracking-[.06em] text-white uppercase transition-colors hover:bg-[#861015]"
                  >
                    Show all {category.shortName} products
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </>
  )
}
