import {
  ArrowRight,
  Coffee,
  CookingPot,
  Hammer,
  PackageCheck,
  PanelsTopLeft,
  ShoppingBasket,
} from 'lucide-react'
import { Link } from 'react-router'
import { MotionConfig, motion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1] as const

const services = [
  {
    number: '01',
    title: 'Source',
    copy: 'We source food, beverages, household goods, plywood, hardware and food packaging from local and regional suppliers.',
  },
  {
    number: '02',
    title: 'Combine',
    copy: 'We organise mixed shipments, allowing customers to bring different product categories together in one practical order.',
  },
  {
    number: '03',
    title: 'Ship',
    copy: 'We coordinate the shipment to customers in the Maldives and across neighbouring Indian Ocean island markets.',
  },
]

// each step sits a little further along, like cargo moving down the line
const stepOffsets = ['', 'lg:ml-[10%]', 'lg:ml-[20%]']

// tiles packed like a mixed crate; vertical text on the narrow, tall ones
const crate = [
  {
    name: 'Food provisions',
    icon: CookingPot,
    cell: 'md:col-span-3 md:row-span-2',
    tone: 'bg-[#f3c23c] text-[#751015]',
    text: 'text-3xl sm:text-4xl',
    tilt: -2,
  },
  {
    name: 'Beverages',
    icon: Coffee,
    cell: 'md:col-span-3',
    tone: 'bg-[#fff3d8] text-[#751015]',
    text: 'text-2xl sm:text-3xl',
    tilt: 1.5,
  },
  {
    name: 'Household goods',
    icon: ShoppingBasket,
    cell: 'md:col-span-2 md:row-span-3',
    tone: 'bg-[#6a0d12] text-white',
    text: 'text-2xl sm:text-3xl',
    tilt: -1.5,
  },
  {
    name: 'Plywood',
    icon: PanelsTopLeft,
    cell: 'md:row-span-3',
    tone: 'bg-white text-[#a81117]',
    text: 'text-2xl md:[writing-mode:vertical-rl] md:rotate-180',
    tilt: 2,
  },
  {
    name: 'Food packaging',
    icon: PackageCheck,
    cell: 'md:col-span-2 md:row-span-2',
    tone: 'bg-[#c9161d] text-white',
    text: 'text-2xl sm:text-3xl',
    tilt: 1,
  },
  {
    name: 'Hardware',
    icon: Hammer,
    cell: 'md:row-span-2',
    tone: 'bg-[#ffd96b] text-[#751015]',
    text: 'text-xl md:[writing-mode:vertical-rl] md:rotate-180',
    tilt: -1,
  },
]

