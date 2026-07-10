import { PhoneCall, CalendarCheck, Wrench, ShieldCheck } from 'lucide-react'

const STEPS = [
  {
    icon: PhoneCall,
    step: '01',
    title: 'Call or Book',
    desc: 'Reach us 24/7 by phone or schedule online in under a minute.',
  },
  {
    icon: CalendarCheck,
    step: '02',
    title: 'Fast Dispatch',
    desc: 'A licensed technician arrives on time with a fully stocked truck.',
  },
  {
    icon: Wrench,
    step: '03',
    title: 'Upfront Fix',
    desc: 'We diagnose, quote a flat rate, and repair once you approve.',
  },
  {
    icon: ShieldCheck,
    step: '04',
    title: 'Guaranteed',
    desc: 'We test everything and back the work with our warranty.',
  },
]

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">
          How It Works
        </span>
        <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          Simple, transparent, and fast
        </h2>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((item) => (
          <div key={item.step} className="relative rounded-xl border border-border bg-card p-6">
            <span className="text-4xl font-bold text-primary/25">{item.step}</span>
            <span className="mt-4 flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <item.icon className="size-5" />
            </span>
            <h3 className="mt-4 font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
