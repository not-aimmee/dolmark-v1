import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Network } from './components/Network'
import { ProductCategories } from './components/ProductCategories'
import { Services } from './components/Services'

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#fffdf9] text-[#251f1c]">
      <Header />
      <main>
        <Hero />
        <Services />
        <ProductCategories />
        <Network />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
