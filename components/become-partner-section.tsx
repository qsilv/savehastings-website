import Image from "next/image"
import { Mail } from "lucide-react"

import { socials } from "@/lib/site-data"
import { Button } from "@/components/ui/button"

export default function BecomePartnerSection() {
  return (
    <section id="become-partner" className="scroll-mt-24 px-3 pb-6 md:px-6">
      <div className="paper grid items-stretch overflow-hidden rounded-3xl lg:grid-cols-2">
        <div className="self-center p-8 md:p-14">
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Become a partner</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Partners give the supplies we hand out, such as clothing and food, or help fund our events. Email us to
            support a future event.
          </p>
          <Button asChild size="lg" className="mt-8">
            <a href={`mailto:${socials.email}`}>
              Contact Us <Mail />
            </a>
          </Button>
        </div>
        <div className="relative min-h-[20rem] lg:min-h-[26rem]">
          <Image
            src="/sponsor1.jpeg"
            alt="A volunteer in an IDRF vest at a night event on East Hastings Street"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
