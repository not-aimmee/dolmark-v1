import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { LOGO_H, LOGO_W, logoOutline } from '../assets/dolmarkLogo'
import { bordersPath, landPath, maldives, oceanLabel, singapore } from '../assets/worldMap'

export const container = 'mx-auto w-full max-w-[1160px] px-6 lg:px-10'
export const heading = "font-['Montserrat',sans-serif] font-bold leading-[1.06] tracking-[-0.045em] text-[#751015]"

const icons = {
  arrow: <><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></>,
  clipboard: <><rect x="8" y="3" width="8" height="4" rx="1"/><path d="M16 5h3v16H5V5h3m4 7h4m-4 4h4m-7-4h.01M9 16h.01"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 6 9 7 9-7"/></>,
  phone: <path d="M21 16v3a2 2 0 0 1-2.2 2A18 18 0 0 1 3 5.2 2 2 0 0 1 5 3h3l2 5-2.5 2a14 14 0 0 0 6.5 6.5l2-2.5Z"/>,
}

export function Icon({ name, className }: { name: keyof typeof icons; className: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>
}

const ROUTE = `M${singapore[0]} ${singapore[1]} Q ${(singapore[0] + maldives[0]) / 2} ${
  Math.max(singapore[1], maldives[1]) + 130
} ${maldives[0]} ${maldives[1]}`

function HeroDrawing({ quote }: { quote: boolean }) {
  const reduce = useReducedMotion()
  const size = 'hidden h-auto w-full max-w-[298px] justify-self-end md:block'

  // Request a quote: the Dolmark mark as an outline, same device as the About page hero.
  if (quote) {
    return (
      <svg aria-hidden="true" className={`${size} text-[#751015]`} viewBox={`-2 -2 ${LOGO_W + 4} ${LOGO_H + 4}`} fill="none">
        <motion.path
          d={logoOutline}
          stroke="currentColor"
          strokeOpacity=".55"
          strokeWidth="1.4"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.2 }}
        />
      </svg>
    )
  }

  // Contact: the Singapore to Maldives route on the real map, same as the About page.
  return (
    <svg aria-hidden="true" className={size} viewBox="110 200 630 250" fill="none">
      <path d={landPath} fill="#a81117" fillOpacity=".14" />
      <path d={bordersPath} stroke="#fff3d8" strokeWidth=".8" />
      <text x={oceanLabel[0]} y={oceanLabel[1] + 10} textAnchor="middle" fill="#751015" fillOpacity=".35" fontSize="15" fontWeight="700" letterSpacing="7">
        INDIAN OCEAN
      </text>
      <path d={ROUTE} stroke="#751015" strokeOpacity=".3" strokeWidth="2" strokeDasharray="3 7" />
      <motion.path
        d={ROUTE}
        stroke="#a81117"
        strokeWidth="3"
        strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.4 }}
      />
      {!reduce && (
        <g opacity="0">
          <animate attributeName="opacity" from="0" to="1" begin="2.6s" dur="0.2s" fill="freeze" />
          <path d="M11 0 L-8 -7 L-4 0 L-8 7 Z" fill="#a81117" stroke="#fff3d8" strokeWidth="1.5" strokeLinejoin="round">
            <animateMotion dur="9s" begin="2.6s" repeatCount="indefinite" rotate="auto" path={ROUTE} />
          </path>
        </g>
      )}
      <circle cx={singapore[0]} cy={singapore[1]} r="9" fill="#fff3d8" stroke="#751015" strokeWidth="4" />
      <text x={singapore[0]} y={singapore[1] + 38} textAnchor="middle" fill="#751015" fontSize="26" fontWeight="700">Singapore</text>
      <circle cx={maldives[0]} cy={maldives[1]} r="9" fill="#fff3d8" stroke="#d29b16" strokeWidth="4" />
      <text x={maldives[0]} y={maldives[1] - 22} textAnchor="middle" fill="#751015" fontSize="26" fontWeight="700">Maldives</text>
    </svg>
  )
}

