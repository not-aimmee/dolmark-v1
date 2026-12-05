import { Outlet } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'

export function SiteLayout() {
  return (
    <div className="min-h-screen bg-white text-[#251f1c]">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
