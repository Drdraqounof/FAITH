'use client'

import { useCart } from '@/components/cart-provider'

export function SiteHeader() {
  const { itemCount, openCart } = useCart()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between border-b border-border bg-background/80 px-6 py-4 backdrop-blur-md">
      <a href="/" className="font-heading text-xl tracking-widest text-foreground">
        REDEEMED<span className="text-primary">&reg;</span>
      </a>
      <nav className="hidden items-center gap-8 md:flex">
        <a href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          Home
        </a>
        <a href="/tees-hoodies" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          Tees & Hoodies
        </a>
        <a href="/custom" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          Custom
        </a>
        <a href="/#mission" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          Mission
        </a>
      </nav>
      <button
        onClick={openCart}
        className="relative flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="8" cy="21" r="1" />
          <circle cx="19" cy="21" r="1" />
          <path d="M2 2h2l1.6 8.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6L21 6H6" />
        </svg>
        <span className="hidden sm:inline">Cart</span>
        {itemCount > 0 && (
          <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
            {itemCount}
          </span>
        )}
      </button>
    </header>
  )
}
