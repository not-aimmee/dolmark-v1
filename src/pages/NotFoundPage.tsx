import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="grid min-h-[480px] place-items-center px-6 py-20 text-center">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-4xl font-bold text-[#751015]">Page not found</h1>
        <p className="mt-4 text-[#716761]">The page you requested does not exist.</p>
        <Link
          to="/"
          className="mt-8 inline-block rounded bg-[#b31319] px-6 py-3 text-xs font-bold tracking-[.06em] text-white uppercase"
        >
          Return home
        </Link>
      </div>
    </section>
  )
}
