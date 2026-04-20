import { getSession } from '@/lib/session'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/home/HeroSection'
import ServicesSection from '@/components/home/ServicesSection'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import CTASection from '@/components/home/CTASection'
import Link from 'next/link'

export default async function HomePage() {
  const session = await getSession()

  return (
    <>
      <Navbar session={session ? { name: session.name, role: session.role } : null} />
      <main className="pt-16">
        <HeroSection />
        <ServicesSection />

        {/* Quick Actions Strip */}
        <section className="py-12 bg-sky-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { icon: '📅', title: 'Book Appointment', desc: 'Schedule your visit online', href: '/book-appointment', bg: 'bg-sky-500' },
                { icon: '🗂️', title: 'Patient Portal', desc: 'Access your health records', href: '/patient', bg: 'bg-sky-700' },
                { icon: '📋', title: 'Upload Reports', desc: 'Share your test reports', href: '/patient/reports', bg: 'bg-sky-500' },
              ].map((action) => (
                <Link key={action.title} href={action.href} className={`${action.bg} rounded-xl p-6 text-white hover:opacity-90 transition-opacity flex items-center space-x-4`}>
                  <span className="text-3xl">{action.icon}</span>
                  <div>
                    <p className="font-semibold">{action.title}</p>
                    <p className="text-white/80 text-sm">{action.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <WhyChooseUs />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
