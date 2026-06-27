'use client'

import { useState, useMemo } from 'react'
import { CartProvider } from '@/components/cart-provider'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { CartDrawer } from '@/components/cart-drawer'

const COLORS = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#ffffff' },
  { name: 'Cream', hex: '#f5f0e8' },
  { name: 'Navy', hex: '#1b2838' },
  { name: 'Olive', hex: '#556b3b' },
  { name: 'Charcoal', hex: '#36454f' },
  { name: 'Burgundy', hex: '#800020' },
  { name: 'Forest', hex: '#228b22' },
]

const BASE_PRICES = { Tee: 44.99, Hoodie: 79.99, Both: 124.98 }
const DESIGN_FEE = 15

function QuoteIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  )
}

function PenIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  )
}

function TruckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1" /><path d="M14 17h2" /><path d="M16 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /><path d="M20 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /><path d="M18 4h3l3 6v4h-2" /><path d="M8 17h4" /><circle cx="9" cy="19" r="2" />
    </svg>
  )
}

function SparkleIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a6 6 0 0 0 9 9 6 6 0 0 0-9-9" /><path d="M20 7a6 6 0 0 0-9 9 6 6 0 0 0 9-9" /><path d="M8 4a4 4 0 0 0-6 6 4 4 0 0 0 6-6" /><circle cx="4" cy="20" r="1" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

const STEPS = [
  { icon: PenIcon, title: 'Share Your Idea', desc: 'Tell us your design concept, preferred colors, and any reference details that inspire you.' },
  { icon: HeartIcon, title: 'We Design It', desc: 'Our creative team crafts a mockup and sends it to you for review within 3–5 business days.' },
  { icon: QuoteIcon, title: 'Approve & Order', desc: 'Love the design? Confirm your order and we\'ll produce it at our premium quality standard.' },
  { icon: TruckIcon, title: 'Delivered to You', desc: 'Handcrafted with care and shipped within 10–14 business days anywhere in the world.' },
]

