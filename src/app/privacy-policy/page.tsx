import Link from 'next/link'

export const metadata = {
  title: 'Privacy Policy | Dr. Disha Syal',
}

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="gradient-hero py-16 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 text-sm">
            ← Back to Home
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Privacy Policy</h1>
          <p className="text-white/80">Last updated: June 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 -mt-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-8 text-gray-700 text-sm leading-relaxed">

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">1. Introduction</h2>
            <p>
              Dr. Disha Syal (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;), operating at 146, Phase-II Urban Estate, Jalandhar – 144022, Punjab, India, is committed to protecting the privacy and security of your personal and health information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our appointment booking and patient portal services.
            </p>
            <p className="mt-2">
              This policy is published in compliance with the <strong>Information Technology Act, 2000</strong>, the <strong>Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011</strong>, and the <strong>Digital Personal Data Protection Act, 2023</strong>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">2. Information We Collect</h2>
            <p className="mb-2">We collect the following categories of personal and sensitive personal data:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Identity data:</strong> Full name, date of birth, gender</li>
              <li><strong>Contact data:</strong> Email address, phone number, postal address</li>
              <li><strong>Health/medical data:</strong> Symptoms, medical history, uploaded reports, appointment reason — this constitutes <em>Sensitive Personal Data or Information (SPDI)</em> under the IT Rules 2011</li>
              <li><strong>Account data:</strong> Username, encrypted password</li>
              <li><strong>Usage data:</strong> Pages visited, browser type, IP address, access times (collected automatically via server logs)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">3. Purpose of Collection and Use</h2>
            <p className="mb-2">We collect and use your information only for the following lawful purposes:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>To schedule and manage medical appointments</li>
              <li>To provide clinical care and follow-up communication</li>
              <li>To maintain secure patient records and uploaded medical documents</li>
              <li>To send appointment confirmations and reminders via phone or email</li>
              <li>To comply with applicable laws, regulations, and medical ethics guidelines</li>
              <li>To improve the functionality and user experience of this website</li>
            </ul>
            <p className="mt-2">We do <strong>not</strong> use your health information for marketing, sell it to third parties, or use it for any automated decision-making.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">4. Sharing and Disclosure</h2>
            <p className="mb-2">Your personal and health data is not shared with any third party except:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Referring physicians:</strong> Only with your explicit consent for continuity of care</li>
              <li><strong>Legal obligations:</strong> If required by a court order, statutory authority, or applicable law</li>
              <li><strong>Technology partners:</strong> Our hosting provider and database infrastructure, under strict confidentiality agreements</li>
            </ul>
            <p className="mt-2">We never sell, rent, or trade your personal or health data.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">5. Data Retention</h2>
            <p>
              Medical records and appointment data are retained for a minimum of <strong>7 years</strong> from the date of last consultation, in accordance with the Medical Council of India guidelines and applicable state health regulations. You may request deletion of non-clinical account data (name, email, phone) at any time by contacting our Grievance Officer below, subject to legal retention obligations.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">6. Security</h2>
            <p>
              We implement industry-standard security measures including encrypted password storage (bcrypt), HTTPS-only data transmission, httpOnly session cookies, and restricted database access. However, no internet transmission is 100% secure; you provide information at your own risk.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">7. Your Rights (Data Principal Rights)</h2>
            <p className="mb-2">Under the Digital Personal Data Protection Act, 2023, you have the right to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Access:</strong> Obtain a summary of your personal data we hold</li>
              <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data</li>
              <li><strong>Erasure:</strong> Request deletion of your data (subject to legal retention requirements)</li>
              <li><strong>Grievance redressal:</strong> Raise a complaint with our Grievance Officer</li>
              <li><strong>Withdraw consent:</strong> Withdraw consent at any time; withdrawal does not affect prior lawful processing</li>
            </ul>
            <p className="mt-2">To exercise any right, contact our Grievance Officer listed in Section 9.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">8. Cookies</h2>
            <p>
              This website uses strictly necessary session cookies to maintain your login state. No advertising or tracking cookies are used. The session cookie is httpOnly and expires automatically after 7 days or on logout. You may disable cookies in your browser settings, but doing so will prevent you from logging in to the patient portal.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">9. Grievance Officer</h2>
            <p className="mb-3">
              In accordance with the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 and the IT Rules 2011, the following Grievance Officer is designated to address complaints regarding this Privacy Policy or your personal data:
            </p>
            <div className="bg-sky-50 rounded-xl p-4 space-y-1">
              <p><strong>Name:</strong> Dr. Disha Syal</p>
              <p><strong>Designation:</strong> Grievance Officer</p>
              <p><strong>Address:</strong> 146, Phase-II Urban Estate, Jalandhar – 144022, Punjab, India</p>
              <p><strong>Email:</strong> <a href="mailto:drdishasyal@gmail.com" className="text-sky-600 hover:underline">drdishasyal@gmail.com</a></p>
              <p><strong>Phone:</strong> <a href="tel:+919465727377" className="text-sky-600 hover:underline">+91-94657-27377</a></p>
              <p className="text-gray-500 text-xs mt-2">Complaints will be acknowledged within 48 hours and resolved within 30 days of receipt.</p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy periodically. The &quot;Last updated&quot; date at the top of this page reflects the most recent revision. Continued use of the website after changes constitutes acceptance of the updated policy.
            </p>
          </section>

          <div className="pt-4 border-t border-gray-100 text-center">
            <p className="text-gray-500 text-xs">For questions, contact us at <a href="mailto:drdishasyal@gmail.com" className="text-sky-600 hover:underline">drdishasyal@gmail.com</a> or call <a href="tel:+919465727377" className="text-sky-600 hover:underline">+91-94657-27377</a></p>
            <div className="mt-4 flex justify-center space-x-4">
              <Link href="/terms" className="text-sky-600 hover:underline text-xs">Terms &amp; Conditions</Link>
              <Link href="/contact" className="text-sky-600 hover:underline text-xs">Contact Us</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
