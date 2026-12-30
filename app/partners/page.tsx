import Image from "next/image"
import { ArrowUpRight, Check, Mail } from "lucide-react"

import { createMetadata } from "@/lib/metadata"
import { partners, type Partner } from "@/lib/site-data"
import { Button } from "@/components/ui/button"
import PageHero from "@/components/page-hero"
import { PartnerLogo } from "@/components/partner-logo"

export const metadata = createMetadata({
  title: 'Our Partners | #SAVEHASTINGS',
  description: 'See the businesses and organizations supporting our work in Vancouver\'s Downtown Eastside with supplies, food and funding, and learn how to become a partner of #SAVEHASTINGS.',
  keywords: ['SAVEHASTINGS partners', 'Vancouver homelessness partnership', 'community partnerships', 'corporate social responsibility Vancouver', 'donate supplies Vancouver'],
  useDefaultImage: true, // Use the volunteer image
  pagePath: '/partners'
})

const benefits = [
  "Support services for people in need",
  "Gain visibility in the community",
  "Show your organization's commitment to social responsibility",
]

const cardClass = "group flex h-full flex-col overflow-hidden rounded-3xl border bg-card"

/** Links to the partner's site when we have one. */
function PartnerCard({ partner }: { partner: Partner }) {
  const content = (
    <>
      <div className="m-2 flex h-36 items-center justify-center rounded-2xl bg-white p-6">
        <PartnerLogo partner={partner} />
      </div>
      <div className="flex flex-1 flex-col p-6 pt-4">
        <h2 className="font-display text-xl font-bold leading-tight">{partner.name}</h2>
        {partner.description && (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{partner.description}</p>
        )}
        {partner.website && (
          <span className="mt-6 flex items-center justify-between border-t pt-4 text-sm font-semibold text-primary">
            Visit Website
            <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        )}
      </div>
    </>
  )

  if (!partner.website) return <div className={cardClass}>{content}</div>
  return (
    <a
      href={partner.website}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cardClass} transition-colors duration-300 hover:border-primary`}
    >
      {content}
    </a>
  )
}

export default function PartnersPage() {
  return (
    <>
      <PageHero
        title="Our partners"
      >
        These businesses and organizations support our work in Vancouver's Downtown Eastside. Thank you.
      </PageHero>

      <section className="pb-24 md:pb-32">
        <div className="container grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {partners.map((partner) => (
            <PartnerCard key={partner.name} partner={partner} />
          ))}
        </div>
      </section>

      <section id="become-partner" className="scroll-mt-24 px-3 pb-6 md:px-6">
        <div>
          <div className="paper overflow-hidden rounded-3xl">
            <div className="grid items-stretch lg:grid-cols-2">
              <div className="p-8 md:p-14">
                <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Become a partner</h2>
                <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                  Partners give the supplies we hand out, such as clothing and food, or help fund our events. Email us to support a future event.
                </p>
                <ul className="mt-8 space-y-4">
                  {benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-lg">
                      <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                <Button asChild size="lg" className="mt-10">
                  <a href="mailto:contact@savehastings.com">
                    Contact Us <Mail />
                  </a>
                </Button>
              </div>
              <div className="relative min-h-[20rem]">
                <Image
                  src="/sponsor1.jpeg"
                  alt="A volunteer in an IDRF vest at a night event on East Hastings Street"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
