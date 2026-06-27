export function SiteFooter() {
  return (
    <footer className="border-t border-border px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 sm:flex-row">
        <p className="font-heading text-lg tracking-widest text-foreground">
          REDEEMED<span className="text-primary">&reg;</span>
        </p>
        <nav className="flex gap-8 text-sm text-muted-foreground">
          <a href="/" className="transition-colors hover:text-foreground">
            Home
          </a>
          <a href="/tees-hoodies" className="transition-colors hover:text-foreground">
            Tees & Hoodies
          </a>
          <a href="/custom" className="transition-colors hover:text-foreground">
            Custom
          </a>
          <a href="/#mission" className="transition-colors hover:text-foreground">
            Mission
          </a>
        </nav>
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} REDEEMED. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
