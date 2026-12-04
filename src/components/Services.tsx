import { Boxes, Globe2, Handshake, PackageCheck } from 'lucide-react'

export function Services() {
  return (
    <section id="services" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="bg-[#fff1cf] p-8 sm:p-12 lg:p-14">
            <p className="eyebrow">Welcome to Dolmark</p>
            <h2 className="section-title mt-5">A dependable export partner.</h2>
            <div className="mt-5 h-0.5 w-20 bg-[#c7151c]" />
            <h3 className="mt-8 text-xl font-bold text-[#9b1117]">
              General merchandise, sourced with care
            </h3>
            <p className="mt-5 leading-7 text-[#625c55]">
              For more than a decade, Dolmark has connected trusted suppliers with customers
              across regional and international markets. Our reputation, marketing knowledge
              and business network help the brands we represent go further.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-px bg-[#ead9d1]">
            {[
              [Globe2, 'Export', 'International distribution'],
              [Handshake, 'Buying house', 'Local & regional sourcing'],
              [PackageCheck, 'Mixed shipments', 'Flexible consolidation'],
              [Boxes, 'Brand support', 'Wider market reach'],
            ].map(([Icon, title, text]) => {
              const ServiceIcon = Icon as typeof Globe2
              return (
                <div key={title as string} className="bg-[#fffaf4] p-7 sm:p-9">
                  <ServiceIcon className="text-[#c7151c]" size={30} strokeWidth={1.6} />
                  <h3 className="mt-7 font-bold text-[#861015]">{title as string}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#756b64]">{text as string}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
