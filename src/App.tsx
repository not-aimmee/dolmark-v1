import { Hero } from './components/Hero'
import Network from './components/Network'
import { ProductCategories } from './components/ProductCategories'
import { Services } from './components/Services'
import { Cta } from './components/Cta'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './layouts/SiteLayout'
import { ProductsPage } from './pages/ProductsPage'
import { CategoryPage } from './pages/CategoryPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ScrollToTop } from './assets/ScrollToTop'
import { AboutUs } from './pages/Aboutus'
import { WhatWeDoPage } from './pages/WhatWeDo'
import {ContactPage} from './pages/Contact'
import { RequestQuote } from './pages/RequestQuote'

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <ProductCategories />
      <Network />
      <Cta />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutUs />} />
          <Route path="what-we-do" element={<WhatWeDoPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/:categorySlug" element={<CategoryPage />} />
          <Route path="products/:categorySlug/:productSlug" element={<ProductDetailPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="request-quote" element={<RequestQuote />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
