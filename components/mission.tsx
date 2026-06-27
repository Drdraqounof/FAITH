export function Mission() {
  return (
    <section
      id="mission"
      className="border-t border-border px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-4xl tracking-wide text-foreground sm:text-5xl">
          Our Mission
        </h2>
        <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
          Every piece we make is designed to spark conversation. We believe faith
          isnt meant to be hidden — its meant to be worn with pride. REDEEMED is
          more than clothing. Its a movement of bold belief in a world that needs
          the Word.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <h3 className="font-display text-sm tracking-widest text-primary">
              Premium Quality
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Heavyweight fabrics built to last.
            </p>
          </div>
          <div>
            <h3 className="font-display text-sm tracking-widest text-primary">
              Faith-Driven
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Every design rooted in Scripture.
            </p>
          </div>
          <div>
            <h3 className="font-display text-sm tracking-widest text-primary">
              Purpose-Built
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              A portion of every sale supports ministry.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
