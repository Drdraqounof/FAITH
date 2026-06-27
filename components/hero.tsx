export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/hero.png)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/30 to-background" />
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <h1 className="font-heading text-6xl leading-none tracking-wide text-foreground sm:text-8xl md:text-9xl">
          Wear the Word
        </h1>
        <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
          Faith-driven streetwear for the bold believer. Every piece carries a message.
        </p>
        <a
          href="#shop"
          className="mt-8 inline-block border border-primary bg-primary px-10 py-4 font-display text-sm tracking-widest text-primary-foreground transition-all hover:bg-primary/90"
        >
          Shop Collection
        </a>
      </div>
    </section>
  )
}
