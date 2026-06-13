import Link from 'next/link'

const services = [
  {
    icon: '🔪',
    title: 'Laparoscopic Surgery',
    desc: 'Minimally invasive laparoscopic procedures for gallbladder, hernia, appendix, and GI conditions.',
    color: 'from-sky-500 to-blue-500',
  },
  {
    icon: '🔬',
    title: 'Endoscopy & Colonoscopy',
    desc: 'Diagnostic and therapeutic endoscopic procedures for accurate evaluation of GI disorders.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: '⚖️',
    title: 'Bariatric Weight Loss Surgery',
    desc: 'Advanced bariatric and metabolic surgery for long-term, sustainable weight management.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: '🫀',
    title: 'Liver, Pancreas & Gallbladder',
    desc: 'Surgical management of complex liver, pancreatic, and biliary tract diseases.',
    color: 'from-red-500 to-orange-500',
  },
  {
    icon: '🩺',
    title: 'GI Cancer Surgery',
    desc: 'Specialized cancer surgery for gastrointestinal, colorectal, and esophageal cancers.',
    color: 'from-rose-500 to-red-500',
  },
  {
    icon: '🏥',
    title: 'Esophagus & Intestinal Surgery',
    desc: 'Comprehensive surgical care for esophageal, intestinal, and pancreatic conditions.',
    color: 'from-amber-500 to-yellow-500',
  },
]

export default function ServicesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="block text-sky-600 font-semibold text-sm uppercase tracking-wider">What We Offer</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4 section-title">
            Our Specialties
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto mt-6">
            Comprehensive gastrointestinal surgical services using the latest
            technology including C-Arms, Harmonic Scalpels, Lithotripsy, and advanced endoscopes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.title} className="card-hover bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-2xl mb-4`}>
                {service.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-medium rounded-xl hover:from-sky-600 hover:to-emerald-600 transition-all shadow-md"
          >
            View All Services
            <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
