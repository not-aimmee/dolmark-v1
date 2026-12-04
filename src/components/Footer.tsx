import { ArrowUp } from 'lucide-react'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-white text-[#5e5752]">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-8 px-6 py-9 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="grid h-12 w-20 place-items-center px-3">
            <img src="/images/dolmark-logo.png" alt="Dolmark" className="h-9 w-auto" />
          </span>
          <p className="text-xs leading-5 text-[#777]">
            Singapore-based exporters
            <br />of general merchandise.
          </p>
        </div>
        <p className="text-xs text-[#999]">
          © {currentYear} Dolmark. All rights reserved.
        </p>
        <a
          href="#"
          aria-label="Back to top"
          className="grid h-10 w-10 place-items-center rounded-full border border-[#ddd] text-[#a81117] transition-colors hover:bg-[#fff3e0]"
        >
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  )
}
