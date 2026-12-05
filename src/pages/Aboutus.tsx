import { Link } from 'react-router-dom'

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function CargoMark() {
  return (
    <div className="cargo-mark">
      <span>Dolmark Exporters Pte Ltd</span>
      <strong>Singapore</strong>
      <dl>
        <div>
          <dt>Established</dt>
          <dd>1999</dd>
        </div>
        <div>
          <dt>Core market</dt>
          <dd>Indian Ocean</dd>
        </div>
        <div>
          <dt>Business</dt>
          <dd>Buying house &amp; exporter</dd>
        </div>
      </dl>
    </div>
  )
}

export function AboutUsPage() {
  return (
    <main>
      <section className="about-hero">
        <div className="page-shell about-hero__inner">
          <div className="about-hero__copy">
            <h1>Singapore-based exporter of general merchandise, trading since 1999.</h1>
            <p>
              Dolmark Exporters is a buying house and exporter connecting trusted products with
              customers across the Maldives and the wider Indian Ocean region.
            </p>
          </div>
          <CargoMark />
        </div>
        <span className="about-hero__disc" aria-hidden="true" />
      </section>

      <section className="story-section page-shell">
        <div className="section-title">
          <span>Our story</span>
          <span className="section-title__line" />
        </div>
        <div className="story-layout">
          <h2>One dependable partner, from source to shipment.</h2>
          <div className="story-copy">
            <p>
              Established in Singapore in 1999, Dolmark Exporters Pte Ltd is a buying house for
              local and regional merchandise, re-exported to markets that rely on consistent supply.
            </p>
            <p>
              Our range covers food provisions, beverages, household and consumer products, plywood,
              hardware and food packaging. Whether you need a single product line or a mixed
              shipment, we handle the sourcing and organise the shipment.
            </p>
          </div>
        </div>
      </section>

      <section className="reach-section">
        <div className="page-shell reach-layout">
          <div className="reach-map" aria-hidden="true">
            <span className="reach-map__singapore">Singapore</span>
            <span className="reach-map__route" />
            <span className="reach-map__maldives">Maldives</span>
            <span className="reach-map__island reach-map__island--one" />
            <span className="reach-map__island reach-map__island--two" />
            <span className="reach-map__island reach-map__island--three" />
          </div>
          <div className="reach-copy">
            <h2>Built in Singapore. Connected across the Indian Ocean.</h2>
            <p>
              Our core markets are the Republic of Maldives and other Indian Ocean islands. We bring
              together the products, origins and shipment formats these markets need.
            </p>
          </div>
        </div>
      </section>

      <section className="proof-section page-shell">
        <div className="proof-intro">
          <h2>More than two decades of practical export experience.</h2>
          <Link className="page-link" to="/what-we-do">
            <span>Explore what we do</span>
            <ArrowIcon />
          </Link>
        </div>
        <div className="proof-list">
          <article>
            <strong>1999</strong>
            <p>Established in Singapore</p>
          </article>
          <article>
            <strong>Mixed</strong>
            <p>Product categories in one shipment</p>
          </article>
          <article>
            <strong>Regional</strong>
            <p>Reach across Indian Ocean markets</p>
          </article>
          <article>
            <strong>Specialist</strong>
            <p>Plywood from Malaysia, China and Indonesia</p>
          </article>
        </div>
      </section>
    </main>
  )
}
