import { ArrowUpRight, Building2, Mail, MapPin, Phone } from 'lucide-react'

const details = [
  {
    icon: MapPin,
    label: 'Visit',
    value: '30 Bussorah St., Singapore 199448',
    href: 'https://maps.google.com/?q=30+Bussorah+St+Singapore+199448',
  },
  { icon: Phone, label: 'Call', value: '+65 6298 0835', href: 'tel:+6562980835' },
  {
    icon: Mail,
    label: 'Email',
    value: 'dolmarkexporters@gmail.com',
    href: 'mailto:dolmarkexporters@gmail.com',
  },
]

export function Contact() {
  return (
    <section id="contact" className="bg-[#a81117] text-white">
      <div className="mx-auto max-w-[1160px] px-6 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-bold tracking-[.2em] text-[#ffc928] uppercase">
              Locate us
            </p>
            <h2 className="mt-4 max-w-2xl text-[clamp(2.4rem,4vw,4.5rem)] leading-[1] font-bold tracking-[-.04em]">
              Let’s talk business.
            </h2>
          </div>
          <div>
            {details.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={label === 'Visit' ? '_blank' : undefined}
                rel="noreferrer"
                className="group grid grid-cols-[32px_1fr_auto] items-center gap-4 border-b border-white/20 py-4"
              >
                <Icon size={21} className="text-[#ffc928]" />
                <span>
                  <span className="block text-xs font-bold tracking-[.15em] text-white/55 uppercase">
                    {label}
                  </span>
                  <span className="mt-1 block font-semibold">{value}</span>
                </span>
                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            ))}
            <div className="mt-7 flex items-center gap-4 text-sm text-white/65">
              <Building2 size={19} className="text-[#ffc928]" />
              Fax: +65 6298 8930
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
