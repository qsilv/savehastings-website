import Image from "next/image"

import type { Partner } from "@/lib/site-data"

/** A partner's logo, or its name when we don't have a logo file. Sits on a white tile. */
export function PartnerLogo({ partner, decorative = false }: { partner: Partner; decorative?: boolean }) {
  if (!partner.logo) {
    return (
      <span className="text-center font-display text-xl font-extrabold leading-tight text-neutral-900 md:text-2xl">
        {partner.name}
      </span>
    )
  }
  return (
    <Image
      src={partner.logo}
      alt={decorative ? "" : `${partner.name} logo`}
      width={200}
      height={100}
      unoptimized={partner.logo.endsWith(".svg")}
      className="h-full w-full object-contain"
    />
  )
}
