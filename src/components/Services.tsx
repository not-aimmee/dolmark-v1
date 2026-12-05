export function Services() {
  return (
    <section className="export-story" id="services">
      <style>{`
        .export-story {
          --red: #c7151c;
          --wine: #861015;
          --cream: #fff1cf;
          --paper: #fffaf4;
          --ink: #3d342f;
          position: relative;
          overflow: hidden;
          background: var(--paper);
          color: var(--ink);
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .story-shell {
          position: relative;
          max-width: 1440px;
          min-height: 780px;
          margin: 0 auto;
          padding: 88px clamp(24px, 6vw, 90px) 82px;
        }

        .story-header {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 70px;
        }

        .heading-wrap {
          max-width: 760px;
        }

        .story-title {
          margin: 0;
          color: var(--wine);
          font-family: var(--font-nunito);
          font-size: clamp(52px, 6.6vw, 96px);
          font-weight: 400;
          letter-spacing: -.055em;
          line-height: .92;
          animation: fade-up .85s .1s both;
        }

        .story-title span {
          color: var(--wine);
          font-weight: 400;
        }

        .header-copy {
          width:  450px;
          flex: 0 0 auto;
          padding-top: 44px;
          animation: fade-up .8s .22s both;
        }

        .header-copy p {
          margin: 0;
          color: #6d625b;
          font-size: 28px;
          line-height: 1.75;
        }

        .story-link {
          display: inline-flex;
          margin-top: 24px;
          padding-bottom: 7px;
          align-items: center;
          gap: 20px;
          border-bottom: 1px solid var(--wine);
          color: var(--wine);
          font-family: var(--font-dm-sans);
          font-size: 18px;
          letter-spacing: .16em;
          text-decoration: none;
          text-transform: uppercase;
        }

        .story-link span {
          font-size: 17px;
          transition: transform .3s ease;
        }

        .story-link:hover span { transform: translateX(6px); }

        .image-stage {
          position: relative;
          height: 405px;
          margin-top: 56px;
          overflow: hidden;
          background: #89513e;
          animation: image-reveal 1s .18s cubic-bezier(.2,.75,.25,1) both;
        }

        .image-stage img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 54%;
          transform: scale(1.01);
          transition: transform 1.3s cubic-bezier(.2,.75,.25,1);
        }

        .image-stage:hover img { transform: scale(1.045); }

        .image-stage::after {
          position: absolute;
          inset: 0;
          content: "";
          background: linear-gradient(90deg, rgba(61, 18, 18, .34), transparent 48%, rgba(40, 18, 14, .08));
          pointer-events: none;
        }

        .image-note {
          position: absolute;
          z-index: 2;
          bottom: 27px;
          left: 30px;
          display: flex;
          align-items: center;
          gap: 12px;
          color: white;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .2em;
          text-transform: uppercase;
        }

        .image-note::before {
          width: 22px;
          height: 1px;
          background: white;
          content: "";
        }

        .promise {
          position: absolute;
          z-index: 3;
          right: clamp(42px, 9vw, 145px);
          bottom: 45px;
          width: min(420px, 37vw);
          padding: 31px 35px;
          background: var(--cream);
          box-shadow: 0 18px 50px rgba(63, 29, 21, .14);
          animation: fade-up .8s .5s both;
        }

        .promise p {
          margin: 0;
          color: var(--wine);
          font-family: var(--font-dm-sans) ;
          font-size: clamp(20px, 2vw, 28px);
          line-height: 1.25;
        }

        .promise small {
          display: block;
          margin-top: 14px;
          color: #8e7364;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .18em;
          text-transform: uppercase;
        }

        .corner-mark {
          position: absolute;
          top: -110px;
          right: -110px;
          width: 280px;
          height: 280px;
          border: 1px solid rgba(199, 21, 28, .12);
          border-radius: 50%;
          pointer-events: none;
        }

        .corner-mark::after {
          position: absolute;
          inset: 40px;
          border: 1px solid rgba(199, 21, 28, .08);
          border-radius: 50%;
          content: "";
        }

        @keyframes fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes image-reveal {
          from { opacity: 0; clip-path: inset(0 100% 0 0); }
          to { opacity: 1; clip-path: inset(0); }
        }

        @media (max-width: 820px) {
          .story-shell { padding-top: 67px; padding-bottom: 160px; }
          .story-header { flex-direction: column; gap: 26px; }
          .header-copy { width: min(100%, 520px); padding-top: 0; }
          .image-stage { height: 500px; margin-top: 43px; }
          .image-stage img { object-position: 54% center; }
          .promise {
            right: 40px;
            bottom: 52px;
            width: min(440px, calc(100% - 80px));
          }
        }

        @media (max-width: 520px) {
          .story-shell {
            min-height: auto;
            padding: 55px 21px 170px;
          }
          .story-title { font-size: 50px; }
          .image-stage {
            height: 450px;
            margin-top: 38px;
          }
          .image-stage img { object-position: 57% center; }
          .image-note { bottom: 21px; left: 21px; }
          .promise {
            right: 21px;
            bottom: 49px;
            width: calc(100% - 42px);
            padding: 26px;
          }
          .promise p { font-size: 22px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .export-story *, .export-story *::before, .export-story *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="story-shell">
        <span className="corner-mark" aria-hidden="true" />

        <div className="story-header">
          <div className="heading-wrap">
            
            <h2 className="story-title">
              Goods move.<br />
              <span>Trust travels.</span>
            </h2>
          </div>

          <div className="header-copy">
            <p>
              We connect reliable suppliers with growing markets, handling every detail with
              clarity, care and more than a decade of experience.
            </p>
            <a className="story-link" href="/#contact">
              Work with us <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="image-stage">
          <img
            src="/images/warehouse-1.webp"
            alt="A logistics specialist checking goods at a warehouse loading bay"
          />
          
        </div>

        <aside className="promise">
          <p>One dependable partner, wherever business takes you.</p>
        </aside>
      </div>
    </section>
  )
}

export default function App() {
  return <Services />
}
