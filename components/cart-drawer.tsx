'use client'

import { useCart } from '@/components/cart-provider'

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    total,
    clearCart,
  } = useCart()

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          onClick={closeCart}
        />
      )}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-md border-l border-border bg-background transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <h2 className="font-heading text-xl tracking-wide text-foreground">
              Cart
            </h2>
            <button
              onClick={closeCart}
              className="text-muted-foreground transition-colors hover:text-foreground"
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
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 items-center justify-center">
              <p className="text-sm text-muted-foreground">
                Your cart is empty.
              </p>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto px-6 py-4">
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={`${item.product.id}-${item.size}`}
                      className="flex gap-4 border-b border-border pb-4"
                    >
                      <div className="h-20 w-20 flex-shrink-0 overflow-hidden bg-secondary">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <h3 className="font-heading text-sm tracking-wide text-foreground">
                            {item.product.name}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            Size: {item.size}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.size,
                                  item.quantity - 1
                                )
                              }
                              className="flex h-6 w-6 items-center justify-center border border-border text-xs text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                            >
                              -
                            </button>
                            <span className="w-6 text-center text-sm text-foreground">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.size,
                                  item.quantity + 1
                                )
                              }
                              className="flex h-6 w-6 items-center justify-center border border-border text-xs text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                            >
                              +
                            </button>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-display text-sm text-foreground">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </span>
                            <button
                              onClick={() =>
                                removeItem(item.product.id, item.size)
                              }
                              className="text-xs text-muted-foreground transition-colors hover:text-destructive"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-border px-6 py-4">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-lg text-foreground">
                    Total
                  </span>
                  <span className="font-display text-lg text-foreground">
                    ${total.toFixed(2)}
                  </span>
                </div>
                <div className="mt-4 flex gap-3">
                  <button
                    onClick={clearCart}
                    className="flex-1 border border-border px-4 py-3 font-display text-xs tracking-widest text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                  >
                    Clear
                  </button>
                  <button className="flex-1 border border-primary bg-primary px-4 py-3 font-display text-xs tracking-widest text-primary-foreground transition-all hover:bg-primary/90">
                    Checkout
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}
