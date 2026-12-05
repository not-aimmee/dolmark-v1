import { useState } from 'react'
import {
  Apple,
  Armchair,
  Box,
  Coffee,
  CookingPot,
  Droplets,
  Hammer,
  PackageOpen,
} from 'lucide-react'
import { Link} from 'react-router-dom'

const categories = [
  { icon: CookingPot, title: 'Food provisions', text: 'Pantry essentials and packaged foods', image: '/images/food.webp' },
  { icon: Coffee, title: 'Beverages', text: 'Everyday drinks for varied markets', image: '/images/beverages.webp' },
  { icon: Apple, title: 'Consumer goods', text: 'Recognised household product brands', image: '/images/consumer.webp' },
  { icon: Droplets, title: 'Household care', text: 'Practical products for daily living', image: '/images/household.webp' },
  { icon: Armchair, title: 'Home products', text: 'Useful goods for modern homes', image: '/images/home.webp' },
  { icon: Hammer, title: 'Plywood', text: 'Versatile sheets for trade supply', image: '/images/plywood.webp' },
  { icon: Box, title: 'Mixed cargo', text: 'Flexible multi-category orders', image: '/images/cargo.webp' },
  { icon: PackageOpen, title: 'And more', text: 'Sourced around your requirements', image: '/images/more.webp' },
]

export function ProductCategories() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const isActive = activeIndex !== null

  return (
    <section id="products" className="relative overflow-hidden bg-[#fffaf4] py-20 lg:py-24">
      {/* Background images */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {categories.map(({ image, title }, i) => (
          <img
            key={title}
            src={image}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out ${
              activeIndex === i ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        {/* Light dark tint: image stays visible, white text stays readable */}
        <div
          className={`absolute inset-0 bg-black/35 transition-opacity duration-500 ${
            isActive ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1160px] px-6 font-nunito text-center">
        <div className="font-nunito">
          <p className={` transition-colors text-3xl duration-500 ${isActive ? '!text-white' : ''}`}>
            Our Catalogue
          </p>
          <h1
            className={`section-title mx-auto mt-3 max-w-2xl transition-colors duration-500 ${
              isActive ? '!text-white' : ''
            }`}
          >
            Merchandise for every market.
          </h1>
          <p
            className={`mx-auto text-3xl mt-5 max-w-5xl leading-9 transition-colors duration-500 ${
              isActive ? 'text-white/90' : 'text-[#716861]'
            }`}
          >
            Browse a practical range of product categories, available for individual or
            consolidated shipment requirements.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-y-12 sm:grid-cols-4 lg:grid-cols-8">
          {categories.map(({ icon: Icon, title, text }, i) => (
            <article
              key={title}
              tabIndex={0}
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
              onFocus={() => setActiveIndex(i)}
              onBlur={() => setActiveIndex(null)}
              className="category-card group px-2 outline-none"
            >
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-[#e8c4c5] bg-white text-[#b31319]">
                <Icon size={28} strokeWidth={1.6} />
              </span>
              <h3
                className={`mt-4 text-sm font-bold transition-colors duration-500 ${
                  isActive ? 'text-white' : 'text-[#861015]'
                }`}
              >
                {title}
              </h3>
              <p className="sr-only">{text}</p>
            </article>
          ))}
        </div>

        <Link to="/products"           className="mt-14 inline-block rounded-xl bg-[#b31319] px-10 py-5 text-md font-montserrat font-regular tracking-[.08em] text-white uppercase transition-colors hover:bg-[#861015]">  
        Browse the full catalogue
        </Link>
      </div>
    </section>
  )
}