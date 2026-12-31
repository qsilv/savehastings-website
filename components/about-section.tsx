import Image from "next/image"

import { SectionHeading } from "@/components/section-heading"

/** Who we are and what we do, beside two outreach photos. */
export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-16 py-20 md:py-28">
      <div className="container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* On phones the text comes first, so the hero photos are not followed by another photo */}
        <div className="relative order-2 mx-auto w-full max-w-xl pb-10 pr-8 sm:pr-16 lg:order-1">
          <div className="relative aspect-[4/3] -rotate-2 overflow-hidden rounded-3xl shadow-photo">
            <Image
              src="/tempabout1.jpeg"
              alt="A group of volunteers together after dark"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="tape absolute bottom-0 right-0 w-2/5 rotate-6 rounded-md bg-[#f6efe2] p-2 shadow-photo">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src="/about1.png"
                alt="Volunteers gathering before an outreach night"
                fill
                sizes="(max-width: 1024px) 40vw, 18vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeading title="Who we are" />
          <div className="mt-6 max-w-[65ch] space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              A group of students founded #SAVEHASTINGS in 2023 after watching a crisis grow in their own community.
              Today our volunteers come from many backgrounds and share one belief: everyone deserves safe housing and
              essential resources.
            </p>
            <p>
              We hold events every two weeks on East Hastings Street, where we hand out meals and supplies and spend
              time with the people we meet. We treat everyone with dignity and respect.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
