export function Hero() {
  return (
    <section id="about" className="relative min-h-[500px] overflow-hidden bg-[#eee] md:min-h-[540px]">
      <img
        src="/images/export-warehouse.png"
        alt="Mixed merchandise prepared for export in a modern warehouse"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#2a0a0b]/45" />
      <div className="relative z-10 mx-auto flex min-h-[500px] max-w-[1100px] items-center justify-center px-6 text-center md:min-h-[540px]">
        <div className="max-w-4xl text-white">
          <p className="mb-4 text-xl font-nunito font-light tracking-[.16em] uppercase">
            Singapore-based exporter
          </p>
          <h1 className="text-[clamp(3.4rem,5.5vw,4.8rem)] leading-[1.14] font-regular font-montserrat tracking-[-.025em]">
            Your Trusted Gateway to Global Merchandise.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl font-dm-sans  leading-7 text-white/90 md:text-2xl">
            Sourcing and exporting food, beverages, household products, consumer goods and
            plywood to markets around the world.
          </p>
          <a href="/#contact" className="mt-6 inline-block rounded-lg bg-[#991016] px-7 py-2.5 text-sm font-bold tracking-[.06em] uppercase shadow-lg transition-colors hover:bg-[#861015]">
            Talk to us
          </a>
        </div>
      </div>
    </section>
  )
}
