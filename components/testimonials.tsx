import { Star } from 'lucide-react'

const REVIEWS = [
  {
    quote:
      'Woke up to no hot water before work. Called Bolingbrook Plumbing and a tech was at my door within the hour. Fixed and gone by breakfast. Incredible.',
    name: 'Sarah M.',
    role: 'Homeowner, Riverside',
  },
  {
    quote:
      'Our kitchen drain was completely backed up. They hydro-jetted the line and explained exactly what caused it. Fair price, no upsell.',
    name: 'David K.',
    role: 'Homeowner, Oakwood',
  },
  {
    quote:
      'Replaced our old tank with a tankless unit. Clean install, hauled away the old one, and walked us through the warranty. Highly recommend.',
    name: 'Priya R.',
    role: 'Homeowner, Lakeshore',
  },
]

export function Testimonials() {
  return (
    <section id="reviews" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">
          Reviews
        </span>
        <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          Rated 4.9 by 2,000+ neighbors
        </h2>
      </div>

      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        {REVIEWS.map((review) => (
          <figure
            key={review.name}
            className="flex flex-col rounded-xl border border-border bg-card p-6"
          >
            <div className="flex gap-0.5 text-primary">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </div>
            <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-foreground/90">
              {`"${review.quote}"`}
            </blockquote>
            <figcaption className="mt-6">
              <div className="font-semibold">{review.name}</div>
              <div className="text-sm text-muted-foreground">{review.role}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
