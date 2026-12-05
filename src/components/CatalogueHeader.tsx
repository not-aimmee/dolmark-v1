import { PackageSearch } from 'lucide-react'

interface CatalogueHeroProps {
  title: string
  description: string
  image?: string
}

export function CatalogueHero({ title, description, image }: CatalogueHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#f0dfd5] bg-[#fff3d8]">
      {image && (
        <>
          <img
            src={image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* dark tint so the text stays readable */}
<div className="absolute inset-0 bg-black/50" />
        </>
      )}

      <div className="relative z-10 mx-auto grid max-w-[1160px] gap-8 px-6 py-14 md:grid-cols-[1fr_auto] md:items-end md:py-24">
        <div>
          <h1
            className={`max-w-4xl font-display text-[clamp(2.5rem,5vw,4.7rem)] leading-[1.15] font-Regular tracking-[-.045em] ${
              image ? 'text-white' : 'text-[#751015]'
            }`}
          >
            {title}
          </h1>
          <p className={`mt-6 max-w-2xl leading-7 ${image ? 'text-white/85' : 'text-[#695f58]'}`}>
            {description}
          </p>
        </div>
        {!image && (
          <PackageSearch className="hidden text-[#c7151c]/20 md:block" size={112} strokeWidth={1} />
        )}
      </div>
    </section>
  )
}