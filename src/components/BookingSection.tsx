import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, CheckCircle2, MessageCircle, PhoneCall } from 'lucide-react';
import { BOOKING_SERVICES, type BookingService } from '../types/studio';
import { STUDIO_CONTACT } from '../data/studioContent';
import { useStudio } from '../context/StudioContext';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookingSection() {
  const { selectedBookingService, createBooking } = useStudio();

  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [serviceType, setServiceType] = useState<BookingService>(selectedBookingService);
  const [preferredDate, setPreferredDate] = useState(getTodayIso());
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedBookingId, setConfirmedBookingId] = useState<string | null>(null);
  const [confirmedSummary, setConfirmedSummary] = useState<{
    name: string;
    vehicle: string;
    service: string;
    date: string;
  } | null>(null);

  useEffect(() => {
    setServiceType(selectedBookingService);
  }, [selectedBookingService]);

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    const trimmedName = customerName.trim();
    const trimmedPhone = mobileNumber.trim();
    const trimmedVehicle = vehicleModel.trim();

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      next.customerName = 'Please enter your full name (2–100 characters).';
    }
    if (!/^[0-9+\-\s()]{7,20}$/.test(trimmedPhone)) {
      next.mobileNumber = 'Enter a valid mobile number (7–20 digits).';
    }
    if (trimmedVehicle.length < 2 || trimmedVehicle.length > 120) {
      next.vehicleModel = 'Please enter your vehicle brand and model.';
    }
    if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(preferredDate)) {
      next.preferredDate = 'Select a valid preferred appointment date.';
    }
    if (message.trim().length > 1000) {
      next.message = 'Additional message must be under 1,000 characters.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const whatsappHref = useMemo(() => {
    const text = [
      'Hello Carzilla Detailing Studio,',
      'I would like to book a detailing appointment:',
      `Name: ${customerName.trim() || 'Guest'}`,
      `Mobile: ${mobileNumber.trim() || 'Not specified'}`,
      `Vehicle: ${vehicleModel.trim() || 'Not specified'}`,
      `Service: ${serviceType}`,
      `Preferred Date: ${preferredDate}`,
      message.trim() ? `Notes: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [customerName, mobileNumber, vehicleModel, serviceType, preferredDate, message]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setConfirmedBookingId(null);

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const bookingId = await createBooking({
        customerName,
        mobileNumber,
        vehicleModel,
        serviceType,
        preferredDate,
        message,
      });
      setConfirmedBookingId(bookingId);
      setConfirmedSummary({
        name: customerName.trim(),
        vehicle: vehicleModel.trim(),
        service: serviceType,
        date: preferredDate,
      });
      setCustomerName('');
      setMobileNumber('');
      setVehicleModel('');
      setMessage('');
      setErrors({});
    } catch {
      setSubmitError(
        'We could not submit your appointment right now. Please try again or book directly via WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="booking"
      className="bg-[#101010] py-24 sm:py-32 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-sans font-medium uppercase tracking-[0.28em] text-[#E53935] mb-4">
              ONLINE APPOINTMENT BOOKING
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.06] text-[#F4D82E] mb-6">
              “YOUR CAR DESERVES THE{' '}
              <span className="italic text-[#F8F5EC]">
                CARZILLA EXPERIENCE.”
              </span>
            </h2>
            <p className="text-base text-[#A5A5A5] leading-relaxed mb-10">
              Reserve your dedicated studio bay in Doraha, Punjab. Share your
              vehicle details and preferred date, and our detailing team will
              follow up directly to confirm your slot.
            </p>

            {/* Direct Concierge Contact & WhatsApp Card */}
            <div className="border-t border-white/10 pt-8 space-y-6">
              <div>
                <p className="text-xs font-sans uppercase tracking-[0.22em] text-[#A5A5A5] mb-2">
                  DIRECT STUDIO LINE
                </p>
                <a
                  href={STUDIO_CONTACT.phoneHref}
                  className="inline-flex items-center gap-3 font-serif text-3xl text-[#F8F5EC] hover:text-[#F4D82E] transition-colors tabular-nums"
                >
                  <PhoneCall className="w-5 h-5 text-[#E53935]" aria-hidden="true" />
                  <span>{STUDIO_CONTACT.phoneDisplay}</span>
                </a>
              </div>

              <div>
                <p className="text-xs font-sans uppercase tracking-[0.22em] text-[#A5A5A5] mb-3">
                  PREFER WHATSAPP?
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3.5 border border-[#F4D82E]/70 text-[#F4D82E] text-xs font-sans font-semibold uppercase tracking-[0.2em] hover:bg-[#F4D82E] hover:text-[#101010] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>BOOK ON WHATSAPP</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Booking Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-7 bg-[#1C1C1C] border border-white/10 p-6 sm:p-10"
          >
            {confirmedBookingId && confirmedSummary && (
              <div
                role="status"
                className="mb-8 p-6 border border-[#F4D82E]/50 bg-[#101010]"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#F4D82E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif text-2xl text-[#F4D82E] mb-1">
                      Appointment Request Saved
                    </h3>
                    <p className="text-sm text-[#F8F5EC]/90 leading-relaxed mb-3">
                      Thank you, {confirmedSummary.name}. Your request for{' '}
                      <span className="text-[#F4D82E]">
                        {confirmedSummary.service}
                      </span>{' '}
                      ({confirmedSummary.vehicle}) on{' '}
                      <span className="tabular-nums">
                        {confirmedSummary.date}
                      </span>{' '}
                      has been recorded with our studio.
                    </p>
                    <p className="text-xs text-[#A5A5A5] font-sans">
                      Reference ID:{' '}
                      <span className="text-[#F8F5EC] font-mono tabular-nums">
                        {confirmedBookingId}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mb-6 p-4 border border-[#E53935]/70 bg-[#E53935]/10 text-sm text-[#F8F5EC]"
              >
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-sans uppercase tracking-[0.2em] text-[#A5A5A5] mb-2"
                  >
                    Customer Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    maxLength={100}
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Harman Singh"
                    className="w-full bg-[#101010] border border-white/15 px-4 py-3.5 text-sm text-[#F8F5EC] placeholder-[#A5A5A5]/50 focus:outline-none focus:border-[#F4D82E] transition-colors"
                  />
                  {errors.customerName && (
                    <p className="mt-1.5 text-xs text-[#E53935]">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-mobile"
                    className="block text-xs font-sans uppercase tracking-[0.2em] text-[#A5A5A5] mb-2"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="booking-mobile"
                    type="tel"
                    required
                    maxLength={20}
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="e.g. 81462 94965"
                    className="w-full bg-[#101010] border border-white/15 px-4 py-3.5 text-sm text-[#F8F5EC] placeholder-[#A5A5A5]/50 focus:outline-none focus:border-[#F4D82E] transition-colors tabular-nums"
                  />
                  {errors.mobileNumber && (
                    <p className="mt-1.5 text-xs text-[#E53935]">
                      {errors.mobileNumber}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="booking-vehicle"
                    className="block text-xs font-sans uppercase tracking-[0.2em] text-[#A5A5A5] mb-2"
                  >
                    Vehicle Brand &amp; Model *
                  </label>
                  <input
                    id="booking-vehicle"
                    type="text"
                    required
                    maxLength={120}
                    value={vehicleModel}
                    onChange={(e) => setVehicleModel(e.target.value)}
                    placeholder="e.g. BMW M340i / Porsche Macan"
                    className="w-full bg-[#101010] border border-white/15 px-4 py-3.5 text-sm text-[#F8F5EC] placeholder-[#A5A5A5]/50 focus:outline-none focus:border-[#F4D82E] transition-colors"
                  />
                  {errors.vehicleModel && (
                    <p className="mt-1.5 text-xs text-[#E53935]">
                      {errors.vehicleModel}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-xs font-sans uppercase tracking-[0.2em] text-[#A5A5A5] mb-2"
                  >
                    Select Service *
                  </label>
                  <select
                    id="booking-service"
                    value={serviceType}
                    onChange={(e) =>
                      setServiceType(e.target.value as BookingService)
                    }
                    className="w-full bg-[#101010] border border-white/15 px-4 py-3.5 text-sm text-[#F8F5EC] focus:outline-none focus:border-[#F4D82E] transition-colors"
                  >
                    {BOOKING_SERVICES.map((svc) => (
                      <option key={svc} value={svc}>
                        {svc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-sans uppercase tracking-[0.2em] text-[#A5A5A5] mb-2"
                >
                  Preferred Appointment Date *
                </label>
                <div className="relative">
                  <input
                    id="booking-date"
                    type="date"
                    required
                    min={getTodayIso()}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full bg-[#101010] border border-white/15 px-4 py-3.5 text-sm text-[#F8F5EC] focus:outline-none focus:border-[#F4D82E] transition-colors tabular-nums [color-scheme:dark]"
                  />
                  <Calendar
                    className="w-4 h-4 text-[#A5A5A5] pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 hidden sm:block"
                    aria-hidden="true"
                  />
                </div>
                {errors.preferredDate && (
                  <p className="mt-1.5 text-xs text-[#E53935]">
                    {errors.preferredDate}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-message"
                  className="block text-xs font-sans uppercase tracking-[0.2em] text-[#A5A5A5] mb-2"
                >
                  Additional Message
                </label>
                <textarea
                  id="booking-message"
                  rows={4}
                  maxLength={1000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share paint condition, specific concerns, or preferred time window..."
                  className="w-full bg-[#101010] border border-white/15 px-4 py-3.5 text-sm text-[#F8F5EC] placeholder-[#A5A5A5]/50 focus:outline-none focus:border-[#F4D82E] transition-colors resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#E53935]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-4 px-8 bg-[#E53935] text-[#F8F5EC] text-xs font-sans font-semibold uppercase tracking-[0.22em] hover:bg-[#c62828] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isSubmitting ? 'SUBMITTING REQUEST...' : 'BOOK YOUR APPOINTMENT'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
