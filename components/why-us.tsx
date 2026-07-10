import Image from 'next/image'
import { BadgeCheck, Clock, DollarSign, ThumbsUp } from 'lucide-react'

const REASONS = [
  {
    icon: Clock,
    title: 'Same-Day Service',
    desc: 'Fast dispatch with a 60-minute average response for emergencies.',
  },
  {
    icon: DollarSign,
    title: 'Upfront Pricing',
    desc: 'Flat-rate quotes before we start. No surprises, ever.',
  },
  {
    icon: BadgeCheck,
    title: 'Licensed & Insured',
    desc: 'Background-checked, certified technicians on every job.',
  },
  {
    icon: ThumbsUp,
    title: 'Guaranteed Work',
    desc: 'Backed by our 100% satisfaction and parts warranty.',
  },
]

export function WhyUs() {
  return (
    <section id="why-us" className="border-y border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
          <Image
            src="/drain-cleaning.png"
            alt="Technician clearing a clogged drain with a professional auger"
            fill
            className="object-cover"
          />
        </div>

        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Why RapidFlow
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            The dependable crew your home deserves
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            For over 15 years, homeowners have trusted us to solve their toughest water heater
            and drain problems, right the first time.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {REASONS.map((reason) => (
              <div key={reason.title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <reason.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-semibold">{reason.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {reason.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
