import { CartProvider } from "@/components/cart-provider"
import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Marquee } from "@/components/marquee"
import { ProductGrid } from "@/components/product-grid"
import { Mission } from "@/components/mission"
import { SiteFooter } from "@/components/site-footer"
import { CartDrawer } from "@/components/cart-drawer"

export default function Page() {
  return (
    <CartProvider>
      <SiteHeader />
      <main>
        <Hero />
        <Marquee />
        <ProductGrid />
        <Mission />
      </main>
      <SiteFooter />
      <CartDrawer />
    </CartProvider>
  )
}