export function PageIntro({ variant, label, title, description }: { variant: 'quote' | 'contact'; label: string; title: string; description: string }) {
  const quote = variant === 'quote'
  return (
    <section className={quote ? 'bg-[#f3c23c]' : 'bg-[#fff3d8]'} aria-labelledby={`${variant}-title`}>
      <div className={`${container} grid items-center gap-5 py-[54px] sm:py-[64px] md:grid-cols-[1fr_0.44fr] lg:min-h-[342px]`}>
        <div>
          <p className="flex items-center gap-3 text-lg font-bold uppercase tracking-[0.16em] text-[#751015]"><span  aria-hidden="true" />{label}</p>
          <h1 id={`${variant}-title`} className={`${heading} mt-5 text-[clamp(2.85rem,6.6vw,5.5rem)] tracking-[-0.055em]`}>{title}</h1>
          <p className={`mt-5 max-w-[540px] text-lg leading-8 ${quote ? 'text-[#542719]' : 'text-[#675e58]'}`}>{description}</p>
        </div>
        <HeroDrawing quote={quote} />
      </div>
    </section>
  )
}

export type EmailSettings = { serviceId: string; publicKey: string; quoteTemplateId: string; contactTemplateId: string }
type Status = { kind: 'idle' | 'pending' | 'success' | 'error'; message?: string }

export function useEmailForm(settings: EmailSettings | undefined, templateId: string | undefined) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  function clearError(name: string) {
    setErrors((current) => current[name] ? { ...current, [name]: '' } : current)
    setStatus((current) => current.kind === 'pending' || current.kind === 'idle' ? current : { kind: 'idle' })
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status.kind === 'pending') return
    const form = event.currentTarget
    const data = new FormData(form)
    const values = Object.fromEntries(['name', 'company', 'email', 'phone', 'market', 'message'].map((name) => [name, String(data.get(name) ?? '').trim()]))
    const nextErrors: Record<string, string> = {}
    if (!values.name) nextErrors.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = 'Enter a valid email address.'
    if (!values.message) nextErrors.message = 'Enter a message.'
    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      setStatus({ kind: 'idle' })
      const control = form.elements.namedItem(firstInvalid)
      if (control instanceof HTMLElement) control.focus()
      return
    }
    if (!settings?.serviceId || !settings.publicKey || !templateId) {
      setStatus({ kind: 'error', message: 'Email delivery is not connected yet. Your message was not sent.' })
      return
    }

    setStatus({ kind: 'pending' })
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: settings.serviceId,
          template_id: templateId,
          user_id: settings.publicKey,
          template_params: { ...values, categories: data.getAll('categories').join(', ') },
        }),
      })
      if (!response.ok) throw new Error('Email delivery failed')
      form.reset()
      setStatus({ kind: 'success', message: 'Thank you. Your message was sent to Dolmark Exporters.' })
    } catch {
      setStatus({ kind: 'error', message: 'We couldn’t send your message. Please try again.' })
    }
  }

  return { errors, status, submit, clearError }
}

type FieldProps = {
  name: string; label: string; placeholder: string; autoComplete?: string; type?: string;
  multiline?: boolean; required?: boolean; error?: string; onEdit: (name: string) => void;
}

