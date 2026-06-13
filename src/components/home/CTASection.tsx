import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="py-20 gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Ready for Expert GI Surgical Care?
        </h2>
        <p className="text-white/80 text-lg mb-10">
          Book an appointment today with Dr. Disha Syal at SGL Superspeciality Hospital, Jalandhar.
          Advanced treatments available to every patient.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/book-appointment"
            className="px-8 py-4 bg-white text-sky-700 font-semibold rounded-xl hover:bg-sky-50 transition-all shadow-lg text-lg"
          >
            Book Appointment Now
          </Link>
          <Link
            href="/contact"
            className="px-8 py-4 border-2 border-white/50 text-white font-semibold rounded-xl hover:bg-white/10 transition-all text-lg"
          >
            Contact Us
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: '📞', text: 'Call: +91-94657-27377', sub: 'Morning 9–10 AM | Evening 4–5 PM' },
            { icon: '📧', text: 'drdishasyal@gmail.com', sub: 'Response within 24 hrs' },
            { icon: '📍', text: 'Jalandhar - 144022, Punjab', sub: '146, Phase-II Urban Estate' },
          ].map((item) => (
            <div key={item.text} className="glass-card rounded-xl p-4">
              <p className="text-2xl mb-2">{item.icon}</p>
              <p className="font-medium text-sm">{item.text}</p>
              <p className="text-white/60 text-xs mt-1">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
