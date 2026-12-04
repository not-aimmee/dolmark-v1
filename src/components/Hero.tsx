export function Hero() {
  return (
    <section id="about" className="relative min-h-[540px] overflow-hidden bg-[#eee] md:min-h-[620px]">
      <img
        src="/images/export-warehouse.png"
        alt="Mixed merchandise prepared for export in a modern warehouse"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#2a0a0b]/45" />
      <div className="relative z-10 mx-auto flex min-h-[540px] max-w-[1100px] items-center justify-center px-6 text-center md:min-h-[620px]">
        <div className="max-w-4xl text-white">
          <p className="mb-5 text-sm font-semibold tracking-[.16em] uppercase">
            Singapore-based exporters
          </p>
          <h1 className="text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[1.14] font-bold tracking-[-.035em]">
            Your trusted gateway to global merchandise.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/90 md:text-lg">
            Sourcing and exporting food, beverages, household products, consumer goods and
            plywood to markets around the world.
          </p>
          <a href="#contact" className="mt-8 inline-block rounded bg-[#c7151c] px-7 py-3.5 text-sm font-bold tracking-[.06em] uppercase shadow-lg transition-colors hover:bg-[#991016]">
            Talk to us
          </a>
        </div>
      </div>
    </section>
  )
}
