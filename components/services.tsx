import { Flame, Droplets, Wrench, Waves, Gauge, ThermometerSun } from 'lucide-react'

const SERVICES = [
  {
    icon: Flame,
    title: 'Water Heater Repair',
    desc: 'No hot water? We diagnose and fix gas, electric, and tankless units fast, restoring hot water the same day.',
  },
  {
    icon: ThermometerSun,
    title: 'Water Heater Installation',
    desc: 'Upgrade to an efficient tank or tankless system. Expert sizing, code-compliant install, and haul-away.',
  },
  {
    icon: Waves,
    title: 'Drain Cleaning',
    desc: 'Slow or clogged drains cleared with professional augers and hydro-jetting for kitchens, baths, and mains.',
  },
  {
    icon: Wrench,
    title: 'Sewer Line Service',
    desc: 'Camera inspections, root removal, and trenchless repair to keep your main line flowing freely.',
  },
  {
    icon: Gauge,
    title: 'Leak Detection',
    desc: 'Advanced tools locate hidden leaks before they cause damage, then we repair the source, not just the symptom.',
  },
  {
    icon: Droplets,
    title: 'Emergency Plumbing',
    desc: 'Burst pipes and floods do not wait. Our 24/7 crews arrive fast to stop the damage and make it right.',
  },
]

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="max-w-2xl">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">
          What We Do
        </span>
        <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          Complete water heater & drain solutions
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          From a cold shower emergency to a stubborn main line clog, our licensed technicians
          handle it all with the right tools and honest, upfront pricing.
        </p>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <div
            key={service.title}
            className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
          >
            <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <service.icon className="size-6" />
            </span>
            <h3 className="mt-5 text-lg font-semibold">{service.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
