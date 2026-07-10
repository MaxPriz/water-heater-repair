'use client'

import { useState } from 'react'
import { Clock, Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

const SERVICE_OPTIONS = [
  'Water Heater Repair',
  'Water Heater Installation',
  'Drain Cleaning',
  'Sewer Line Service',
  'Leak Detection',
  'Emergency Plumbing',
]

const CONTACT_DETAILS = [
  { icon: Phone, label: 'Call 24/7', value: '+1 (331) 226-1424', href: 'tel:+13312261424' },
  { icon: Mail, label: 'Email', value: 'help@bolingbrookplumbing.com', href: 'mailto:help@bolingbrookplumbing.com' },
  { icon: MapPin, label: 'Office', value: '22444 Buli Ln, Bolingbrook, IL 60490' },
  { icon: Clock, label: 'Hours', value: 'Open 24 hours, 7 days' },
]

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section id="contact" className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Book Service
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Request your appointment
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Tell us what is going on and we will call you right back to confirm a time.
            For emergencies, call us directly for the fastest response.
          </p>

          <dl className="mt-10 space-y-5">
            {CONTACT_DETAILS.map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <item.icon className="size-5" />
                </span>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="font-semibold">
                    {item.href ? (
                      <a href={item.href} className="hover:text-primary">
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          {submitted ? (
            <div className="flex h-full min-h-72 flex-col items-center justify-center text-center">
              <CheckCircle2 className="size-14 text-primary" />
              <h3 className="mt-4 text-xl font-semibold">Request received</h3>
              <p className="mt-2 max-w-sm text-muted-foreground">
                Thanks! One of our dispatchers will call you shortly to confirm your appointment.
              </p>
            </div>
          ) : (
            <form
              className="grid gap-4"
              onSubmit={(e) => {
                e.preventDefault()
                setSubmitted(true)
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" htmlFor="name">
                  <input id="name" name="name" required placeholder="Jane Doe" className={inputCls} />
                </Field>
                <Field label="Phone" htmlFor="phone">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="(555) 000-0000"
                    className={inputCls}
                  />
                </Field>
              </div>

              <Field label="Address" htmlFor="address">
                <input
                  id="address"
                  name="address"
                  placeholder="123 Main St"
                  className={inputCls}
                />
              </Field>

              <Field label="Service needed" htmlFor="service">
                <select id="service" name="service" className={inputCls} defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Describe the issue" htmlFor="details">
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  placeholder="No hot water since this morning..."
                  className={`${inputCls} resize-none`}
                />
              </Field>

              <Button type="submit" size="lg" className="h-12 w-full text-base">
                Request Appointment
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                By submitting you agree to be contacted about your service request.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

const inputCls =
  'w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30'

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
      {children}
    </div>
  )
}
