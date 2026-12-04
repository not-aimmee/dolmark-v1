import { Menu, ThumbsUp } from 'lucide-react'
import { useState } from 'react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'What we do', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Contact', href: '#contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="relative z-50 bg-white">
      <div className="flex h-10 items-center justify-center gap-3 bg-[#292929] px-4 text-center text-xs text-white sm:text-sm">
        <ThumbsUp size={14} fill="currentColor" />
        <span>Trusted sourcing, reliable exports, wider market reach.</span>
      </div>
      <div className="mx-auto flex h-28 max-w-[1280px] items-center justify-between px-6 md:h-36 md:justify-center">
        <a href="#" aria-label="Dolmark home">
          <img src="/images/dolmark-logo.png" alt="Dolmark" className="h-[76px] w-auto object-contain md:h-[92px]" />
        </a>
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

      <div className="border-t border-[#eee]">
        <nav className="mx-auto hidden h-14 max-w-[1180px] items-center justify-center md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="border-r border-[#e4c7c8] px-8 text-[13px] font-semibold tracking-[.06em] text-[#8e1015] uppercase transition-colors last:border-0 hover:text-[#e3181f]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      {open && (
        <nav className="absolute inset-x-4 top-[148px] flex flex-col gap-1 border border-[#eee] bg-white p-3 shadow-xl md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-4 py-3 text-sm font-semibold hover:bg-[#fff4df]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
