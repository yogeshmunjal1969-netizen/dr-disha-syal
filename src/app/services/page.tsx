import { getSession } from '@/lib/session'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Link from 'next/link'

const services = [
  {
    icon: '🔬',
    title: 'Diagnostic Endoscopy',
    shortDesc: 'Upper GI endoscopy for stomach, esophagus, and duodenum evaluation.',
    details: [
      'Upper GI Endoscopy (OGD Scope)',
      'Colonoscopy with Biopsy',
      'Flexible Sigmoidoscopy',
      'Capsule Endoscopy',
      'Push Enteroscopy',
    ],
    color: 'from-sky-500 to-blue-600',
  },
  {
    icon: '⚕️',
    title: 'Therapeutic Endoscopy',
    shortDesc: 'Advanced therapeutic procedures to treat GI conditions without surgery.',
    details: [
      'Polypectomy & EMR',
      'Band Ligation (Varices)',
      'Endoscopic Hemostasis',
      'Dilation of Strictures',
      'Foreign Body Removal',
    ],
    color: 'from-emerald-500 to-teal-600',
  },
  {
    icon: '🏥',
    title: 'ERCP & Biliary',
    shortDesc: 'Specialized procedures for bile duct, gallbladder, and pancreatic diseases.',
    details: [
      'Diagnostic ERCP',
      'Endoscopic Sphincterotomy',
      'CBD Stone Removal',
      'Biliary Stenting',
      'Pancreatic Interventions',
    ],
    color: 'from-purple-500 to-pink-600',
  },
  {
    icon: '🫀',
    title: 'Liver Disease Management',
    shortDesc: 'Comprehensive care for all types of liver conditions and hepatitis.',
    details: [
      'Viral Hepatitis (B & C) Treatment',
      'Alcoholic Liver Disease',
      'NASH & Fatty Liver',
      'Liver Cirrhosis Management',
      'Liver Transplant Evaluation',
    ],
    color: 'from-red-500 to-orange-600',
  },
  {
    icon: '📊',
    title: 'IBD & Colon Disorders',
    shortDesc: 'Expert management of inflammatory bowel diseases and functional disorders.',
    details: [
      'Crohn\'s Disease',
      'Ulcerative Colitis',
      'Microscopic Colitis',
      'Irritable Bowel Syndrome',
      'Colorectal Cancer Screening',
    ],
    color: 'from-amber-500 to-yellow-600',
  },
  {
    icon: '🩺',
    title: 'Endoscopic Ultrasound',
    shortDesc: 'High-precision EUS for detailed imaging of GI tract and surrounding organs.',
    details: [
      'EUS-guided Fine Needle Aspiration',
      'Pancreatic Mass Evaluation',
      'Submucosal Lesion Assessment',
      'Lymph Node Staging',
      'EUS-guided Drainage',
    ],
    color: 'from-rose-500 to-red-600',
  },
]

export default async function ServicesPage() {
  const session = await getSession()

  return (
    <>
      <Navbar session={session ? { name: session.name, role: session.role } : null} />
      <main className="pt-16">
        {/* Hero */}
        <section className="gradient-hero py-20 px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Our Services</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Comprehensive gastroenterology and hepatology services with state-of-the-art technology
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s) => (
                <div key={s.title} className="card-hover bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                  <div className={`bg-gradient-to-br ${s.color} p-6 text-white`}>
                    <div className="text-4xl mb-3">{s.icon}</div>
                    <h3 className="text-xl font-bold">{s.title}</h3>
                    <p className="text-white/80 text-sm mt-2">{s.shortDesc}</p>
                  </div>
                  <div className="p-5">
                    <ul className="space-y-2">
                      {s.details.map((d) => (
                        <li key={d} className="flex items-center space-x-2 text-sm text-gray-700">
                          <span className="text-emerald-500 font-bold text-base">✓</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/book-appointment"
                      className={`mt-5 block w-full text-center py-2.5 bg-gradient-to-r ${s.color} text-white rounded-xl text-sm font-medium hover:opacity-90 transition-opacity`}
                    >
                      Book Consultation
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-14 bg-gradient-to-br from-slate-50 to-sky-50">
          <div className="max-w-3xl mx-auto text-center px-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Need a Consultation?</h2>
            <p className="text-gray-500 mb-8">Book an appointment with Dr. Disha Syal and get expert care for your digestive health.</p>
            <Link
              href="/book-appointment"
              className="inline-block px-8 py-4 bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-semibold rounded-xl hover:from-sky-600 hover:to-emerald-600 transition-all shadow-md text-lg"
            >
              Book Appointment
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
