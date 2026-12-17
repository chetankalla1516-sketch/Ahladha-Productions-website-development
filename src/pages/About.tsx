import { Link } from 'react-router-dom';
import { Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';

export default function About() {
  return (
    <div className="relative bg-ink">
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 to-ink/90"></div>
        <Container className="relative z-10 text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/10 text-gold text-[0.8rem] font-body font-medium uppercase tracking-wider mb-4">
            About Us
          </span>
          <h1 className="font-display text-[3.5rem] md:text-[4.5rem] font-semibold text-white leading-[1.1] mb-6">
            Our Story
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Ahladha Productions is a photography and videography studio built
            on the belief that every moment deserves to be remembered with
            elegance and honesty.
          </p>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div>
                <span className="text-[0.85rem] font-body font-medium text-gold uppercase tracking-wider">
                  Studio Introduction
                </span>
                <h2 className="font-display text-2xl md:text-3xl font-semibold text-white mt-3 mb-6">
                  A boutique studio for cinematic stories
                </h2>
                <p className="text-white/70 leading-relaxed">
                  Ahladha Productions works with couples, families, brands and
                  individuals to create photography and film that feels
                  personal, timeless and emotionally honest. We focus on
                  candid moments, natural light and considered composition.
                </p>
                <p className="text-white/70 leading-relaxed mt-4">
                  Our approach is quiet and observational. We prefer to document
                  events as they unfold, stepping in only to guide when it
                  serves the image.
                </p>
              </div>
              <div className="pl-4 border-l border-white/10 space-y-6">
                <div>
                  <h3 className="text-white font-body font-medium mb-2">Our Philosophy</h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    We photograph people, not poses. The best images are the
                    ones you don't see being taken — a glance, a laugh, a quiet
                    moment between two people.
                  </p>
                </div>
                <div>
                  <h3 className="text-white font-body font-medium mb-2">Working Approach</h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    From your first enquiry to final delivery, we keep the
                    process simple and transparent. Pricing is displayed
                    upfront, and every package includes clearly listed
                    deliverables.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div
                className="relative overflow-hidden rounded-2xl border border-white/10 shadow-premium"
                style={{ aspectRatio: 4 / 5 }}
              >
                <div
                  className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516035069371-29a1b2440326?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-white font-display text-xl font-semibold">Behind the lens</h3>
                  <p className="text-white/70 text-sm mt-1">Candid moments, captured with care.</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="section bg-charcoal/30">
        <Container>
          <div className="section-head text-center">
            <span className="section-kicker">Studio Values</span>
            <h2 className="section-title">What Guides Us</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {VALUES.map((v) => (
              <ValueCard key={v.label} {...v} />
            ))}
          </div>
        </Container>
      </section>

      {/* Locations */}
      <section className="section">
        <Container>
          <div className="section-head text-center">
            <span className="section-kicker">Service Locations</span>
            <h2 className="section-title">Where We Work</h2>
            <p className="section-desc">
              Based in India, we travel across the country for weddings,
              celebrations and commercial assignments. Enquire about travel
              availability for your location.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {LOCATIONS.map((loc) => (
              <LocationCard key={loc} location={loc} />
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526535721210-f9216d714635?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-30"></div>
        <div className="absolute inset-0 bg-ink/85"></div>
        <Container className="relative z-10">
          <div className="max-w-2xl mx-auto text-center py-20">
            <h2 className="font-display text-3xl md:text-4rem font-semibold text-white leading-[1.1] mb-6">
              Start your story with us
            </h2>
            <p className="text-white/70 text-lg mb-10">
              Tell us about your event. We'll respond with details and
              availability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg">Book a Shoot</Button>
              </Link>
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold text-ink font-medium px-8 py-4 rounded-full hover:bg-white transition-colors"
              >
                <Phone className="w-4 h-4 mr-2" /> WhatsApp
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

function ValueCard({ label, desc }: { label: string; desc: string }) {
  return (
    <Card padding="md" bordered hover>
      <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center mb-5">
        <span className="text-sm font-bold">✦</span>
      </div>
      <h4 className="text-white font-body font-medium mb-3">{label}</h4>
      <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
    </Card>
  );
}

function LocationCard({ location }: { location: string }) {
  return (
    <Card bordered padding="md">
      <MapPin className="w-5 h-5 text-gold mb-3" />
      <h4 className="text-white font-body font-medium">{location}</h4>
      <p className="text-white/60 text-sm">
        Available for bookings and travel coverage.
      </p>
    </Card>
  );
}

const VALUES = [
  {
    label: 'Emotional honesty',
    desc: 'We prioritise real moments over staged poses, so your images feel like you.',
  },
  {
    label: 'Transparent pricing',
    desc: 'All packages and prices are displayed upfront — no surprises, no hidden costs.',
  },
  {
    label: 'Considered craft',
    desc: 'Every image is individually edited for colour, mood and timelessness.',
  },
];

const LOCATIONS = ['Delhi NCR', 'Jaipur', 'Udaipur', 'Mumbai', 'Goa', 'Pan India'];
