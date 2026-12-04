import { CheckCircle2 } from 'lucide-react'

const strengths = [
  'Over a decade in international trade',
  'Local and regional supplier network',
  'Mixed-shipment coordination',
  'Market-focused brand distribution',
]

export function Network() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1160px] gap-12 px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow">Our network</p>
          <h2 className="section-title mt-4">Your needs, first.</h2>
          <p className="mt-6 leading-7 text-[#6d645e]">
            Ordering with Dolmark is not just a transaction—it is a working partnership.
            Whatever your market requires, we coordinate sourcing and shipment around your
            priorities.
          </p>
          <ul className="mt-7">
            {strengths.map((strength) => (
              <li
                key={strength}
                className="flex items-center gap-3 border-b border-[#eadfda] py-3 text-sm font-medium"
              >
                <CheckCircle2 size={18} className="shrink-0 text-[#b31319]" />
                {strength}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative min-h-[430px] bg-[#f3c23c] p-8 sm:p-12">
          <div className="absolute top-0 right-0 h-24 w-24 border-t-[24px] border-r-[24px] border-white" />
          <p className="text-sm font-bold tracking-[.14em] text-[#821016] uppercase">Established experience</p>
          <p className="mt-5 text-7xl font-bold tracking-[-.07em] text-[#821016]">10+</p>
          <p className="mt-1 text-xl font-bold text-[#821016]">years in international trade</p>
          <p className="mt-8 max-w-sm leading-7 text-[#5b4514]">
            A strong regional network allows us to source, consolidate and distribute
            efficiently—helping suppliers and principals reach more customers.
          </p>
        </div>
      </div>
    </section>
  )
}
