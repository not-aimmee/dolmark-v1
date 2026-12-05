import { useState, type ReactNode } from 'react'

export function ProductImage({
  slug,
  name,
  fallback,
  className = '',
}: {
  slug: string
  name: string
  fallback: ReactNode
  className?: string
}) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return <div className={`grid place-items-center ${className}`}>{fallback}</div>
  }

  return (
    <img
      src={`/images/products/${slug}.webp`}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  )
}