import { Droplets, Phone } from 'lucide-react'

const FOOTER_LINKS = {
  Services: ['Water Heater Repair', 'Installation', 'Drain Cleaning', 'Sewer Line', 'Leak Detection'],
  Company: ['About Us', 'Service Areas', 'Reviews', 'Careers', 'Contact'],
  Support: ['Emergency Line', 'Financing', 'Warranty', 'FAQ', 'Book Online'],
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Droplets className="size-5" />
              </span>
              <span className="text-lg font-bold tracking-tight">
                Rapid<span className="text-primary">Flow</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Licensed water heater repair and drain cleaning, available 24/7 across the metro.
            </p>
            <a
              href="tel:+13312261424"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground"
            >
              <Phone className="size-4 text-primary" />
              {'+1 (331) 226-1424'}
            </a>
          </div>

          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-sm font-semibold">{heading}</h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            {`\u00A9 ${new Date().getFullYear()} RapidFlow Plumbing. Licensed & Insured. Lic #PL-000000.`}
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
