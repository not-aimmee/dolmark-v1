import {
  ArrowRight,
  ChevronLeft,
  Home,
  PackageCheck,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { ProductImage } from '../assets/ProductImage'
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
          <nav className="flex flex-wrap items-center gap-2 text-xl text-[#80756e]" aria-label="Breadcrumb">
            <Link to="/" aria-label="Home"><Home size={22} /></Link>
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
        <div className="aspect-[4/3] self-center overflow-hidden bg-[#fff0ce] text-[#9b5514]">
  <ProductImage
    slug={product.slug}
    name={product.name}
    fallback={<PackageCheck size={120} strokeWidth={1} />}
    className="h-full"
  />
</div>
        <div className="flex flex-col justify-center">
          <Link
            to={`/products/${category.slug}`}
            className="mb-7 flex items-center gap-2 text-xl font-bold text-[#a81117]"
          >
            <ChevronLeft size={22} /> Back to {category.name}
          </Link>
          <h1 className="mt-4 text-[clamp(2.6rem,5vw,4.6rem)] leading-[1.14] font-bold tracking-[-.025em] text-[#751015]">
            {product.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#6d635d]">{product.summary}</p>
          <dl className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
  {[
    ['Pack formats', product.packFormats.join(', ')],
    ['Supply', product.supplyRegion],
    ['Applications', product.applications],
    ['Availability', 'Subject to enquiry'],
  ].map(([label, value]) => (
    <div key={label} className="border-t border-[#eadfd8] pt-4">
      <dt className="text-xs font-bold tracking-[.12em] text-[#9a9089] uppercase">{label}</dt>
      <dd className="mt-2 text-base leading-7 font-semibold text-[#4f4843] md:text-lg">{value}</dd>
    </div>
  ))}
</dl>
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
          <p className=" text-xl font-bold text-[#751015]/75">You may also need</p>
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
