import Image from 'next/image'
import { MapPin } from 'lucide-react'

const AREAS = [
  'Downtown',
  'Riverside',
  'Oakwood',
  'Maple Heights',
  'Lakeshore',
  'Fairview',
  'Westgate',
  'Brookhaven',
  'Sunnyvale',
  'Hillcrest',
  'Cedar Park',
  'Northfield',
]

export function ServiceAreas() {
  return (
    <section id="areas" className="border-y border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Service Areas
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Proudly serving your neighborhood
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Local crews stationed across the metro mean shorter wait times and faster fixes.
            Not sure if you are in range? Give us a call.
          </p>

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {AREAS.map((area) => (
              <li key={area} className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="size-4 shrink-0 text-primary" />
                {area}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
          <Image
            src="/service-van.png"
            alt="RapidFlow service van ready for a call"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
