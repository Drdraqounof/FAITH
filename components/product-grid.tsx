'use client'

import { useState } from 'react'
import { products } from '@/lib/products'
import { useCart } from '@/components/cart-provider'

export function ProductGrid() {
  const { addItem, openCart } = useCart()
  const [selectedSizes, setSelectedSizes] = useState<
    Record<string, string>
  >({})

  function handleAdd(productId: string) {
    const product = products.find((p) => p.id === productId)
    if (!product) return
    const size = selectedSizes[productId] || product.sizes[0]
    addItem(product, size)
    openCart()
  }

  return (
    <section id="shop" className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-heading text-4xl tracking-wide text-foreground sm:text-5xl">
          Collection
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Premium faith-driven streetwear.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div key={product.id} className="group">
              <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-4 space-y-2">
                <h3 className="font-heading text-xl tracking-wide text-foreground">
                  {product.name}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {product.description}
                </p>
                <p className="font-display text-sm tracking-wider text-primary">
                  ${product.price.toFixed(2)}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() =>
                        setSelectedSizes((prev) => ({
                          ...prev,
                          [product.id]: size,
                        }))
                      }
                      className={`px-3 py-1 text-xs transition-colors ${
                        (selectedSizes[product.id] || product.sizes[0]) === size
                          ? 'bg-primary text-primary-foreground'
                          : 'border border-border text-muted-foreground hover:border-foreground hover:text-foreground'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => handleAdd(product.id)}
                  className="mt-2 w-full border border-primary bg-primary px-6 py-3 font-display text-xs tracking-widest text-primary-foreground transition-all hover:bg-primary/90"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
