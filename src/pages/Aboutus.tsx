import {
  ArrowRight,
  Box,
  Boxes,
  CalendarDays,
  Globe2,
  Layers,
  MapPin,
  Warehouse,
} from 'lucide-react'
import { Link } from 'react-router'
import { MotionConfig, motion, useInView, type Variants } from 'motion/react'
import { useRef } from 'react'
import { LOGO_H, LOGO_W, logoOutline } from '../assets/dolmarkLogo'
import {
  MAP_H,
  MAP_W,
  bordersPath,
  landPath,
  maldives,
  oceanLabel,
  singapore,
} from "../assets/worldMap"

const ease = [0.22, 1, 0.36, 1] as const

const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

const heroFacts = [
  { icon: CalendarDays, label: 'Established', value: '1999' },
  { icon: Globe2, label: 'Core market', value: 'Indian Ocean' },
  { icon: Warehouse, label: 'Business', value: 'Buying house & exporter' },
]

const categories = [
  'Food provisions',
  'Beverages',
  'Household & consumer products',
  'Plywood',
  'Hardware',
  'Food packaging',
]

const proofPoints = [
  { value: '1999', text: 'Established in Singapore', icon: CalendarDays },
  { value: 'Mixed', text: 'Product categories in one shipment', icon: Box },
  { value: 'Regional', text: 'Reach across Indian Ocean markets', icon: MapPin },
  { value: 'Specialist', text: 'Plywood from Malaysia, China and Indonesia', icon: Warehouse },
]

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="overflow-hidden bg-[#fff3d8]">
      <div className="mx-auto grid max-w-[1160px] lg:grid-cols-[1.15fr_.85fr]">
        <motion.div
          className="flex min-h-[500px] flex-col justify-center px-6 py-16 lg:px-12"
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          <motion.h1
            variants={rise}
            className="max-w-3xl text-[clamp(2.7rem,5.5vw,5rem)] leading-[1.04] font-light tracking-[-.05em] text-[#751015]"
          >
            Singapore-based exporter of general merchandise, trading since 1999.
          </motion.h1>
          <motion.p variants={rise} className="mt-7 max-w-2xl text-lg leading-8 text-[#675e58]">
            Dolmark Exporters is a buying house and exporter connecting trusted products with
            customers across the Maldives and the wider Indian Ocean region.
          </motion.p>
        </motion.div>

        <div className="relative flex items-center overflow-hidden bg-[#aa1117] px-6 py-14 text-white lg:px-12">
          {/* Dolmark logo outline, drawn once on load */}
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${LOGO_W} ${LOGO_H}`}
            className="pointer-events-none absolute -top-6 -right-16 w-[26rem] max-w-none"
          >
            <motion.path
              d={logoOutline}
              fill="none"
              stroke="#f3c23c"
              strokeOpacity=".5"
              strokeWidth="1.2"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.4, ease: 'easeInOut', delay: 0.3 }}
            />
          </svg>
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${LOGO_W} ${LOGO_H}`}
            className="pointer-events-none absolute -right-28 top-6 w-[26rem] max-w-none"
          >
            <path
              d={logoOutline}
              fill="none"
              stroke="#f3c23c"
              strokeOpacity=".14"
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </svg>

          <motion.div
            className="relative w-full bg-[#8e0d12]/70 p-7 shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)] ring-1 ring-white/20 backdrop-blur-sm sm:p-9"
            initial={{ opacity: 0, y: 40, rotate: 1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.25 }}
          >
            <span className="absolute top-0 left-0 h-1 w-24 bg-[#f3c23c]" />
            <div className="flex items-start justify-between">
              <div>
                <p className="mt-3 text-2xl leading-tight font-regular">Dolmark Exporters Pte Ltd</p>
                <p className="mt-2 flex items-center gap-1.5 text-[#f3c23c]">
                  <MapPin size={16} /> Singapore
                </p>
              </div>
            </div>

            <motion.ul
              className="mt-8 grid gap-3"
              variants={stagger}
              initial="hidden"
              animate="show"
              transition={{ delayChildren: 0.7 }}
            >
              {heroFacts.map(({ icon: Icon, label, value }) => (
                <motion.li
                  key={label}
                  variants={rise}
                  className="flex items-center gap-4 border border-white/15 bg-white/5 px-4 py-3.5"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center bg-[#f3c23c] text-[#751015]">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <span>
                    <span className="block text-xs tracking-wide text-white/60 uppercase">{label}</span>
                    <span className="block font-semibold">{value}</span>
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Our story                                                          */
/* ------------------------------------------------------------------ */

function Story() {
  return (
    <section className="mx-auto max-w-[1160px] px-6 py-20 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="flex ml-2 items-center gap-3 text-2xl font-semibold text-[#b31319]">
               Our story
            </p>
            <h2 className="mt-5 text-[clamp(2.3rem,4vw,3.8rem)] leading-[1.07] font-bold tracking-[-.04em] text-[#751015]">
              One dependable partner, from source to shipment.
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-10">
          <Reveal className="grid gap-6 text-lg leading-8 text-[#675e58]">
            <p>
              Established in Singapore in 1999, Dolmark Exporters Pte Ltd is a buying house for
              local and regional merchandise, re-exported to markets that rely on consistent supply.
            </p>
            <p>
              Our range covers food provisions, beverages, household and consumer products, plywood,
              hardware and food packaging.
            </p>
          </Reveal>

          <motion.ul
            className="flex flex-wrap gap-3"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
          >
            {categories.map((c) => (
              <motion.li
                key={c}
                variants={rise}
                whileHover={{ y: -3 }}
                className="border border-[#eadfd8] bg-[#fff8ea] px-4 py-2 text-sm font-semibold text-[#751015]"
              >
                {c}
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            className="grid gap-4 sm:grid-cols-2"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.div variants={rise} className="border-l-4 border-[#f3c23c] bg-[#fff3d8] p-6">
              <Layers className="text-[#a81117]" size={26} strokeWidth={1.6} />
              <p className="mt-4 text-xl font-bold text-[#751015]">Single product line</p>
              <p className="mt-2 text-[#675e58]">We handle the sourcing and organise the shipment.</p>
            </motion.div>
            <motion.div variants={rise} className="border-l-4 border-[#a81117] bg-[#751015] p-6 text-white">
              <Boxes className="text-[#f3c23c]" size={26} strokeWidth={1.6} />
              <p className="mt-4 text-xl font-bold">Mixed shipment</p>
              <p className="mt-2 text-white/70">
                Several product categories, consolidated into one shipment.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Map                                                                */
/* ------------------------------------------------------------------ */

const ROUTE = `M${singapore[0]} ${singapore[1]} Q ${(singapore[0] + maldives[0]) / 2} ${
  Math.max(singapore[1], maldives[1]) + 130
} ${maldives[0]} ${maldives[1]}`

function RouteMap() {
  const ref = useRef<SVGSVGElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div className="relative overflow-hidden border border-white/20 bg-[#7d0b10]">
      <svg
        ref={ref}
        viewBox={`0 70 ${MAP_W} ${MAP_H - 170}`}
        className="block h-auto w-full"
        role="img"
        aria-label="Map showing the shipping route from Singapore to the Maldives across the Indian Ocean"
      >
        <defs>
          <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="#ffffff" strokeOpacity=".05" strokeWidth="1" />
          </pattern>
        </defs>

        <rect x="0" y="70" width={MAP_W} height={MAP_H} fill="url(#map-grid)" />

        <path d={landPath} fill="#b3191f" />
        <path d={bordersPath} fill="none" stroke="#7d0b10" strokeWidth=".7" />

        <text
          x={oceanLabel[0]}
          y={oceanLabel[1]}
          textAnchor="middle"
          fill="#ffffff"
          fillOpacity=".3"
          fontSize="15"
          fontWeight="700"
          letterSpacing="7"
        >
          INDIAN OCEAN
        </text>

        {/* faint full route, then the gold route drawing over it */}
        <path d={ROUTE} fill="none" stroke="#ffffff" strokeOpacity=".25" strokeWidth="2" strokeDasharray="3 7" />
        <motion.path
          d={ROUTE}
          fill="none"
          stroke="#f3c23c"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: inView ? 1 : 0 }}
          transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.6 }}
        />

        {/* ship, only mounted once visible so its motion starts with the route */}
        {inView && (
          <g opacity="0">
            <animate attributeName="opacity" from="0" to="1" begin="2.8s" dur="0.2s" fill="freeze" />
            <path d="M11 0 L-8 -7 L-4 0 L-8 7 Z" fill="#f3c23c" stroke="#7d0b10" strokeWidth="1.5" strokeLinejoin="round">
              <animateMotion
                dur="9s"
                begin="2.8s"
                repeatCount="indefinite"
                rotate="auto"
                path={ROUTE}
              />
            </path>
          </g>
        )}

        {/* Singapore */}
        <circle cx={singapore[0]} cy={singapore[1]} r="9" fill="#7d0b10" stroke="#f3c23c" strokeWidth="4" />
        <text x={singapore[0]} y={singapore[1] + 34} textAnchor="middle" fill="#fff" fontSize="20" fontWeight="700">
          Singapore
        </text>

        {/* Maldives */}
        <circle cx={maldives[0]} cy={maldives[1]} r="9" fill="#7d0b10" stroke="#ffffff" strokeWidth="4" />
        <text x={maldives[0]} y={maldives[1] - 22} textAnchor="middle" fill="#fff" fontSize="20" fontWeight="700">
          Maldives
        </text>
      </svg>
    </div>
  )
}

function Reach() {
  return (
    <section className="bg-[#a81117] text-white">
      <div className="mx-auto grid max-w-[1160px] gap-12 px-6 py-16 lg:grid-cols-[1.3fr_.7fr] lg:items-center lg:py-24">
        <Reveal>
          <RouteMap />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 text-[clamp(2.1rem,3.4vw,3.2rem)] leading-[1.08] font-regular tracking-[-.04em]">
            Built in Singapore. Connected across the Indian Ocean.
          </h2>
          <p className="mt-6 text-lg leading-8 text-white/75">
            Our core markets are the Republic of Maldives and other Indian Ocean islands. We bring
            together the products, origins and shipment formats these markets need.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-px bg-white/20">
            <div className="bg-[#a81117] py-4 pr-4">
              <dt className="text-xs tracking-wide text-white/60 uppercase">Origin</dt>
              <dd className="mt-1 flex items-center gap-2 font-semibold">
                <span className="h-2.5 w-2.5 rounded-full bg-[#f3c23c]" /> Singapore
              </dd>
            </div>
            <div className="bg-[#a81117] py-4 pl-5">
              <dt className="text-xs tracking-wide text-white/60 uppercase">Core market</dt>
              <dd className="mt-1 flex items-center gap-2 font-semibold">
                <span className="h-2.5 w-2.5 rounded-full bg-white" /> Maldives
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Proof points                                                       */
/* ------------------------------------------------------------------ */

function Proof() {
  const [first, second, third, fourth] = proofPoints
  const card = 'group relative overflow-hidden p-8 transition-shadow hover:shadow-[0_24px_40px_-24px_rgba(117,16,21,.45)]'

  return (
    <section className="mx-auto max-w-[1160px] px-6 py-20 lg:py-24">
      <div className="flex flex-col gap-7 pb-12 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <h2 className="max-w-3xl text-[clamp(2.2rem,4vw,3.8rem)] leading-[1.08] font-bold tracking-[-.04em] text-[#751015]">
            More than two decades of practical export experience.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Link
            className="group flex shrink-0 items-center gap-2 font-bold text-[#a81117]"
            to="/what-we-do"
          >
            Explore what we do
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1.5" />
          </Link>
        </Reveal>
      </div>

      <motion.div
        className="grid gap-4 lg:grid-cols-3 lg:grid-rows-2"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        <motion.article
          variants={rise}
          whileHover={{ y: -4 }}
          className={`${card} flex min-h-[300px] flex-col justify-between bg-[#a81117] text-white lg:row-span-2`}
        >
          
          <first.icon size={28} className="text-[#f3c23c]" strokeWidth={1.6} />
          <div className="relative">
            <strong className="block text-[clamp(3.5rem,6vw,5.5rem)] leading-none font-extrabold tracking-[-.05em]">
              {first.value}
            </strong>
            <p className="mt-3 max-w-[14rem] text-white/80">{first.text}</p>
          </div>
        </motion.article>

        {[second, third].map((item) => (
          <motion.article
            key={item.value}
            variants={rise}
            whileHover={{ y: -4 }}
            className={`${card} border border-[#eadfd8] bg-white`}
          >
            <item.icon size={26} className="text-[#d29b16]" strokeWidth={1.6} />
            <strong className="mt-8 block text-3xl text-[#751015]">{item.value}</strong>
            <p className="mt-2 text-sm leading-6 text-[#706761]">{item.text}</p>
            <span className="absolute bottom-0 left-0 h-1 w-0 bg-[#f3c23c] transition-all duration-500 group-hover:w-full" />
          </motion.article>
        ))}

        <motion.article
          variants={rise}
          whileHover={{ y: -4 }}
          className={`${card} flex flex-col justify-between gap-6 bg-[#fff3d8] sm:flex-row sm:items-end lg:col-span-2`}
        >
          <div>
            <fourth.icon size={26} className="text-[#a81117]" strokeWidth={1.6} />
            <strong className="mt-8 block text-3xl text-[#751015]">{fourth.value}</strong>
            <p className="mt-2 text-sm leading-6 text-[#675e58]">{fourth.text}</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {['Malaysia', 'China', 'Indonesia'].map((c) => (
              <li key={c} className="bg-[#751015] px-3 py-1.5 text-sm font-semibold text-white">
                {c}
              </li>
            ))}
          </ul>
        </motion.article>
      </motion.div>
    </section>
  )
}

export function AboutUs() {
  return (
    <MotionConfig reducedMotion="user">
      <div>
        <Hero />
        <Story />
        <Reach />
        <Proof />
      </div>
    </MotionConfig>
  )
}