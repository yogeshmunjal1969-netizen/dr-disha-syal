import Link from 'next/link'

export const metadata = {
  title: 'Terms & Conditions | Dr. Disha Syal',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="gradient-hero py-16 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 text-sm">
            ← Back to Home
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Terms &amp; Conditions</h1>
          <p className="text-white/80">Last updated: June 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 -mt-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-8 text-gray-700 text-sm leading-relaxed">

          {/* Medical Disclaimer — prominent at top */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-5">
            <h2 className="text-base font-bold text-red-800 mb-2">Medical Disclaimer</h2>
            <p className="text-red-700">
              The information on this website is provided for <strong>general informational purposes only</strong> and does not constitute medical advice, diagnosis, or treatment. No doctor–patient relationship is created by using this website or submitting an appointment request. Always seek the advice of a qualified healthcare professional for any medical condition. <strong>In case of a medical emergency, call 112 immediately or go to your nearest emergency facility.</strong>
            </p>
          </div>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing or using this website (drdishasyal.com or its local equivalent), you agree to be bound by these Terms &amp; Conditions and our <Link href="/privacy-policy" className="text-sky-600 hover:underline">Privacy Policy</Link>. If you do not agree, please do not use this website.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">2. Nature of Services</h2>
            <p className="mb-2">This website provides:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>General health information and educational content (Health Tips, Videos, Press)</li>
              <li>An online appointment <em>request</em> system — appointments are confirmed only after a staff member contacts you</li>
              <li>A secure patient portal for registered patients to upload and view medical documents</li>
            </ul>
            <p className="mt-2">
              This website does <strong>not</strong> provide telemedicine, online prescriptions, or emergency medical services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">3. Appointment Booking</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Submitting an appointment request does not guarantee an appointment. It is subject to availability and confirmation by clinic staff within 2–4 hours.</li>
              <li>You must provide accurate personal and medical information. Providing false information may result in denial of service.</li>
              <li>Appointments may be cancelled or rescheduled by the clinic due to medical emergencies or unforeseen circumstances; you will be notified promptly.</li>
              <li>No consultation fees are charged through this website. All fees are collected at the clinic at the time of consultation.</li>
              <li>To cancel a confirmed appointment, contact the clinic at least 24 hours in advance by calling <a href="tel:+919465727377" className="text-sky-600 hover:underline">+91-94657-27377</a>.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">4. Patient Portal</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access to the patient portal is restricted to registered patients. You are responsible for maintaining the confidentiality of your account credentials.</li>
              <li>Uploaded medical reports are stored securely and accessible only to you and authorised clinic staff.</li>
              <li>You must not share your login credentials with any other person.</li>
              <li>We reserve the right to suspend accounts that are misused or that provide false registration information.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">5. Health Information Disclaimer</h2>
            <p>
              All health-related articles, videos, and content on this website are for educational purposes only and are based on current medical knowledge at the time of publication. They are not a substitute for professional medical advice, examination, diagnosis, or treatment. Individual medical conditions vary — consult a qualified physician before making any health decisions.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">6. Intellectual Property</h2>
            <p>
              All content on this website — including text, images, videos, logos, and design — is the property of Dr. Disha Syal and is protected under the <strong>Copyright Act, 1957</strong>. You may not reproduce, distribute, or republish any content without prior written permission.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">7. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by applicable law, Dr. Disha Syal and this website shall not be liable for any direct, indirect, incidental, or consequential damages arising from: (a) use of or inability to use the website; (b) reliance on any information provided on the website; or (c) any interruption or error in the website&apos;s operation.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">8. Doctor&apos;s Credentials &amp; Registration</h2>
            <div className="bg-gray-50 rounded-xl p-4 space-y-1">
              <p><strong>Name:</strong> Dr. Disha Syal</p>
              <p><strong>Qualifications:</strong> MBBS (Gold Medalist), MS, DNB (Surgical Gastroenterology), FIAGES, FALS</p>
              <p><strong>Specialisation:</strong> GI &amp; Laparoscopic Surgery</p>
              <p><strong>Current Position:</strong> Senior Consultant &amp; Head, Department of GI Surgery, SGL Superspeciality Hospital, Jalandhar</p>
              <p><strong>Medical Council Registration:</strong> Punjab Medical Council (Registration No. to be updated)</p>
              <p><strong>Clinic Address:</strong> 146, Phase-II Urban Estate, Jalandhar – 144022, Punjab</p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">9. Governing Law &amp; Jurisdiction</h2>
            <p>
              These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Jalandhar, Punjab, India.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">10. Contact &amp; Grievances</h2>
            <p>For questions about these Terms or to raise a grievance, contact our Grievance Officer:</p>
            <div className="bg-sky-50 rounded-xl p-4 mt-3 space-y-1">
              <p><strong>Grievance Officer:</strong> Dr. Disha Syal</p>
              <p><strong>Email:</strong> <a href="mailto:drdishasyal@gmail.com" className="text-sky-600 hover:underline">drdishasyal@gmail.com</a></p>
              <p><strong>Phone:</strong> <a href="tel:+919465727377" className="text-sky-600 hover:underline">+91-94657-27377</a></p>
              <p className="text-gray-500 text-xs mt-2">Grievances will be acknowledged within 48 hours and addressed within 30 days.</p>
            </div>
          </section>

          <div className="pt-4 border-t border-gray-100 text-center">
            <div className="flex justify-center space-x-4">
              <Link href="/privacy-policy" className="text-sky-600 hover:underline text-xs">Privacy Policy</Link>
              <Link href="/contact" className="text-sky-600 hover:underline text-xs">Contact Us</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