export function Field({ name, label, placeholder, autoComplete, type, multiline, required, error, onEdit }: FieldProps) {
  const id = useId()
  const props = {
    id, name, placeholder, required, autoComplete,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
    onChange: () => onEdit(name),
    className: `block w-full min-w-0 border ${error ? 'border-[#a81117]' : 'border-[#eadfd8]'} bg-white px-3.5 py-3 text-base text-[#382f2c] placeholder:text-[#706761] outline-none focus-visible:border-[#751015] focus-visible:ring-2 focus-visible:ring-[#751015]`,
  }
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-2 block text-sm font-bold text-[#751015]">{label}{required && <span className="ml-1 text-[#a81117]" aria-hidden="true">*</span>}</label>
      {multiline ? <textarea {...props} rows={4} className={`${props.className} resize-y`} /> : <input {...props} type={type || 'text'} />}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-[#a81117]">{error}</p>}
    </div>
  )
}

export function FormButton({ label, status }: { label: string; status: Status }) {
  return (
    <>
      <button type="submit" disabled={status.kind === 'pending'} className="group inline-flex min-h-12 items-center gap-4 bg-[#a81117] px-5 py-3 text-sm font-bold text-white hover:bg-[#8e0d12] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#751015] disabled:cursor-wait">
        {status.kind === 'pending' ? 'Sending…' : label}
        <Icon name="arrow" className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
      </button>
      <div role="status" aria-live="polite">
        {status.message && <p className={`mt-4 border-l-[3px] px-3 py-2 text-sm font-medium ${status.kind === 'success' ? 'border-[#386344] bg-[#edf5ee] text-[#23492f]' : 'border-[#a81117] bg-[#fff3d8] text-[#751015]'}`}>{status.message}</p>}
      </div>
    </>
  )
}

// Replace the bracketed values when Dolmark's contact details are ready.
const details: { icon: keyof typeof icons; label: string; value: ReactNode }[] = [
  { icon: 'pin', label: 'Address', value: '30 Bussorah Street 199448' },
  { icon: 'mail', label: 'Email', value: 'dolmarkexporters@gmail.com ' },
  { icon: 'phone', label: 'Phone', value: '(+65) 6298 0835' },
]

export function ContactPage({ settings }: { settings?: EmailSettings }) {
  const form = useEmailForm(settings, settings?.contactTemplateId)

  return (
    <main>
      <PageIntro 
      variant="contact" 
      label="Contact Dolmark" 
      title="Get in touch." 
      description="Have a question about sourcing or shipping? Send us a note and we’ll get back to you." />
      <section className={`${container} grid items-start gap-10 py-14 sm:py-[68px] lg:grid-cols-[0.9fr_1.3fr] lg:gap-[76px] lg:pb-24`} aria-label="Contact details and message form">
        <section aria-labelledby="contact-details-heading">
          <h2 id="contact-details-heading" className={`${heading} text-[clamp(1.85rem,4vw,2.45rem)]`}>Contact details</h2>
          <p className="mt-3 text-lg font-bold leading-7 text-[#751015]">Dolmark Exporters Pte Ltd</p>
          <dl className="mt-5 max-w-sm divide-y divide-[#eadfd8] border-y border-[#eadfd8]">
            {details.map(({ icon, label, value }) => (
              <div key={label} className="grid grid-cols-[1.5rem_1fr] items-start gap-x-3.5 py-4">
                <Icon name={icon} className="row-span-2 mt-0.5 size-5 text-[#a81117]" />
                <dt className="text-sm font-bold text-[#751015]">{label}</dt>
                <dd className="mt-1 break-words leading-7 text-[#675e58]">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="min-w-0" aria-labelledby="contact-form-heading">
          <h2 id="contact-form-heading" className={`${heading} text-[clamp(1.85rem,4vw,2.45rem)]`}>Send us a message</h2>
          <p className="mt-3 text-base leading-7 text-[#675e58]">Let us know how we can help.</p>
          <form className="mt-8 grid gap-x-5 gap-y-5 sm:grid-cols-2" onSubmit={form.submit} noValidate aria-busy={form.status.kind === 'pending'}>
            <Field name="name" label="Name" placeholder="Your full name" autoComplete="name" required error={form.errors.name} onEdit={form.clearError} />
            <Field name="email" label="Email" placeholder="you@company.com" autoComplete="email" type="email" required error={form.errors.email} onEdit={form.clearError} />
            <div className="sm:col-span-2"><Field name="message" label="Message" placeholder="How can we help?" multiline required error={form.errors.message} onEdit={form.clearError} /></div>
            <div className="sm:col-span-2"><FormButton label="Send message" status={form.status} /></div>
          </form>
        </section>
      </section>
    </main>
  )
}