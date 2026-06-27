export function Marquee() {
  const items = [
    'Faith Over Fear',
    'Walk in Grace',
    'Saved & Secure',
    'Bold in Belief',
    'Redeemed by Love',
    'Wear the Word',
    'Faith Over Fear',
    'Walk in Grace',
    'Saved & Secure',
    'Bold in Belief',
    'Redeemed by Love',
    'Wear the Word',
  ]

  return (
    <div className="overflow-hidden border-y border-border py-5">
      <div className="animate-marquee flex gap-12 whitespace-nowrap">
        {items.map((item, i) => (
          <span
            key={i}
            className="font-heading text-3xl tracking-widest text-foreground/60"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
