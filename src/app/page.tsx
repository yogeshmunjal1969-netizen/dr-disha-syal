import { getSession } from '@/lib/session'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/home/HeroSection'
import ServicesSection from '@/components/home/ServicesSection'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import HealthTipsSection from '@/components/home/HealthTipsSection'
import VideosSection from '@/components/home/VideosSection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import CTASection from '@/components/home/CTASection'
export default async function HomePage() {
  const session = await getSession()

  return (
    <>
      <Navbar session={session ? { name: session.name, role: session.role } : null} />
      <main className="pt-16">
        <HeroSection />
        <ServicesSection />
        <WhyChooseUs />
        <HealthTipsSection />
        <VideosSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
