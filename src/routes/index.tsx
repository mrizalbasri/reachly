import { createFileRoute } from '@tanstack/react-router'
import { LandingNavbar } from '../components/landing/landing-navbar'
import { HeroSection } from '../components/landing/hero-section'
import { DashboardShowcase } from '../components/landing/dashboard-showcase'
import { FeaturesSection } from '../components/landing/features-section'
import { WhyChooseSection } from '../components/landing/why-choose-section'
import { CalculatorSection } from '../components/landing/calculator-section'
import { TestimonialsSection } from '../components/landing/testimonials-section'
import { CtaBannerSection } from '../components/landing/cta-banner-section'
import { LandingFooter } from '../components/landing/landing-footer'

const SITE_URL = 'https://reachly-mocha-ten.vercel.app/'
const TITLE = 'Reachly — Platform Manajemen Kerja Sama Influencer/KOL'
const DESCRIPTION =
  'Kelola kerja sama influencer (KOL) dari pencarian, negosiasi, dan budget sampai ROI dalam satu tempat. Coba demo Reachly tanpa login.'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: 'description', content: DESCRIPTION },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Reachly' },
      { property: 'og:locale', content: 'id_ID' },
      { property: 'og:url', content: SITE_URL },
      { property: 'og:title', content: TITLE },
      { property: 'og:description', content: DESCRIPTION },
      { property: 'og:image', content: `${SITE_URL}og-image.jpg` },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: 'Tampilan dasbor Reachly' },
      { name: 'twitter:card', content: 'summary_large_image' },
      {
        'script:ld+json': {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'Reachly',
          url: SITE_URL,
          image: `${SITE_URL}og-image.jpg`,
          description: DESCRIPTION,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: 'id',
        },
      },
    ],
    links: [{ rel: 'canonical', href: SITE_URL }],
  }),
  component: LandingPage,
})

function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-[#1C1C1E] selection:bg-purple-100 selection:text-purple-900 font-sans">
      <LandingNavbar />
      <main>
        <HeroSection />
        <DashboardShowcase />
        <FeaturesSection />
        <WhyChooseSection />
        <CalculatorSection />
        <TestimonialsSection />
        <CtaBannerSection />
      </main>
      <LandingFooter />
    </div>
  )
}
