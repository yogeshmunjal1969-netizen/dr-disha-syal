'use client'

import { useState } from 'react'
import Link from 'next/link'
import { bookAppointment } from '@/app/actions/appointments'

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
  '7:00 PM', '7:30 PM',
]

export default function BookAppointmentPage() {
  const [selectedTime, setSelectedTime] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!selectedTime) {
      setError('Please select a time slot')
      return
    }
    setLoading(true)
    setError('')
    const formData = new FormData(e.currentTarget)
    formData.set('time', selectedTime)
    const result = await bookAppointment(formData)
    if (result?.error) {
      setError(result.error)
    } else {
      setSuccess(true)
    }
    setLoading(false)
  }

  if (success) {
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Appointment Requested!</h2>
          <p className="text-gray-500 mb-6">
            Your appointment request has been submitted successfully. We will confirm your appointment shortly via email or phone.
          </p>
          <Link href="/" className="inline-block px-6 py-3 bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-semibold rounded-xl">
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="gradient-hero py-16 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 text-sm">
            ← Back to Home
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Book an Appointment</h1>
          <p className="text-white/80">Schedule a consultation with Dr. Disha Syal</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 -mt-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {error && (
            <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Patient Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input type="text" name="patientName" required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" placeholder="Patient full name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                  <input type="tel" name="patientPhone" required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                  <input type="email" name="patientEmail" required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" placeholder="patient@email.com" />
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Appointment Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Appointment Type</label>
                  <select name="type" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm">
                    <option value="consultation">New Consultation</option>
                    <option value="followup">Follow-up Visit</option>
                    <option value="procedure">Procedure / Endoscopy</option>
                    <option value="report">Report Discussion</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date *</label>
                  <input type="date" name="date" required min={today} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-3">Select Time Slot *</label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`py-2 px-3 rounded-lg text-xs font-medium border transition-all ${
                        selectedTime === slot
                          ? 'bg-sky-500 text-white border-sky-500'
                          : 'bg-white text-gray-700 border-gray-200 hover:border-sky-300 hover:bg-sky-50'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Visit</label>
                <textarea
                  name="reason"
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm resize-none"
                  placeholder="Briefly describe your symptoms or reason for the appointment..."
                />
              </div>
            </div>

            <div className="bg-sky-50 rounded-xl p-4 text-sm text-sky-700">
              <p className="font-medium">📋 Important Note:</p>
              <p className="mt-1 text-sky-600">Your appointment will be confirmed via phone/email within 2-4 hours. Please carry your previous medical reports if available.</p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-800">
              <p className="font-semibold mb-1">⚠️ Medical Disclaimer</p>
              <p>Submitting this form does not create a doctor–patient relationship and does not constitute medical advice. For medical emergencies, call <strong>112</strong> immediately.</p>
            </div>

            <div className="flex items-start space-x-3">
              <input
                type="checkbox"
                id="appt-consent"
                required
                className="mt-1 w-4 h-4 accent-sky-500 flex-shrink-0"
              />
              <label htmlFor="appt-consent" className="text-xs text-gray-500 leading-relaxed">
                I confirm that the information provided is accurate. I consent to the clinic collecting and using my personal and health data for appointment purposes in accordance with the{' '}
                <Link href="/privacy-policy" className="text-sky-600 hover:underline" target="_blank">Privacy Policy</Link>
                {' '}and{' '}
                <Link href="/terms" className="text-sky-600 hover:underline" target="_blank">Terms &amp; Conditions</Link>.
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-semibold rounded-xl hover:from-sky-600 hover:to-emerald-600 transition-all shadow-md disabled:opacity-50 text-lg"
            >
              {loading ? 'Submitting...' : 'Request Appointment'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
