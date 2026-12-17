import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import {
  Input,
  Textarea,
  Select,
  Checkbox,
} from '@/components/ui/Input';

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const serviceFromUrl = new URLSearchParams(
    typeof window !== 'undefined' ? window.location.search : '',
  ).get('service');
  const packageFromUrl = new URLSearchParams(
    typeof window !== 'undefined' ? window.location.search : '',
  ).get('package');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const form = e.currentTarget as HTMLFormElement;
      const formData = new FormData(form);
      const approximateBudgetRaw = formData.get('approximate_budget');
      const payload = {
        full_name: formData.get('full_name'),
        phone: formData.get('phone'),
        email: formData.get('email') || null,
        shoot_type: formData.get('shoot_type'),
        preferred_date: formData.get('preferred_date') || null,
        event_location: formData.get('event_location') || null,
        selected_package: formData.get('selected_package') || null,
        approximate_budget:
          approximateBudgetRaw && String(approximateBudgetRaw).trim() !== ''
            ? Number(approximateBudgetRaw)
            : null,
        message: formData.get('message') || null,
        privacy_consent: formData.get('privacy_consent') === 'on',
      };

      // Submit to server-side API (Supabase insert + Resend email).
      // Never call Supabase directly from the browser with service-role keys.
      const res = await fetch('/api/enquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await res.json();

      if (!res.ok || !result.ok) {
        throw new Error(result.error || 'Submission failed. Please try again.');
      }

      setSubmitted(true);
    } catch (err) {
      console.error('[Contact] Submission failed', err);
      // Surface a user-friendly error
      const el = document.getElementById('contact-error');
      if (el) {
        el.textContent = err instanceof Error ? err.message : 'Submission failed.';
        el.classList.remove('hidden');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section className="section">
        <Container>
          <div className="max-w-lg mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-gold/10 text-gold flex items-center justify-center mx-auto mb-6">
              <Send className="w-8 h-8" />
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-white mb-4">
              Thank you
            </h2>
            <p className="text-white/60 text-lg mb-10 leading-relaxed">
              Your enquiry has been received. We'll get back to you shortly
              with availability and a personalised quotation.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild>
                <Link to="/">Return Home</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/services">Explore Services</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="section">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <span className="text-[0.85rem] font-body font-medium text-gold uppercase tracking-wider">
              Get in Touch
            </span>
            <h2 className="font-display text-2xl md:text-3.5rem font-semibold text-white mb-6">
              Book Your Shoot
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-10">
              Tell us about your event, preferred date and budget. We respond
              to every enquiry personally, usually within one business day.
            </p>

            <div className="space-y-6">
              {CONTACT_ITEMS.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-gold mt-0.5">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-body font-medium">{item.label}</h4>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-white text-sm font-medium transition-colors hover:text-gold"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-white text-sm">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 border-t border-white/10 pt-8">
              <h3 className="text-white font-body font-medium mb-4">Follow Us</h3>
              <div className="flex gap-3">
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold transition-all"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path>
                    <line x1="17.5" y1="17.5" x2="17.51" y2="17.5"></line>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div>
            <form
              onSubmit={handleSubmit}
              className="space-y-5"
              noValidate
              aria-label="Enquiry form"
            >
              <div
                id="contact-error"
                className="hidden mb-4 p-4 rounded-lg border border-red/50 bg-red/10 text-red/90 text-sm"
              ></div>
              <div className="grid md:grid-cols-2 gap-5">
                <Input
                  label="Full Name"
                  name="full_name"
                  placeholder="e.g. Priya Sharma"
                  required
                  defaultValue=""
                />
                <Input
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="+91 XXXXXXXXXX"
                  required
                />
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                />
                <Select
                  label="Shoot Type"
                  name="shoot_type"
                  defaultValue={serviceFromUrl || 'wedding'}
                  options={SHOOT_TYPES}
                />
              </div>
              <Input
                label="Preferred Date"
                name="preferred_date"
                type="date"
              />
              <Input
                label="Event Location"
                name="event_location"
                placeholder="Venue / city"
              />
              <Select
                label="Selected Package (optional)"
                name="selected_package"
                defaultValue={packageFromUrl || ''}
                options={[
                  { value: '', label: 'None selected' },
                  { value: 'Wedding Collection', label: 'Wedding Collection' },
                  { value: 'Pre-Wedding Shoot', label: 'Pre-Wedding Shoot' },
                  { value: 'Corporate Package', label: 'Corporate Package' },
                ]}
              />
              <Input
                label="Approximate Budget (₹)"
                name="approximate_budget"
                type="number"
                placeholder="e.g. 100000"
              />
              <Textarea
                label="Message"
                name="message"
                placeholder="Tell us about your event and what you're looking for..."
                rows={5}
              />
              <Checkbox
                name="privacy_consent"
                label={
                  <span className="text-white/90">
                    I consent to Ahladha Productions storing my details to respond to this enquiry.
                  </span>
                }
              />
              <Button type="submit" isLoading={submitting} className="w-full">
                Send Enquiry <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <p className="text-xs font-body text-white/50 text-center">
                No payment is required at this stage. This is an enquiry only.
              </p>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}

const CONTACT_ITEMS = [
  {
    label: 'Phone',
    value: '+91 XXXXXXXXXX',
    icon: Phone,
    href: 'tel:+91XXXXXXXXXX',
  },
  {
    label: 'Email',
    value: 'enquiries@ahladha.example',
    icon: Mail,
    href: 'mailto:enquiries@ahladha.example',
  },
  {
    label: 'Location',
    value: 'India (Pan India travel)',
    icon: MapPin,
  },
];

const SHOOT_TYPES = [
  { value: 'wedding', label: 'Wedding' },
  { value: 'pre_wedding', label: 'Pre-Wedding' },
  { value: 'birthday', label: 'Birthday & Celebrations' },
  { value: 'corporate', label: 'Corporate' },
  { value: 'product', label: 'Product' },
  { value: 'maternity', label: 'Maternity' },
  { value: 'traditional', label: 'Traditional & Candid' },
  { value: 'drone', label: 'Drone Coverage' },
  { value: 'other', label: 'Other' },
];
