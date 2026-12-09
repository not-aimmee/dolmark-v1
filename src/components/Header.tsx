import { Menu } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const links = [
  { label: 'About', href: '/about' },
  { label: 'What we do', href: '/what-we-do' },
  { label: 'Products Gallery', href: '/products' },
  { label: 'Request A Quote', href: '/request-quote' },
  { label: 'Contact', href: '/contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="relative z-50 border-b border-[#eee] bg-white">
      <div className="mx-auto flex h-28 max-w-[1400px] items-center justify-between px-6 md:h-32 md:gap-10">
        <Link to="/" aria-label="Dolmark home" className="flex shrink-0 items-center gap-3">
          <img
            src="/images/dolmark-logo.png"
            alt="Dolmark"
            className="h-[76px] w-auto object-contain md:h-[92px]"
          />
          {/* Brand name and tagline */}
          <div className="flex flex-col">
            <span className="self-end pr-1 text-[10px] font-nunito font-light tracking-[0.12em] text-[#777777] md:text-xs">
              EST. 1999
            </span>
            <span className="text-[34px] font-nunito font-regular leading-[0.95] tracking-[-0.04em] text-[#8e1015] md:text-[48px]">
              Dolmark
            </span>
            <span className=" ml-24 text-[18px] font-nunito font-regular tracking-[0.08em] text-[#555555] md:text-[32px]">
              Exporters
            </span>
          </div>
        </Link>

        {/* Desktop nav, now beside the logo */}
        <nav
          className="hidden items-center md:flex"
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="border-r border-[#e4c7c8] px-5 text-[13px] font-semibold tracking-[.06em] text-[#8e1015] uppercase transition-colors last:border-0 last:pr-0 hover:text-[#e3181f] lg:px-8"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="rounded border border-[#ddd] p-3 text-[#b31319] md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <Menu size={22} />
        </button>
      </div>

      {open && (
        <nav className="absolute inset-x-4 top-[116px] flex flex-col gap-1 border border-[#eee] bg-white p-3 shadow-xl md:hidden">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-4 py-3 text-sm font-semibold hover:bg-[#fff4df]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}