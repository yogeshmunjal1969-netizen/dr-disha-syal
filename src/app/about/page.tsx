import { getSession } from '@/lib/session'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Link from 'next/link'

const qualifications = [
  { degree: 'MBBS (Gold Medalist)', institution: 'DMC & H, Ludhiana', year: '' },
  { degree: 'MS (General Surgery)', institution: 'SGPGIMS, Lucknow', year: '' },
  { degree: 'DNB (Surgical Gastroenterology)', institution: 'Sir Ganga Ram Hospital, Delhi', year: '' },
  { degree: 'FIAGES', institution: 'Fellowship in GI & Endoscopic Surgery', year: '' },
  { degree: 'FALS (Bariatric & Colorectal Surgery)', institution: 'Fellowship in Advanced Laparoscopic Surgery', year: '' },
]

const memberships = [
  'Association of Surgeons of India (ASI)',
  'Indian Association of Gastrointestinal Endo Surgeons (IAGES)',
  'Society of Endoscopic & Laparoscopic Surgeons of India',
  'Obesity & Metabolic Surgery Society of India (OSSI)',
]

const expertise = [
  'Laparoscopic Surgery', 'Gallbladder Surgery', 'Hernia Repair',
  'Diagnostic & Therapeutic Endoscopy', 'Colonoscopy', 'Bariatric Weight Loss Surgery',
  'Liver Surgery', 'Pancreatic Surgery', 'Biliary Tract Surgery',
  'GI Cancer Surgery', 'Colorectal Surgery', 'Esophageal & Intestinal Surgery',
]

export default async function AboutPage() {
  const session = await getSession()

  return (
    <>
      <Navbar session={session ? { name: session.name, role: session.role } : null} />
      <main className="pt-16">
        {/* Hero */}
        <section className="gradient-hero py-20 px-4">
          <div className="max-w-5xl mx-auto text-center text-white">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">About Dr. Disha Syal</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Senior Consultant & Head, Department of Gastrointestinal Surgery, SGL Superspeciality Hospital, Jalandhar
            </p>
          </div>
        </section>

        {/* Doctor Profile */}
        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
              {/* Avatar Card */}
              <div className="lg:col-span-1">
                <div className="bg-gradient-to-br from-sky-50 to-emerald-50 rounded-2xl p-8 text-center border border-gray-100 shadow-sm sticky top-24">
                  <div className="w-36 h-36 mx-auto rounded-full bg-gradient-to-br from-sky-400 to-emerald-400 flex items-center justify-center mb-5">
                    <svg className="w-20 h-20 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">Dr. Disha Syal</h2>
                  <p className="text-sky-600 text-sm mt-1">MBBS (Gold Medalist), MS, DNB, FIAGES, FALS</p>
                  <p className="text-gray-500 text-sm mt-1">Senior Consultant & Head — GI Surgery</p>

                  <div className="mt-5 flex justify-center">
                    {[1,2,3,4,5].map(s => (
                      <svg key={s} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-400 text-xs mt-1">Rated 4.9/5 by patients</p>

                  <div className="mt-6 space-y-2">
                    <Link href="/book-appointment" className="block w-full py-2.5 bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-medium rounded-xl text-sm hover:from-sky-600 hover:to-emerald-600 transition-all">
                      Book Appointment
                    </Link>
                    <Link href="/contact" className="block w-full py-2.5 border border-gray-200 text-gray-700 font-medium rounded-xl text-sm hover:bg-gray-50 transition-colors">
                      Contact Clinic
                    </Link>
                  </div>

                  <div className="mt-5 text-left space-y-2 text-sm">
                    <div className="flex items-center justify-between py-2 border-t border-gray-100">
                      <span className="text-gray-500">Experience</span>
                      <span className="font-semibold text-gray-900">15+ Years</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-t border-gray-100">
                      <span className="text-gray-500">Patients</span>
                      <span className="font-semibold text-gray-900">5000+</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-t border-gray-100">
                      <span className="text-gray-500">GI Surgeries</span>
                      <span className="font-semibold text-gray-900">3500+</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">About</h3>
                  <div className="prose prose-gray text-gray-600 space-y-3">
                    <p>
                      Dr. Disha Syal is a distinguished Gastrointestinal Surgeon with extensive training from
                      premier medical institutions. She completed her MBBS as a Gold Medalist from DMC & H, Ludhiana,
                      followed by MS in General Surgery and a DNB in Surgical Gastroenterology from the prestigious
                      Sir Ganga Ram Hospital, Delhi.
                    </p>
                    <p>
                      With over 15 years of dedicated clinical experience, Dr. Syal currently serves as Senior
                      Consultant & Head of the Department of Gastrointestinal Surgery at SGL Superspeciality Hospital,
                      Jalandhar. She previously served as Assistant Professor at PIMS, Consultant at Apollo Hospital
                      Ludhiana, and Senior Resident at SGPGIMS Lucknow.
                    </p>
                    <p>
                      Dr. Syal specializes in treating complex diseases of the pancreas, biliary tract,
                      gastrointestinal tract, liver, and spleen. Her mission is to make advanced surgical treatments
                      accessible to every patient regardless of financial constraints.
                    </p>
                  </div>
                </div>

                {/* Qualifications */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Education & Qualifications</h3>
                  <div className="space-y-3">
                    {qualifications.map((q) => (
                      <div key={q.degree} className="flex items-start space-x-4 p-4 bg-gradient-to-r from-sky-50 to-emerald-50 rounded-xl border border-sky-100">
                        <div className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                          🎓
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{q.degree}</p>
                          <p className="text-gray-600 text-sm">{q.institution}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Expertise */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Areas of Expertise</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {expertise.map((e) => (
                      <div key={e} className="flex items-center space-x-2 text-sm text-gray-700">
                        <span className="text-emerald-500 font-bold">✓</span>
                        <span>{e}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Memberships */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Professional Memberships</h3>
                  <div className="space-y-2">
                    {memberships.map((m) => (
                      <div key={m} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                        <span className="text-sky-500 text-lg">🏅</span>
                        <span className="text-gray-700 text-sm">{m}</span>
                      </div>
                    ))}
                  </div>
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
