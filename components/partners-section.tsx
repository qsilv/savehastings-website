import { partners } from "@/lib/site-data"
import { PartnerLogo } from "@/components/partner-logo"
import { SectionHeading } from "@/components/section-heading"

const tileClass =
  "flex h-24 w-40 items-center justify-center rounded-2xl bg-white p-5 md:h-32 md:w-60 md:p-6"

export default function PartnersSection() {
  return (
    <section id="partners" className="scroll-mt-16 py-20 md:py-28">
      <div className="container">
        <SectionHeading title="Our partners">
          These businesses and organizations support our work with supplies, food and funding.
        </SectionHeading>
      </div>

      {/* Logos scroll on their own and pause on mouse hover or keyboard focus. With
          reduced motion the row stops and can be scrolled by hand. */}
      <div className="logo-scroller mt-12 py-1" tabIndex={0} role="group" aria-label="Partner logos">
        <div className="logo-track">
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} className="flex shrink-0" aria-hidden={duplicate || undefined}>
              {partners.map((partner) => (
                <li key={partner.name} className="mx-1.5 shrink-0 md:mx-3">
                  {partner.website ? (
                    <a
                      href={partner.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={duplicate ? -1 : undefined}
                      className={tileClass}
                    >
                      <PartnerLogo partner={partner} decorative={duplicate} />
                    </a>
                  ) : (
                    <div className={tileClass}>
                      <PartnerLogo partner={partner} decorative={duplicate} />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
