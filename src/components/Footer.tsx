import { useEffect, useRef, useState } from 'react'
import {
  ArrowUp,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import { FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa'

const currentYear = new Date().getFullYear()

const quickLinks = [
  { label: 'About', href: '/about' },
  { label: 'What we do', href: '/what-we-do' },
  { label: 'Products Gallery', href: '/products' },
  { label: 'Request A Quote', href: '/request-quote' },
  { label: 'Contact', href: '/contact' },
]

const services = [
  { label: 'Sourcing', href: '/#services' },
  { label: 'Consolidation', href: '/#services' },
  { label: 'Distribution', href: '/#services' },
  { label: 'Shipment coordination', href: '/#services' },
]

const products = [
  { label: 'Food provisions', href: '/products/food-provisions' },
  { label: 'Beverages', href: '/products/beverages' },
  { label: 'Household & consumer', href: '/products/household-consumer' },
  { label: 'Plywood', href: '/products/plywood' },
  { label: 'Hardware', href: '/products/hardware' },
  { label: 'Food packaging', href: '/products/food-packaging' },
]

const locations = ['Singapore'] // add the markets you serve

const socials = [
  { icon: FaLinkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { icon: FaWhatsapp, label: 'WhatsApp', href: 'https://wa.me/65XXXXXXXX' },
  { icon: FaFacebook, label: 'Facebook', href: 'https://www.facebook.com/' },
  { icon: FaInstagram, label: 'Instagram', href: 'https://www.instagram.com/' },
]

const headingClass = 'mb-5 text-xs font-semibold tracking-[.18em] text-[#fffaf4] uppercase'
const linkClass = 'text-sm font-light text-[#fffaf4]/70 transition-colors duration-200 hover:text-[#f3c9ca]'
const labelClass = 'text-sm font-light text-[#fffaf4]/50'
const contactLinkClass =
  'flex items-center gap-2 text-sm font-medium text-[#fffaf4]/70 transition-colors duration-200 hover:text-[#f3c9ca]'

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const el = footerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setShowScrollTop(entry.isIntersecting),
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <footer ref={footerRef} className="bg-[#861015] text-[#fffaf4]">
      {/* Tier 1: logo, quick links, locations, social */}
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-6 pt-16 pb-14 md:grid-cols-4 lg:px-8">
        <div>
          <a href="/" aria-label="Dolmark home" className="inline-block">
            {/* White badge keeps the red logo visible on the red background */}
            <span className="inline-grid place-items-center rounded-lg bg-white px-5 py-3">
              <img src="/images/dolmark-logo.png" alt="Dolmark" className="h-12 w-auto" draggable={false} />
            </span>
          </a>
          <p className="mt-5 max-w-[240px] text-sm leading-6 font-light text-[#fffaf4]/70">
            Singapore-based exporters of general merchandise. Established 1999.
          </p>
        </div>

        <div>
          <h2 className={headingClass}>Quick Links</h2>
          <ul className="flex flex-col gap-3">
            {quickLinks.map((item) => (
              <li key={item.label}>
                <a href={item.href} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={headingClass}>Locations</h2>
          <ul className="flex flex-col gap-3">
            {locations.map((loc) => (
              <li key={loc} className="text-sm text-[#fffaf4]/70">
                {loc}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={headingClass}>Get in Touch</h2>
          <ul className="flex gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-[#fffaf4]/25 text-[#fffaf4] transition-all duration-200 hover:scale-110 hover:border-white hover:bg-white hover:text-[#b31319]"
                >
                  <Icon size={18} strokeWidth={1.8} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tier 2: services, products, contact */}
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 border-t border-[#fffaf4]/15 px-6 py-12 md:grid-cols-4 lg:px-8">
        <div className="hidden md:block" />

        <div>
          <h2 className={headingClass}>What we do</h2>
          <ul className="flex flex-col gap-3">
            {services.map((item) => (
              <li key={item.label}>
                <a href={item.href} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={headingClass}>Products</h2>
          <ul className="flex flex-col gap-3">
            {products.map((item) => (
              <li key={item.label}>
                <a href={item.href} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={headingClass}>Contact Us</h2>
          <ul className="flex flex-col gap-3">
            <li className={labelClass}>For Enquiries</li>
            <li>
              <a href="mailto:info@dolmark.com" className={contactLinkClass}>
                <Mail className="h-4 w-4 shrink-0" />
                info@dolmark.com
              </a>
            </li>

            <li className={labelClass}>Phone</li>
            <li>
              <a href="tel:+65XXXXXXXX" className={contactLinkClass}>
                <Phone className="h-4 w-4 shrink-0" />
                +65 XXXX XXXX
              </a>
            </li>

            <li className={labelClass}>Business Hours</li>
            <li className="flex items-start gap-2 text-sm font-medium text-[#fffaf4]/70">
              <Clock className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Monday - Friday
                <br />
                9:00 AM - 5:00 PM
              </span>
            </li>

            <li className={labelClass}>Address</li>
            <li className="flex items-start gap-2 text-sm font-medium text-[#fffaf4]/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span>Your street address, Singapore 000000</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#fffaf4]/15">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-6 py-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p className="text-xs font-light text-[#fffaf4]/70">
            © {currentYear} Dolmark. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs font-light text-[#fffaf4]/70 transition-colors hover:text-[#f3c9ca]">
              Privacy Policy
            </a>
            <a href="#" className="text-xs font-light text-[#fffaf4]/70 transition-colors hover:text-[#f3c9ca]">
              Terms of Service
            </a>
          </div>
        </div>
      </div>

      {/* Scroll to top: appears while the footer is in view */}
      {showScrollTop && (
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed right-8 bottom-24 z-50 grid h-14 w-14 place-items-center rounded-full border border-white/30 bg-[#000000]/80 text-white shadow-lg transition-all hover:scale-110 hover:bg-[#e3181f]"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </footer>
  )
}