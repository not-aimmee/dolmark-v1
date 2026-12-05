import {
  ArrowRight,
  Box,
  CheckCircle2,
  ChevronLeft,
  Globe2,
  Home,
  Layers3,
  PackageCheck,
} from 'lucide-react'
import { Link, useParams } from 'react-router'
import { ProductCard } from '../components/ProductCard'
import { getCategory, getProduct, getProductsByCategory } from '../data/products'
import { NotFoundPage } from './NotFoundPage'

export function ProductDetailPage() {
  const { categorySlug, productSlug } = useParams()
  const category = getCategory(categorySlug)
  const product = getProduct(categorySlug, productSlug)

  if (!category || !product) return <NotFoundPage />

  const relatedProducts = getProductsByCategory(category.slug)
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3)

  return (
    <>
      <div className="bg-[#fffaf4]">
        <div className="mx-auto max-w-[1160px] px-6 py-5">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-[#80756e]" aria-label="Breadcrumb">
            <Link to="/" aria-label="Home"><Home size={14} /></Link>
            <span>/</span>
            <Link to="/products">Products</Link>
            <span>/</span>
            <Link to={`/products/${category.slug}`}>{category.name}</Link>
            <span>/</span>
            <span className="font-semibold text-[#8e1015]">{product.name}</span>
          </nav>
        </div>
      </div>

      <section className="mx-auto grid max-w-[1160px] gap-10 px-6 py-14 lg:grid-cols-[.9fr_1.1fr] lg:py-20">
        <div className="grid min-h-[420px] place-items-center bg-[#fff0ce] text-[#9b5514]">
          <PackageCheck size={120} strokeWidth={1} />
        </div>
        <div className="flex flex-col justify-center">
          <Link
            to={`/products/${category.slug}`}
            className="mb-7 flex items-center gap-2 text-xs font-bold text-[#a81117]"
          >
            <ChevronLeft size={15} /> Back to {category.name}
          </Link>
          <p className="eyebrow">{category.name}</p>
          <h1 className="mt-4 text-[clamp(2.6rem,5vw,4.6rem)] leading-[1.04] font-bold tracking-[-.045em] text-[#751015]">
            {product.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#6d635d]">{product.summary}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              [Box, 'Pack formats', product.packFormats],
              [Globe2, 'Supply', product.supplyRegion],
              [Layers3, 'Applications', product.applications],
              [CheckCircle2, 'Availability', 'Subject to enquiry'],
            ].map(([Icon, label, value]) => {
              const DetailIcon = Icon as typeof Box
              return (
                <div key={label as string} className="border border-[#eadfd8] p-4">
                  <DetailIcon size={19} className="text-[#b31319]" />
                  <p className="mt-3 text-[10px] font-bold tracking-[.12em] text-[#9a9089] uppercase">
                    {label as string}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#4f4843]">{value as string}</p>
                </div>
              )
            })}
          </div>
          <a
            href={`mailto:dolmarkexporters@gmail.com?subject=${encodeURIComponent(`Product enquiry: ${product.name}`)}`}
            className="mt-8 inline-flex w-fit items-center gap-2 rounded bg-[#b31319] px-7 py-4 text-xs font-bold tracking-[.06em] text-white uppercase transition-colors hover:bg-[#861015]"
          >
            Enquire about this product <ArrowRight size={15} />
          </a>
        </div>
      </section>

      <section className="bg-[#fffaf4] py-14 lg:py-20">
        <div className="mx-auto max-w-[1160px] px-6">
          <p className="eyebrow">You may also need</p>
          <h2 className="mt-3 text-3xl font-bold text-[#751015]">Related products</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
