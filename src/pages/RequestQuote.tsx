import { useEffect, useState } from 'react'
import {
  ContactPage, Field, FormButton, Icon, PageIntro, container, heading, useEmailForm,
  type EmailSettings,
} from './Contact'

// Add your public EmailJS IDs here when the templates are ready.
const emailSettings: EmailSettings = {
  serviceId: '',
  publicKey: '',
  quoteTemplateId: '',
  contactTemplateId: '',
}

const categories = ['Food provisions', 'Beverages', 'Household goods', 'Food packaging', 'Plywood', 'Hardware']

const quoteFields = [
  { name: 'name', label: 'Name', placeholder: 'Full name', autoComplete: 'name', required: true },
  { name: 'company', label: 'Company', placeholder: 'Company', autoComplete: 'organization' },
  { name: 'email', label: 'Email', placeholder: 'you@company.com', autoComplete: 'email', type: 'email', required: true, wide: true },
  { name: 'phone', label: 'Phone', placeholder: 'With country code', autoComplete: 'tel', type: 'tel' },
  { name: 'market', label: 'Country / market', placeholder: 'e.g. Maldives', autoComplete: 'country-name' },
]

const checklist = [
  { title: 'Products', description: 'What you’re looking for, including any brands or specifications.' },
  { title: 'Quantities', description: 'Estimated quantities, pack sizes or order frequency.' },
  { title: 'Destination', description: 'The country, island or port your order is going to.' },
]

export function RequestQuote({ settings = emailSettings }: { settings?: EmailSettings }) {
  const form = useEmailForm(settings, settings.quoteTemplateId)

  return (
    <main>
      <PageIntro
        variant="quote"
        label="Procurement enquiries"
        title="Request a quote."
        description="Tell us what you need and where it’s going. We’ll get back to you with options, pricing and next steps."
      />
      <section className={`${container} grid items-start gap-10 py-14 sm:py-[68px] lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-24`} aria-labelledby="quote-form-title">
        <div className="min-w-0">
          <h2 id="quote-form-title" className={`${heading} text-[1.4rem] sm:text-[1.6rem]`}>Tell us what you need</h2>
          <p className="mt-2 text-base leading-7 text-[#675e58]">A few details are enough to get started.</p>
          <form className="mt-6 grid gap-x-5 gap-y-5 sm:grid-cols-2" onSubmit={form.submit} noValidate aria-busy={form.status.kind === 'pending'}>
            {quoteFields.map(({ wide, ...field }) => {
              const input = <Field key={field.name} {...field} error={form.errors[field.name]} onEdit={form.clearError} />
              return wide ? <div key={field.name} className="sm:col-span-2">{input}</div> : input
            })}
            <fieldset className="min-w-0 sm:col-span-2">
              <legend className="text-sm font-bold text-[#751015]">Product categories</legend>
              <p className="mt-1 text-sm text-[#675e58]">Select all that apply.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <label key={category} className="flex min-h-11 cursor-pointer items-center gap-2 border border-[#eadfd8] px-3 text-sm text-[#675e58] hover:border-[#a81117] has-checked:border-[#a81117] has-checked:bg-[#fff3d8] has-checked:text-[#751015]">
                    <input name="categories" type="checkbox" value={category} className="size-4 shrink-0 accent-[#a81117] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#751015]" />
                    {category}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="sm:col-span-2">
              <Field name="message" label="Message / quantities" placeholder="Products, quantities and destination." multiline required error={form.errors.message} onEdit={form.clearError} />
            </div>
            <div className="sm:col-span-2"><FormButton label="Send quote request" status={form.status} /></div>
          </form>
        </div>

        <aside className="relative border border-[#eadfd8] bg-[#fff8e9] px-6 py-7 sm:px-9 sm:py-9 lg:sticky lg:top-28 lg:mt-1" aria-labelledby="quote-checklist-title">
          <span className="absolute inset-x-0 top-0 h-[3px] bg-[#f3c23c]" aria-hidden="true" />
          <div className="flex items-center gap-4">
            <Icon name="clipboard" className="size-9 shrink-0 text-[#a81117]" />
            <h2 id="quote-checklist-title" className={`${heading} text-[1.75rem] sm:text-[2rem]`}>What to include</h2>
          </div>
          <p className="mt-2 text-[15px] leading-6 text-[#675e58]">These details help us prepare a useful quote.</p>
          <ol className="mt-5 divide-y divide-[#eadfd8] border-t border-[#eadfd8]">
            {checklist.map(({ title, description }, i) => (
              <li key={title} className="grid grid-cols-[1.75rem_1fr] gap-3 py-4 last:pb-0">
                <span className="text-lg font-bold tabular-nums text-[#a81117]" aria-hidden="true">0{i + 1}</span>
                <div>
                  <h3 className="font-bold text-[#751015]">{title}</h3>
                  <p className="mt-1 text-[15px] leading-6 text-[#675e58]">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </section>
    </main>
  )
}

function isContact() {
  return /(?:^|\/)contact\/?$/i.test(window.location.hash.slice(1) || window.location.pathname)
}

export default function RequestQuotePage() {
  const [contact, setContact] = useState(isContact)
  useEffect(() => {
    const updatePage = () => setContact(isContact())
    window.addEventListener('hashchange', updatePage)
    window.addEventListener('popstate', updatePage)
    return () => {
      window.removeEventListener('hashchange', updatePage)
      window.removeEventListener('popstate', updatePage)
    }
  }, [])
  useEffect(() => {
    document.title = `${contact ? 'Contact' : 'Request a Quote'} | Dolmark Exporters`
  }, [contact])

  return (
    <div className="min-h-screen bg-white font-['DM_Sans',sans-serif] text-[#675e58]">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Montserrat:wght@600;700;800&display=swap" />
      {contact ? <ContactPage settings={emailSettings} /> : <RequestQuote />}
    </div>
  )
}