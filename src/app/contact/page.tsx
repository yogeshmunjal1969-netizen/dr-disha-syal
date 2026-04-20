import { getSession } from '@/lib/session'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ContactForm from './ContactForm'

export default async function ContactPage() {
  const session = await getSession()

  return (
    <>
      <Navbar session={session ? { name: session.name, role: session.role } : null} />
      <main className="pt-16">
        {/* Hero */}
        <section className="gradient-hero py-20 px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-white/80 text-lg">Get in touch for appointments, queries, or feedback</p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Get In Touch</h2>
                <div className="space-y-5">
                  {[
                    { icon: '📍', title: 'Clinic Address', details: ['Clinic Name, Building Number', 'Street, Area, City', 'State - PIN Code'], color: 'bg-sky-50' },
                    { icon: '📞', title: 'Phone Numbers', details: ['Clinic: +91 XXXXX XXXXX', 'Emergency: +91 XXXXX XXXXX'], color: 'bg-emerald-50' },
                    { icon: '📧', title: 'Email', details: ['info@drdishasyal.com', 'appointments@drdishasyal.com'], color: 'bg-purple-50' },
                    { icon: '🕐', title: 'OPD Timings', details: ['Monday – Saturday', 'Morning: 9:00 AM – 1:00 PM', 'Evening: 5:00 PM – 8:00 PM'], color: 'bg-amber-50' },
                  ].map((item) => (
                    <div key={item.title} className={`${item.color} rounded-xl p-4 flex items-start space-x-4`}>
                      <span className="text-2xl flex-shrink-0">{item.icon}</span>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm mb-1">{item.title}</p>
                        {item.details.map(d => <p key={d} className="text-gray-600 text-sm">{d}</p>)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl overflow-hidden border border-gray-200 bg-gray-100 h-48 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <p className="text-4xl mb-2">🗺️</p>
                    <p className="text-sm">Google Maps — add clinic coordinates</p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Send a Message</h2>
                  <p className="text-gray-500 text-sm mb-6">We will get back to you within 24 hours</p>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
