import Image from 'next/image'
import { Clock, Phone, ShieldCheck, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/plumber-hero.png"
          alt="Professional plumber servicing a residential water heater"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            24/7 Emergency Service
          </span>

          <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Hot water back.
            <br />
            <span className="text-primary">Drains flowing.</span> Fast.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Licensed water heater repair, installation, and professional drain cleaning.
            Same-day service, upfront pricing, and workmanship you can count on.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="h-12 px-6 text-base"
              nativeButton={false}
              render={<a href="tel:18005550199" />}
            >
              <Phone className="size-5" />
              {'Call (800) 555-0199'}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-6 text-base"
              nativeButton={false}
              render={<a href="#contact" />}
            >
              Schedule Online
            </Button>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6">
            {[
              { icon: Clock, label: 'Response', value: '60 min' },
              { icon: ShieldCheck, label: 'Licensed', value: 'Insured' },
              { icon: Star, label: 'Rated', value: '4.9/5' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <stat.icon className="size-5 text-primary" />
                <dt className="text-xs uppercase tracking-wide text-muted-foreground">{stat.label}</dt>
                <dd className="text-lg font-bold">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