function processStepsSection() {
  return (
    <section className="border-b border-border px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-display text-xs tracking-[0.3em] text-primary">How It Works</span>
          <h2 className="mt-3 font-heading text-4xl tracking-wide text-foreground sm:text-5xl">
            From Your Vision to Reality
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Four simple steps to get a custom piece that&apos;s uniquely yours.
          </p>
        </div>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => {
            const Icon = step.icon
            return (
              <div key={step.title} className="group relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-border bg-background transition-colors group-hover:border-primary">
                  <span className="text-primary"><Icon /></span>
                </div>
                <span className="mt-4 mb-2 block font-display text-xs tracking-widest text-primary/60">
                  Step {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-heading text-lg text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function quoteCalculatorSection(
  garment: string,
  quantity: number,
  setForm: React.Dispatch<React.SetStateAction<{
    name: string; email: string; garment: string; design: string; size: string; quantity: string; notes: string; color: string
  }>>
) {
  const basePrice = BASE_PRICES[garment as keyof typeof BASE_PRICES] || BASE_PRICES.Tee
  const subtotal = basePrice * quantity
  const discount = quantity >= 10 ? subtotal * 0.1 : 0
  const total = subtotal + DESIGN_FEE - discount

  return (
    <section className="border-b border-border px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-display text-xs tracking-[0.3em] text-primary">Quote Calculator</span>
          <h2 className="mt-3 font-heading text-4xl tracking-wide text-foreground sm:text-5xl">
            Estimate Your Investment
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Adjust garment type and quantity to see your estimated price.
          </p>
        </div>
        <div className="mt-12 mx-auto max-w-lg">
          <div className="rounded border border-border bg-card p-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-sm text-muted-foreground">Garment</span>
                <select
                  value={garment}
                  onChange={(e) => setForm((prev) => ({ ...prev, garment: e.target.value }))}
                  className="border border-border bg-background px-3 py-1.5 text-sm text-foreground outline-none focus:border-primary"
                >
                  <option value="Tee">Tee</option>
                  <option value="Hoodie">Hoodie</option>
                  <option value="Both">Tee + Hoodie</option>
                </select>
              </div>
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-sm text-muted-foreground">Quantity</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, quantity: String(Math.max(1, parseInt(prev.quantity || '1') - 1)) }))}
                    className="flex h-7 w-7 items-center justify-center border border-border text-xs text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                  >
                    –
                  </button>
                  <span className="w-8 text-center font-display text-sm text-foreground">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, quantity: String(Math.min(100, parseInt(prev.quantity || '1') + 1)) }))}
                    className="flex h-7 w-7 items-center justify-center border border-border text-xs text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Base Price</span>
                <span className="font-display text-foreground">${basePrice.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-display text-foreground">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Design Fee</span>
                <span className="font-display text-foreground">${DESIGN_FEE.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-primary">
                    <SparkleIcon /> Bulk Discount (10%)
                  </span>
                  <span className="font-display text-primary">-${discount.toFixed(2)}</span>
                </div>
              )}
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
              <span className="font-heading text-lg text-foreground">Estimated Total</span>
              <span className="font-display text-2xl tracking-wide text-primary">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function formSection(
  form: {
    name: string; email: string; garment: string; design: string; size: string; quantity: string; notes: string; color: string
  },
  setForm: React.Dispatch<React.SetStateAction<{
    name: string; email: string; garment: string; design: string; size: string; quantity: string; notes: string; color: string
  }>>,
  handleSubmit: (e: React.FormEvent) => void
) {
  const qty = parseInt(form.quantity) || 1
  const basePrice = BASE_PRICES[form.garment as keyof typeof BASE_PRICES] || BASE_PRICES.Tee
  const subtotal = basePrice * qty
  const discount = qty >= 10 ? subtotal * 0.1 : 0
  const estimatedTotal = subtotal + DESIGN_FEE - discount

  return (
    <section className="border-b border-border px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-display text-xs tracking-[0.3em] text-primary">Get Started</span>
          <h2 className="mt-3 font-heading text-4xl tracking-wide text-foreground sm:text-5xl">
            Submit Your Custom Request
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Fill out the details below and we&apos;ll bring your design to life.
          </p>
        </div>

        <div className="mt-12 mx-auto max-w-3xl">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="rounded border border-border bg-card p-8">
              <h3 className="font-heading text-lg text-foreground">Your Information</h3>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <InputField label="Full Name" name="name" type="text" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} placeholder="John Doe" required />
                <InputField label="Email Address" name="email" type="email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} placeholder="john@example.com" required />
              </div>
            </div>

            <div className="rounded border border-border bg-card p-8">
              <h3 className="font-heading text-lg text-foreground">Garment Details</h3>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                <div>
                  <label className="mb-2 block font-display text-[10px] tracking-[0.2em] text-muted-foreground">Garment Type</label>
                  <div className="flex gap-2">
                    {(['Tee', 'Hoodie', 'Both'] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, garment: g }))}
                        className={`flex-1 border px-3 py-3 text-center font-display text-[10px] tracking-widest transition-all ${
                          form.garment === g
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border text-muted-foreground hover:border-foreground hover:text-foreground'
                        }`}
                      >
                        {g === 'Both' ? 'Tee + Hoodie' : g}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="mb-2 block font-display text-[10px] tracking-[0.2em] text-muted-foreground">Size</label>
                  <select
                    value={form.size}
                    onChange={(e) => setForm((prev) => ({ ...prev, size: e.target.value }))}
                    className="w-full border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
                  >
                    {['S', 'M', 'L', 'XL', '2XL'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block font-display text-[10px] tracking-[0.2em] text-muted-foreground">Quantity</label>
                  <input
                    name="quantity"
                    type="number" min="1" max="100" required
                    value={form.quantity}
                    onChange={(e) => setForm((prev) => ({ ...prev, quantity: e.target.value }))}
                    className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="mb-3 block font-display text-[10px] tracking-[0.2em] text-muted-foreground">Garment Color</label>
                <div className="flex flex-wrap gap-3">
                  {COLORS.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, color: c.name }))}
                      className={`group relative flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                        form.color === c.name ? 'ring-2 ring-primary ring-offset-2 ring-offset-card' : ''
                      }`}
                      title={c.name}
                    >
                      <span
                        className="h-10 w-10 rounded-full border border-border"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap font-display text-[8px] tracking-widest text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
                        {c.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded border border-border bg-card p-8">
              <h3 className="font-heading text-lg text-foreground">Design Details</h3>
              <div className="mt-6 space-y-6">
                <TextareaField
                  label="Design Description"
                  name="design"
                  value={form.design}
                  onChange={(e) => setForm((prev) => ({ ...prev, design: e.target.value }))}
                  placeholder="Describe your vision — text, graphics, colors, placement, reference styles, or any scripture you'd like featured..."
                  required
                  maxLength={1000}
                />
                <TextareaField
                  label="Additional Notes"
                  name="notes"
                  value={form.notes}
                  onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                  placeholder="Deadlines, color preferences, reference links, or anything else we should know..."
                  maxLength={500}
                />
              </div>
            </div>

            <div className="rounded border border-border bg-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-heading text-base text-foreground">Estimated Total</span>
                  <p className="mt-0.5 text-xs text-muted-foreground">Includes design fee{qty >= 10 ? ' and 10% bulk discount' : ''}</p>
                </div>
                <span className="font-display text-2xl tracking-wide text-primary">${estimatedTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="group relative w-full overflow-hidden border border-primary bg-primary px-8 py-4 font-display text-sm tracking-widest text-primary-foreground transition-all hover:bg-primary/90"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                Submit Custom Request
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function faqSection() {
  const [open, setOpen] = useState<number | null>(null)
  const faqs = [
    { q: 'How long does the design process take?', a: 'Our design team creates a custom mockup within 3–5 business days. You can request revisions until you\'re completely satisfied.' },
    { q: 'Can I order custom designs in bulk for my group?', a: 'Absolutely! We offer a 10% discount on orders of 10 or more pieces. Group orders for churches, ministries, and events are welcome.' },
    { q: 'What if I don\'t like the mockup?', a: 'We offer up to two rounds of revisions at no extra cost. Our goal is to make sure you love the final design before production.' },
    { q: 'What materials do you use?', a: 'We use premium heavyweight cotton (280–320 GSM for tees, 350–400 GSM for hoodies). All garments are 100% ring-spun cotton or cotton-polyester blends.' },
    { q: 'Do you ship internationally?', a: 'Yes, we ship worldwide. Standard shipping takes 10–14 business days. Express shipping is available at checkout.' },
  ]

  return (
    <section className="border-b border-border px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-display text-xs tracking-[0.3em] text-primary">FAQ</span>
          <h2 className="mt-3 font-heading text-4xl tracking-wide text-foreground sm:text-5xl">
            Common Questions
          </h2>
        </div>
        <div className="mt-12 mx-auto max-w-2xl space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded border border-border">
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-5 text-left transition-colors hover:bg-card"
              >
                <span className="font-heading text-sm tracking-wide text-foreground">{faq.q}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`shrink-0 text-muted-foreground transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-200 ${
                  open === i ? 'max-h-48 border-t border-border' : 'max-h-0'
                }`}
              >
                <p className="px-6 py-4 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function InputField({
  label, name, type, value, onChange, placeholder, required
}: {
  label: string; name: string; type: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder: string; required?: boolean
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block font-display text-[10px] tracking-[0.2em] text-muted-foreground">
        {label}{required && <span className="text-primary ml-1">*</span>}
      </label>
      <input
        id={name} name={name} type={type} required={required}
        value={value} onChange={onChange} placeholder={placeholder}
        className="w-full border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary/30"
      />
    </div>
  )
}

function TextareaField({
  label, name, value, onChange, placeholder, required, maxLength
}: {
  label: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; placeholder: string; required?: boolean; maxLength: number
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label htmlFor={name} className="font-display text-[10px] tracking-[0.2em] text-muted-foreground">
          {label}{required && <span className="text-primary ml-1">*</span>}
        </label>
        <span className={`font-display text-[9px] tracking-widest ${value.length >= maxLength ? 'text-primary' : 'text-muted-foreground'}`}>
          {value.length}/{maxLength}
        </span>
      </div>
      <textarea
        id={name} name={name} required={required}
        rows={name === 'design' ? 6 : 3}
        value={value} onChange={onChange} placeholder={placeholder}
        maxLength={maxLength}
        className="w-full resize-y border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary/30"
      />
    </div>
  )
}

function SuccessState({ form, onReset }: {
  form: { name: string; email: string; garment: string; color: string; size: string; quantity: string }
  onReset: () => void
}) {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-lg">
        <div className="rounded border border-border bg-card p-12 text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary">
            <CheckIcon />
          </div>
          <span className="font-display text-xs tracking-[0.3em] text-primary">Request Submitted</span>
          <h2 className="mt-3 font-heading text-3xl tracking-wide text-foreground">
            You&apos;re All Set, {form.name.split(' ')[0]}!
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            We&apos;ve received your custom order request for a{' '}
            <span className="text-foreground">{form.garment.toLowerCase()}</span> in{' '}
            <span className="text-foreground">{form.color || 'your chosen color'}</span>,
            size <span className="text-foreground">{form.size}</span>, qty{' '}
            <span className="text-foreground">{form.quantity}</span>.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            We&apos;ll review everything and reach out at{' '}
            <span className="font-medium text-foreground">{form.email}</span>{' '}
            within 2–3 business days with your custom mockup and final quote.
          </p>

          <div className="mt-8 border-t border-border pt-8">
            <h4 className="font-display text-[10px] tracking-[0.2em] text-muted-foreground">What happens next?</h4>
            <ol className="mt-4 space-y-3 text-left">
              {[
                'We review your request within 24 hours',
                'Custom mockup created in 3–5 business days',
                'You approve or request revisions',
                'Production begins — delivered in 10–14 days',
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <span className="font-display text-[9px] text-primary">{i + 1}</span>
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <button
            onClick={onReset}
            className="mt-8 border border-primary bg-primary px-8 py-3 font-display text-xs tracking-widest text-primary-foreground transition-all hover:bg-primary/90"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    </section>
  )
}

function CustomContent() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    garment: 'Tee',
    design: '',
    size: 'M',
    quantity: '1',
    notes: '',
    color: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const quantity = parseInt(form.quantity) || 1

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (submitted) {
    return (
      <>
        <SiteHeader />
        <main className="pt-24">
          <SuccessState form={form} onReset={() => {
            setSubmitted(false)
            setForm({ name: '', email: '', garment: 'Tee', design: '', size: 'M', quantity: '1', notes: '', color: '' })
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }} />
        </main>
        <SiteFooter />
      </>
    )
  }

  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden px-6 pt-32 pb-24">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
          <div className="relative mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="font-display text-xs tracking-[0.3em] text-primary">Custom Orders</span>
              <h1 className="mt-4 font-heading text-5xl leading-tight tracking-wide text-foreground sm:text-7xl sm:leading-tight">
                Your Design.
                <br />
                <span className="text-primary">Our Craft.</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Got a vision that&apos;s not on the rack? Tell us what you&apos;re thinking and we&apos;ll
                create a one-of-a-kind piece — from scripture graphics to custom logos,
                we&apos;ll make it real.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {['Scripture Tees', 'Custom Logos', 'Group Orders', 'Ministry Gear'].map((tag) => (
                  <span key={tag} className="border border-border px-4 py-2 font-display text-[9px] tracking-[0.2em] text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {processStepsSection()}
        {quoteCalculatorSection(form.garment, quantity, setForm)}
        {formSection(form, setForm, handleSubmit)}
        {faqSection()}
      </main>
      <SiteFooter />
      <CartDrawer />
    </>
  )
}

export default function CustomPage() {
  return (
    <CartProvider>
      <CustomContent />
    </CartProvider>
  )
}
