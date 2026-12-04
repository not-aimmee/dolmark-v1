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

const categories = [
  { icon: CookingPot, title: 'Food provisions', text: 'Pantry essentials and packaged foods' },
  { icon: Coffee, title: 'Beverages', text: 'Everyday drinks for varied markets' },
  { icon: Apple, title: 'Consumer goods', text: 'Recognised household product brands' },
  { icon: Droplets, title: 'Household care', text: 'Practical products for daily living' },
  { icon: Armchair, title: 'Home products', text: 'Useful goods for modern homes' },
  { icon: Hammer, title: 'Plywood', text: 'Versatile sheets for trade supply' },
  { icon: Box, title: 'Mixed cargo', text: 'Flexible multi-category orders' },
  { icon: PackageOpen, title: 'And more', text: 'Sourced around your requirements' },
]

export function ProductCategories() {
  return (
    <section id="products" className="bg-[#fffaf4] py-20 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-6 text-center">
        <div>
          <p className="eyebrow">Our catalogue</p>
          <h2 className="section-title mx-auto mt-4 max-w-2xl">Merchandise for every market.</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#716861]">
            Browse a practical range of product categories, available for individual or
            consolidated shipment requirements.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-y-12 sm:grid-cols-4 lg:grid-cols-8">
          {categories.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="category-card group px-2"
            >
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-[#e8c4c5] bg-white text-[#b31319]">
                <Icon size={28} strokeWidth={1.6} />
              </span>
              <h3 className="mt-4 text-sm font-bold text-[#861015]">{title}</h3>
              <p className="sr-only">{text}</p>
            </article>
          ))}
        </div>
        <a href="#contact" className="mt-14 inline-block rounded bg-[#b31319] px-7 py-3.5 text-xs font-bold tracking-[.08em] text-white uppercase transition-colors hover:bg-[#861015]">
          Enquire about our catalogue
        </a>
      </div>
    </section>
  )
}