export function WhatWeDoPage() {
  return (
    <MotionConfig reducedMotion="user">
    <div>
      <section className="bg-[#f3c23c]">
        <div className="mx-auto grid max-w-[1160px] gap-10 px-6 py-16 lg:grid-cols-[1.2fr_.8fr] lg:items-center lg:py-20">
          <div>
            <h1 className="max-w-3xl text-[clamp(3rem,6vw,5.6rem)] leading-[1] font-bold tracking-[-.055em] text-[#751015]">
              We make regional sourcing simpler.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#5d4819]">
              From one product line to a mixed shipment, we bring sourcing and export coordination
              together under one dependable partnership.
            </p>
          </div>
          <div className="border-2 border-[#8e1015] p-8 text-[#751015]">
            <p className="text-lg font-semibold">Our process</p>
            <div className="mt-7 flex flex-wrap items-center gap-3 text-xl font-bold sm:text-2xl">
              <span>Source</span><ArrowRight size={20} /><span>Combine</span><ArrowRight size={20} /><span>Ship</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1160px] px-6 py-20 lg:py-28">
        <motion.h2
          className="text-[clamp(2.8rem,6vw,5.2rem)] leading-none font-bold tracking-[-.055em] text-[#751015]"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease }}
        >
          What we do
        </motion.h2>

        <div className="mt-14 lg:mt-20">
          {services.map(({ number, title, copy }, i) => (
            <motion.article
              key={number}
              className={`relative pt-6 pb-12 lg:pb-16 ${stepOffsets[i]}`}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-100px' }}
            >
              <motion.span
                className="absolute top-0 left-0 block h-px w-full origin-left bg-[#751015]"
                variants={{
                  hidden: { scaleX: 0 },
                  show: { scaleX: 1, transition: { duration: 1.1, ease } },
                }}
              />
              <div className="grid items-start gap-x-10 gap-y-4 sm:grid-cols-[auto_1fr] lg:grid-cols-[auto_minmax(0,22rem)_1fr]">
                <motion.span
                  className="text-[clamp(4.5rem,10vw,8.5rem)] leading-[.85] font-extrabold tracking-[-.06em]"
                  style={{ WebkitTextStroke: '2px #a81117' }}
                  variants={{
                    hidden: { color: 'rgba(243,194,60,0)' },
                    show: { color: 'rgba(243,194,60,1)', transition: { duration: 0.9, delay: 0.5 } },
                  }}
                >
                  {number}
                </motion.span>
                <motion.h3
                  className="text-[clamp(2.4rem,4.6vw,4rem)] leading-none font-bold tracking-[-.045em] text-[#751015] sm:pt-2"
                  variants={{
                    hidden: { opacity: 0, x: -24 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.7, ease, delay: 0.25 } },
                  }}
                >
                  {title}
                </motion.h3>
                <motion.p
                  className="max-w-md leading-7 text-[#6d645e] sm:col-start-2 lg:col-start-3 lg:pt-3"
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease, delay: 0.45 } },
                  }}
                >
                  {copy}
                </motion.p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-[#a81117] text-white">
        <div className="mx-auto grid max-w-[1160px] gap-12 px-6 py-16 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:py-20">
          <div>
            <h2 className="text-[clamp(2.3rem,4vw,3.8rem)] leading-[1.08] font-bold tracking-[-.04em]">
              One order. A broad range of everyday essentials.
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/75">
              Our mixed-shipment capability gives customers the flexibility to combine the
              categories their market needs.
            </p>
          </div>
          <motion.div
            className="grid grid-cols-2 gap-3 md:auto-rows-[7.5rem] md:grid-cols-6"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ staggerChildren: 0.09 }}
          >
            {crate.map(({ name, icon: Icon, cell, tone, text, tilt }) => (
              <motion.div
                key={name}
                className={`flex min-h-[8.5rem] flex-col justify-between p-5 ${cell} ${tone}`}
                variants={{
                  hidden: { opacity: 0, y: -36, rotate: tilt * 3 },
                  show: { opacity: 1, y: 0, rotate: 0, transition: { type: 'spring', stiffness: 170, damping: 16 } },
                }}
                whileHover={{ rotate: tilt, y: -4 }}
              >
                <Icon size={22} strokeWidth={1.7} />
                <span className={`block leading-[1.02] font-bold tracking-[-.03em] ${text}`}>{name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1160px] gap-12 px-6 py-20 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:py-24">
        <div className="relative min-h-[390px] overflow-hidden bg-[#f2e4d5] p-8">
          <div className="absolute right-0 bottom-0 left-0 flex h-44 items-end justify-center gap-3 px-8">
            {[160, 205, 135, 185, 150].map((height, index) => (
              <span
                key={height}
                className="block flex-1 border border-[#9b6845]/30 bg-[repeating-linear-gradient(0deg,#b98054_0,#b98054_8px,#d09b6e_9px,#d09b6e_11px)]"
                style={{ height: `${height}px` }}
                aria-hidden="true"
              />
            ))}
          </div>
          <div className="relative">
            <strong className="text-2xl text-[#751015]">Plywood origins</strong>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Malaysia', 'China', 'Indonesia'].map((origin) => (
                <span key={origin} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#8a4e28]">{origin}</span>
              ))}
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-[clamp(2.3rem,4vw,3.8rem)] leading-[1.08] font-bold tracking-[-.04em] text-[#751015]">
            Plywood expertise across three key origins.
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#675e58]">
            We specialise in plywood of Malaysian, Chinese and Indonesian origin, including tropical
            hardwood and finger-joint timber.
          </p>
          <p className="mt-5 text-lg leading-8 text-[#675e58]">
            Beyond supply, we put our reputation, network and marketing reach behind suppliers and
            principals seeking new export markets.
          </p>
        </div>
      </section>

      <section className="bg-[#fff3d8]">
        <div className="mx-auto grid max-w-[1160px] gap-8 px-6 py-14 md:grid-cols-[1fr_.75fr] md:items-center lg:py-16">
          <h2 className="text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.08] font-bold tracking-[-.04em] text-[#751015]">
            Looking for the right route into Indian Ocean markets?
          </h2>
          <div>
            <p className="leading-7 text-[#675e58]">
              We are always interested in meeting new suppliers, principals and local agents who
              value long-term regional partnerships.
            </p>
            <Link className="mt-6 flex w-fit items-center gap-2 font-bold text-[#a81117]" to="/about">
              Learn about Dolmark <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
    </MotionConfig>
  )
}