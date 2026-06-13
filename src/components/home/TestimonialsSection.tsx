const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Delhi',
    rating: 5,
    text: 'Dr. Disha Syal is exceptionally knowledgeable and compassionate. She diagnosed my liver condition accurately and the treatment has been very effective. Highly recommend!',
    initials: 'PS',
    color: 'from-sky-500 to-blue-500',
  },
  {
    name: 'Rajesh Kumar',
    location: 'Mumbai',
    rating: 5,
    text: 'After years of suffering from IBS, Dr. Syal\'s treatment plan has transformed my quality of life. The online portal makes managing my health so convenient.',
    initials: 'RK',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    name: 'Sunita Patel',
    location: 'Ahmedabad',
    rating: 5,
    text: 'The appointment booking system is seamless. Dr. Syal took time to explain everything clearly. The report upload feature is incredibly helpful for follow-ups.',
    initials: 'SP',
    color: 'from-purple-500 to-pink-500',
  },
  {
    name: 'Anil Mehta',
    location: 'Jaipur',
    rating: 5,
    text: 'Excellent care throughout my colonoscopy procedure. Professional staff, modern equipment, and Dr. Syal\'s expertise made the experience smooth and comfortable.',
    initials: 'AM',
    color: 'from-orange-500 to-amber-500',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="block text-sky-600 font-semibold text-sm uppercase tracking-wider">Patient Stories</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4 section-title">
            What Our Patients Say
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto mt-6">
            Real stories from real patients who have experienced the quality of care at Dr. Disha Syal&apos;s clinic.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="card-hover bg-gradient-to-br from-slate-50 to-sky-50 border border-gray-100 rounded-2xl p-6 shadow-sm">
              {/* Stars */}
              <div className="flex mb-3">
                {[...Array(t.rating)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Review */}
              <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">&ldquo;{t.text}&rdquo;</p>

              {/* Patient info */}
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
