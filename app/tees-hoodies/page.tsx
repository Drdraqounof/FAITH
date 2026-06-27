'use client'

import { useState } from 'react'
import { products } from '@/lib/products'
import { useCart } from '@/components/cart-provider'
import { CartProvider } from '@/components/cart-provider'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { CartDrawer } from '@/components/cart-drawer'

function TeesHoodiesContent() {
  const { addItem, openCart } = useCart()
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({})
  const [activeCategory, setActiveCategory] = useState<'All' | 'Tees' | 'Hoodies'>('All')

  const filtered = activeCategory === 'All'
    ? products
    : products.filter((p) => p.category === activeCategory)

  const tees = products.filter((p) => p.category === 'Tees')
  const hoodies = products.filter((p) => p.category === 'Hoodies')

  function handleAdd(productId: string) {
    const product = products.find((p) => p.id === productId)
    if (!product) return
    const size = selectedSizes[productId] || product.sizes[0]
    addItem(product, size)
    openCart()
  }

  return (
    <>
      <SiteHeader />
      <main>
        <section className="px-6 pt-32 pb-16">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-xl">
              <h1 className="font-heading text-5xl tracking-wide text-foreground sm:text-7xl">
                Tees & Hoodies
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Premium faith-driven apparel. Every piece carries a message.
              </p>
            </div>
          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex gap-2 border-b border-border pb-4">
              {(['All', 'Tees', 'Hoodies'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 font-display text-xs tracking-widest transition-colors ${
                    activeCategory === cat
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {activeCategory === 'All' ? (
              <div className="space-y-16">
                <div>
                  <h2 className="font-heading text-3xl tracking-wide text-foreground">
                    Tees
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {tees.length} styles
                  </p>
                  <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {tees.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        selectedSize={selectedSizes[product.id] || product.sizes[0]}
                        onSelectSize={(size) =>
                          setSelectedSizes((prev) => ({ ...prev, [product.id]: size }))
                        }
                        onAdd={() => handleAdd(product.id)}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <h2 className="font-heading text-3xl tracking-wide text-foreground">
                    Hoodies
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {hoodies.length} styles
                  </p>
                  <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {hoodies.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        selectedSize={selectedSizes[product.id] || product.sizes[0]}
                        onSelectSize={(size) =>
                          setSelectedSizes((prev) => ({ ...prev, [product.id]: size }))
                        }
                        onAdd={() => handleAdd(product.id)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    selectedSize={selectedSizes[product.id] || product.sizes[0]}
                    onSelectSize={(size) =>
                      setSelectedSizes((prev) => ({ ...prev, [product.id]: size }))
                    }
                    onAdd={() => handleAdd(product.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
      <CartDrawer />
    </>
  )
}

function ProductCard({
  product,
  selectedSize,
  onSelectSize,
  onAdd,
}: {
  product: (typeof products)[0]
  selectedSize: string
  onSelectSize: (size: string) => void
  onAdd: () => void
}) {
  return (
    <div className="group">
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="mt-4 space-y-2">
        <h3 className="font-heading text-lg tracking-wide text-foreground">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground">{product.description}</p>
        <p className="font-display text-sm tracking-wider text-primary">
          ${product.price.toFixed(2)}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => onSelectSize(size)}
              className={`px-3 py-1 text-xs transition-colors ${
                selectedSize === size
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border text-muted-foreground hover:border-foreground hover:text-foreground'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
        <button
          onClick={onAdd}
          className="mt-2 w-full border border-primary bg-primary px-6 py-3 font-display text-xs tracking-widest text-primary-foreground transition-all hover:bg-primary/90"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default function TeesHoodiesPage() {
  return (
    <CartProvider>
      <TeesHoodiesContent />
    </CartProvider>
  )
}
