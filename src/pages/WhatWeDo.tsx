import { Link } from 'react-router-dom'

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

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

export function WhatWeDoPage() {
  return (
    <main>
      <section className="services-hero">
        <div className="page-shell services-hero__inner">
          <div className="services-hero__copy">
            <h1>We make regional sourcing simpler.</h1>
            <p>
              From one product line to a mixed shipment, we bring sourcing and export coordination
              together under one dependable partnership.
            </p>
          </div>
          <div className="services-hero__stamp" aria-hidden="true">
            <small>Our process</small>
            <span>Source</span>
            <span>Combine</span>
            <span>Ship</span>
          </div>
        </div>
      </section>

      <section className="process-section page-shell">
        <div className="section-title section-title--wine">
          <span>What we do</span>
          <span className="section-title__line" />
        </div>
        <div className="process-list">
          {services.map((service) => (
            <article key={service.number} className="process-item">
              <span className="process-item__number">{service.number}</span>
              <h2>{service.title}</h2>
              <p>{service.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="category-section">
        <div className="page-shell category-layout">
          <div className="category-copy">
            <h2>One order. A broad range of everyday essentials.</h2>
            <p>
              Our mixed-shipment capability gives customers the flexibility to combine the
              categories their market needs.
            </p>
          </div>
          <div className="category-list">
            <span>Food provisions</span>
            <span>Beverages</span>
            <span>Household goods</span>
            <span>Food packaging</span>
            <span>Plywood</span>
            <span>Hardware</span>
          </div>
        </div>
      </section>

      <section className="plywood-section page-shell">
        <div className="plywood-visual" aria-hidden="true">
          <strong>Plywood origins</strong>
          <span>Malaysia</span>
          <span>China</span>
          <span>Indonesia</span>
        </div>
        <div className="plywood-copy">
          <h2>Plywood expertise across three key origins.</h2>
          <p>
            We specialise in plywood of Malaysian, Chinese and Indonesian origin, including tropical
            hardwood and finger-joint timber.
          </p>
          <p>
            Beyond supply, we put our reputation, network and marketing reach behind suppliers and
            principals seeking new export markets.
          </p>
        </div>
      </section>

      <section className="partner-section">
        <div className="page-shell partner-layout">
          <h2>Looking for the right route into Indian Ocean markets?</h2>
          <div>
            <p>
              We are always interested in meeting new suppliers, principals and local agents who
              value long-term regional partnerships.
            </p>
            <Link className="page-link" to="/about">
              <span>Learn about Dolmark</span>
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
