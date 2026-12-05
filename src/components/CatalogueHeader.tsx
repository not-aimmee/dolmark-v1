import { PackageSearch } from 'lucide-react'

interface CatalogueHeroProps {
  eyebrow?: string
  title: string
  description: string
}

export function CatalogueHero({
  title,
  description,
}: CatalogueHeroProps) {
  return (
    <section className="border-b border-[#f0dfd5] bg-[#fff3d8]">
      <div className="mx-auto grid max-w-[1160px] gap-8 px-6 py-14 md:grid-cols-[1fr_auto] md:items-end md:py-20">
        <div>
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.5rem,5vw,4.7rem)] leading-[1.04] font-bold tracking-[-.045em] text-[#751015]">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl leading-7 text-[#695f58]">{description}</p>
        </div>
        <PackageSearch className="hidden text-[#c7151c]/20 md:block" size={112} strokeWidth={1} />
      </div>
    </section>
  )
}
