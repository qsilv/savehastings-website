import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import ImpactSection from "@/components/impact-section"
import PartnersSection from "@/components/partners-section"
import BecomePartnerSection from "@/components/become-partner-section"
import FinalCTASection from "@/components/final-cta-section"
import { createMetadata } from '@/lib/metadata'

export const metadata = createMetadata({
  title: '#SAVEHASTINGS - Supporting Vancouver\'s Downtown Eastside',
  description: 'A youth-led volunteer group bringing meals and supplies to people experiencing homelessness in Vancouver\'s Downtown Eastside. Volunteer, donate or become a partner.',
  keywords: ['east hastings', 'volunteer east hastings','Vancouver homelessness', 'Downtown Eastside', 'volunteer', 'community support', 'DTES', 'homeless support'],
  useDefaultImage: true,
})

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ImpactSection />
      <PartnersSection />
      <BecomePartnerSection />
      <FinalCTASection />
    </>
  )
}
