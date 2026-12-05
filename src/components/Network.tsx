export default function Network() {
  return (
    <main className=" bg-[#fffaf4] px-6 py-16 text-[#1c1c1c] sm:px-10 lg:px-16">
      <section className="mx-auto w-full max-w-6xl ">
        <div className="flex flex-col gap-14 lg:flex-row lg:items-start lg:justify-between lg:gap-24">
          <div className="max-w-2xl">
            <p className="mb-6 text-lg font-regular font-montserrat tracking-[0.18em] text-[#c45135] uppercase">
              Our network
            </p>
            <h1 className="text-5xl leading-[1.09] font-nunito font-regular tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              Your needs,
              <br />
              Always first.
            </h1>
          </div>

          <div className="max-w-md lg:pt-8">
            <p className="text-2xl leading-8 text-[#5f5c57]">
              Ordering with Dolmark is more than a transaction. We work around your market,
              coordinating sourcing and shipment with care.
            </p>
            <p className="mt-8 text-lg font-medium text-[#1c1c1c]">
              Source <span className="mx-3 text-[#b8b4ad]">—</span> Consolidate
              <span className="mx-3 text-[#b8b4ad]">—</span> Distribute
            </p>
          </div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-8 pt-2 sm:flex-row sm:items-end lg:mt-28">
          <p className="max-w-md text-xl leading-6 text-[#77736d]">
            A trusted regional network helping suppliers and principals reach more customers.
          </p>
          <div className="flex items-baseline gap-4">
            <span className="text-5xl font-medium tracking-[-0.05em]">25+</span>
            <span className="text-2xl text-[#77736d]">years in international trade</span>
          </div>
        </div>
      </section>
    </main>
  )
}
