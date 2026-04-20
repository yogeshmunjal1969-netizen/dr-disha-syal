import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen gradient-hero flex items-center overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-sky-500/5 blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-white">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2 animate-pulse" />
              Available for Appointments
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Expert Care for{' '}
              <span className="text-emerald-400">Digestive</span>{' '}
              & Liver Health
            </h1>

            <p className="text-lg text-white/80 leading-relaxed mb-8">
              Dr. Disha Syal — MBBS, MD, DM (Gastroenterology & Hepatology) —
              providing compassionate, evidence-based care for all gastrointestinal
              and liver conditions. Your health is our priority.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Link
                href="/book-appointment"
                className="px-8 py-4 bg-white text-sky-700 font-semibold rounded-xl hover:bg-sky-50 transition-all shadow-lg hover:shadow-xl"
              >
                Book Appointment
              </Link>
              <Link
                href="/patient"
                className="px-8 py-4 border-2 border-white/50 text-white font-semibold rounded-xl hover:bg-white/10 transition-all"
              >
                Patient Portal
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { number: '10+', label: 'Years Experience' },
                { number: '5000+', label: 'Patients Treated' },
                { number: '98%', label: 'Patient Satisfaction' },
              ].map(({ number, label }) => (
                <div key={label} className="text-center">
                  <p className="text-3xl font-bold text-emerald-400">{number}</p>
                  <p className="text-white/70 text-sm mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Doctor Card */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Main card */}
              <div className="glass-card rounded-3xl p-8 max-w-sm">
                <div className="w-48 h-48 mx-auto rounded-2xl bg-gradient-to-br from-sky-400/30 to-emerald-400/30 border border-white/30 flex items-center justify-center mb-6">
                  <svg className="w-24 h-24 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>

                <div className="text-center text-white">
                  <h3 className="text-xl font-bold">Dr. Disha Syal</h3>
                  <p className="text-emerald-300 text-sm mt-1">MBBS, MD, DM</p>
                  <p className="text-white/70 text-sm">Gastroenterology & Hepatology</p>

                  <div className="mt-4 flex justify-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-white/60 text-xs mt-1">500+ Reviews</p>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -left-4 glass-card rounded-xl px-4 py-2 animate-float">
                <p className="text-white text-xs font-medium">✓ NABH Accredited</p>
              </div>
              <div className="absolute -bottom-4 -right-4 glass-card rounded-xl px-4 py-2 animate-float" style={{ animationDelay: '1.5s' }}>
                <p className="text-emerald-300 text-xs font-medium">🏥 Senior Consultant</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L48 69.3C96 58.7 192 37.3 288 32C384 26.7 480 37.3 576 48C672 58.7 768 69.3 864 69.3C960 69.3 1056 58.7 1152 48C1248 37.3 1344 26.7 1392 21.3L1440 16V80H1392C1344 80 1248 80 1152 80C1056 80 960 80 864 80C768 80 672 80 576 80C480 80 384 80 288 80C192 80 96 80 48 80H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}
