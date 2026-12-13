import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import {
  CheckCircle2,
  Instagram,
  MapPin,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioContent';
import { useStudio } from '../context/StudioContext';

function StudioLocationMap({
  latitude,
  longitude,
  googleMapsUrl,
}: {
  latitude: number;
  longitude: number;
  googleMapsUrl: string;
}) {
  const apiStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  if (
    apiStatus === APILoadingStatus.FAILED ||
    apiStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="h-[380px] w-full bg-[#101010] border border-white/10 flex flex-col items-center justify-center p-8 text-center">
        <MapPin className="w-8 h-8 text-[#E53935] mb-3" />
        <p className="font-serif text-2xl text-[#F4D82E] mb-2">
          {STUDIO_CONTACT.businessName}
        </p>
        <p className="text-sm text-[#A5A5A5] max-w-sm mb-5">
          {STUDIO_CONTACT.address}
        </p>
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E53935] text-[#F8F5EC] text-xs font-sans uppercase tracking-[0.18em]"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>OPEN IN GOOGLE MAPS</span>
        </a>
      </div>
    );
  }

  const position = { lat: latitude, lng: longitude };

  return (
    <div className="h-[380px] sm:h-[420px] w-full border border-white/15 overflow-hidden bg-[#101010]">
      <GoogleMap
        defaultCenter={position}
        center={position}
        defaultZoom={15}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={position}
          title={STUDIO_CONTACT.businessName}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin
            background="#E53935"
            borderColor="#F4D82E"
            glyphColor="#F8F5EC"
            scale={1.2}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-[#101010]">
              <p className="font-semibold text-sm mb-1">
                {STUDIO_CONTACT.businessName}
              </p>
              <p className="text-xs text-neutral-700 mb-2">
                {STUDIO_CONTACT.address}
              </p>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#E53935] underline"
              >
                Get Directions
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function ContactSection({ mapsQuotaExceeded }: { mapsQuotaExceeded: boolean }) {
  const { studioSettings, createEnquiry } = useStudio();
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [enquiryId, setEnquiryId] = useState<string | null>(null);

  const validateEnquiry = (): boolean => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (contact.trim().length < 5) {
      next.contact = 'Enter a valid phone number or email.';
    }
    if (subject.trim().length < 2) {
      next.subject = 'Please specify a subject or vehicle model.';
    }
    if (message.trim().length < 5) {
      next.message = 'Please enter your enquiry message (min 5 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setEnquiryId(null);

    if (!validateEnquiry()) return;

    setIsSubmitting(true);
    try {
      const id = await createEnquiry({ name, contact, subject, message });
      setEnquiryId(id);
      setName('');
      setContact('');
      setSubject('');
      setMessage('');
      setErrors({});
    } catch {
      setSubmitError(
        'Could not send your enquiry right now. Please call us directly on 81462 94965.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#1C1C1C] py-24 sm:py-32 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-xs font-sans font-medium uppercase tracking-[0.28em] text-[#E53935] mb-4">
            CONTACT &amp; LOCATION
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#F4D82E]">
            “VISIT <span className="italic text-[#F8F5EC]">CARZILLA.”</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Studio Details + Interactive Google Map */}
          <div className="lg:col-span-7 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pb-8 border-b border-white/10">
              <div>
                <p className="text-xs font-sans uppercase tracking-[0.22em] text-[#A5A5A5] mb-2">
                  STUDIO ADDRESS
                </p>
                <p className="font-serif text-2xl text-[#F8F5EC] mb-1">
                  {STUDIO_CONTACT.businessName}
                </p>
                <p className="text-sm text-[#A5A5A5] leading-relaxed">
                  {STUDIO_CONTACT.address}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs font-sans uppercase tracking-[0.22em] text-[#A5A5A5] mb-1.5">
                    TELEPHONE
                  </p>
                  <a
                    href={STUDIO_CONTACT.phoneHref}
                    className="inline-flex items-center gap-2 font-serif text-2xl text-[#F4D82E] hover:text-[#F8F5EC] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#E53935]" aria-hidden="true" />
                    <span>{STUDIO_CONTACT.phoneDisplay}</span>
                  </a>
                </div>

                <div>
                  <p className="text-xs font-sans uppercase tracking-[0.22em] text-[#A5A5A5] mb-1.5">
                    INSTAGRAM
                  </p>
                  <a
                    href={STUDIO_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[#F8F5EC] hover:text-[#F4D82E] transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#E53935]" aria-hidden="true" />
                    <span>{STUDIO_CONTACT.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Google Map */}
            {mapsApiKey && !mapsQuotaExceeded ? (
              <StudioLocationMap
                latitude={studioSettings.latitude}
                longitude={studioSettings.longitude}
                googleMapsUrl={studioSettings.googleMapsUrl}
              />
            ) : (
              <div className="h-[340px] w-full bg-[#101010] border border-white/15 flex flex-col items-center justify-center p-8 text-center">
                <MapPin className="w-8 h-8 text-[#E53935] mb-3" />
                <p className="font-serif text-2xl text-[#F4D82E] mb-2">
                  {STUDIO_CONTACT.businessName}
                </p>
                <p className="text-sm text-[#A5A5A5] max-w-md mb-6">
                  {STUDIO_CONTACT.address}
                </p>
                <a
                  href={studioSettings.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#E53935] text-[#F8F5EC] text-xs font-sans uppercase tracking-[0.2em]"
                >
                  <Navigation className="w-4 h-4" />
                  <span>GET DIRECTIONS</span>
                </a>
              </div>
            )}

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={studioSettings.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#E53935] text-[#F8F5EC] text-xs font-sans font-semibold uppercase tracking-[0.2em] hover:bg-[#c62828] transition-colors"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>GET DIRECTIONS</span>
              </a>

              <a
                href={STUDIO_CONTACT.phoneHref}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#F4D82E]/70 text-[#F4D82E] text-xs font-sans font-semibold uppercase tracking-[0.2em] hover:bg-[#F4D82E] hover:text-[#101010] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>CALL {STUDIO_CONTACT.phoneDisplay}</span>
              </a>

              <a
                href={STUDIO_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-white/20 text-[#F8F5EC] text-xs font-sans font-semibold uppercase tracking-[0.2em] hover:border-[#F4D82E] hover:text-[#F4D82E] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>INSTAGRAM</span>
              </a>
            </div>
          </div>

          {/* Right: Contact Enquiry Form */}
          <div className="lg:col-span-5 bg-[#101010] border border-white/10 p-6 sm:p-9">
            <p className="text-xs font-sans uppercase tracking-[0.24em] text-[#E53935] mb-2">
              STUDIO ENQUIRY
            </p>
            <h3 className="font-serif text-3xl text-[#F4D82E] mb-3">
              Send a Direct Enquiry
            </h3>
            <p className="text-sm text-[#A5A5A5] mb-7 leading-relaxed">
              Have a question about Ceramic Coating, PPF coverage, or tailored
              detailing care for your vehicle? Write to us directly.
            </p>

            {enquiryId && (
              <div
                role="status"
                className="mb-6 p-4 border border-[#F4D82E]/50 bg-[#1C1C1C]"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#F4D82E] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#F8F5EC] leading-relaxed">
                    Enquiry saved (Ref:{' '}
                    <span className="font-mono text-[#F4D82E]">{enquiryId}</span>
                    ). Our Doraha studio team will get back to you shortly.
                  </p>
                </div>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mb-6 p-4 border border-[#E53935]/60 bg-[#E53935]/10 text-xs text-[#F8F5EC]"
              >
                {submitError}
              </div>
            )}

            <form onSubmit={handleEnquirySubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-xs font-sans uppercase tracking-[0.18em] text-[#A5A5A5] mb-2"
                >
                  Your Name *
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full bg-[#1C1C1C] border border-white/15 px-4 py-3 text-sm text-[#F8F5EC] placeholder-[#A5A5A5]/50 focus:outline-none focus:border-[#F4D82E]"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-[#E53935]">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-contact"
                  className="block text-xs font-sans uppercase tracking-[0.18em] text-[#A5A5A5] mb-2"
                >
                  Phone or Email *
                </label>
                <input
                  id="enquiry-contact"
                  type="text"
                  maxLength={120}
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Mobile number or email"
                  className="w-full bg-[#1C1C1C] border border-white/15 px-4 py-3 text-sm text-[#F8F5EC] placeholder-[#A5A5A5]/50 focus:outline-none focus:border-[#F4D82E]"
                />
                {errors.contact && (
                  <p className="mt-1 text-xs text-[#E53935]">
                    {errors.contact}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-subject"
                  className="block text-xs font-sans uppercase tracking-[0.18em] text-[#A5A5A5] mb-2"
                >
                  Subject / Vehicle *
                </label>
                <input
                  id="enquiry-subject"
                  type="text"
                  maxLength={120}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. PPF Enquiry for Mercedes C-Class"
                  className="w-full bg-[#1C1C1C] border border-white/15 px-4 py-3 text-sm text-[#F8F5EC] placeholder-[#A5A5A5]/50 focus:outline-none focus:border-[#F4D82E]"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-[#E53935]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-xs font-sans uppercase tracking-[0.18em] text-[#A5A5A5] mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="enquiry-message"
                  rows={4}
                  maxLength={1500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we assist you?"
                  className="w-full bg-[#1C1C1C] border border-white/15 px-4 py-3 text-sm text-[#F8F5EC] placeholder-[#A5A5A5]/50 focus:outline-none focus:border-[#F4D82E] resize-y"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#E53935]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 bg-[#E53935] text-[#F8F5EC] text-xs font-sans font-semibold uppercase tracking-[0.2em] hover:bg-[#c62828] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isSubmitting ? 'SENDING...' : 'SEND ENQUIRY'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
