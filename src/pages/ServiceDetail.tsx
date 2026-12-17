import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Separator } from '@/components/ui/Separator';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import { getServiceBySlug } from '@/lib/queries';
import type { ServiceWithRelations } from '@/types';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [service, setService] = useState<ServiceWithRelations | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    if (!slug) {
      setLoading(false);
      return;
    }
    getServiceBySlug(slug)
      .then((row) => {
        if (mounted) {
          setService(row);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.warn('[ServiceDetail] Using mock data:', err.message);
        if (mounted) {
          setService(MOCK_SERVICES.find((s) => s.slug === slug) || null);
          setLoading(false);
        }
      });
    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <section className="section relative bg-ink">
        <Container className="text-center py-24">
          <div className="flex flex-col items-center gap-4 text-white/60">
            <div className="w-12 h-12 rounded-full border border-white/10 border-t-gold animate-spin"></div>
            <p>Loading service…</p>
          </div>
        </Container>
      </section>
    );
  }

  if (!service) {
    return (
      <section className="section">
        <Container>
          <h1 className="text-white text-2xl">Service not found</h1>
          <Link to="/services">Back to Services</Link>
        </Container>
      </section>
    );
  }

  const packages = service.pricing_packages?.length
    ? service.pricing_packages
    : MOCK_PACKAGES_BY_SLUG[service.slug] ?? [];

  return (
    <section className="section relative bg-ink">
      {/* Hero banner for service */}
      <div
        className="relative h-[300px] md:h-[420px] overflow-hidden"
        style={{
          backgroundImage: `url(${service.cover_image?.file_url || ''})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/60 to-transparent"></div>
        <Container className="relative z-10 h-full flex items-end pb-12">
          <div>
            <span className="text-[0.8rem] font-body font-medium text-gold uppercase tracking-wider">
              {service.category?.name || ''}
            </span>
            <h1 className="font-display text-3xl md:text-5rem font-semibold text-white leading-[1.05] mb-4">
              {service.name}
            </h1>
            <p className="text-white/70 text-lg leading-relaxed max-w-xl">
              {service.short_description || ''}
            </p>
          </div>
        </Container>
      </div>

      <Container>
        <div className="grid lg:grid-cols-12 gap-12 py-16">
          {/* Left column: details & pricing */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="font-display text-2xl font-semibold text-white mb-4">
                About This Service
              </h2>
              <p className="text-white/70 leading-relaxed">
                {service.description || service.short_description || ''} We tailor every
                booking to your event, location and preferences. Select a
                package below to see what's included and send an enquiry.
              </p>
            </div>

            <Separator variant="hair" className="my-10" />

            <div className="space-y-6">
              <h2 className="font-display text-2xl font-semibold text-white mb-4">
                Packages & Pricing
              </h2>
              <p className="text-white/60 text-sm mb-6">
                All prices in Indian Rupees (₹). These are development
                placeholders until approved rates are supplied by the studio.
              </p>
              <div className="space-y-4">
                {packages.map((pkg, i) => (
                  <PricingCard key={i} pkg={pkg} />
                ))}
              </div>
            </div>
          </div>

          {/* Right column: CTA + info */}
          <div className="lg:col-span-5">
            <Card bordered padding="lg" className="sticky top-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-white font-body font-semibold text-lg mb-2">
                    Enquire About {service.name}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-4">
                    Select a package below, then send your enquiry. We'll
                    respond with availability and a confirmed quotation.
                  </p>
                </div>
                {packages.map((pkg) => (
                  <button
                    key={pkg.id || pkg.name}
                    onClick={() => {
                      const url = new URL(
                        '/contact',
                        typeof window !== 'undefined' ? window.location.origin : '',
                      );
                      url.searchParams.set('service', service.name);
                      url.searchParams.set('package', pkg.name);
                      window.location.href = url.toString();
                    }}
                    className={cn(
                      'w-full flex items-center justify-between px-5 py-4 rounded-lg border border-white/10 bg-white/5 text-left transition-colors hover:border-gold/50 hover:bg-white/10',
                    )}
                  >
                    <div>
                      <div className="text-white font-body font-semibold">{pkg.name}</div>
                      <div className="text-[0.8rem] text-white/60">
                        {pkg.priceLabel ?? formatPrice(pkg.price)}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/40" />
                  </button>
                ))}
                <Separator variant="hair" className="my-2" />
                <Button
                  asChild
                  className="w-full bg-gold text-ink hover:bg-white"
                >
                  <Link to="/contact">Send Enquiry</Link>
                </Button>
                <div className="pt-4 border-t border-white/10 space-y-3">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[0.8rem] text-white/50 uppercase tracking-wider">
                        Phone
                      </div>
                      <a href="tel:+91XXXXXXXXXX" className="text-white font-medium">
                        +91 XXXXXXXXXX
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[0.8rem] text-white/50 uppercase tracking-wider">
                        Email
                      </div>
                      <a href="mailto:enquiries@ahladha.example" className="text-white font-medium">
                        enquiries@ahladha.example
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}

function PricingCard({
  pkg,
}: {
  pkg: {
    id?: string;
    name: string;
    priceLabel?: string;
    price?: number | null;
    desc?: string | null;
    popular?: boolean;
    included?: string[];
  };
}) {
  const [selected, setSelected] = React.useState(false);
  return (
    <Card bordered padding="md" className={cn('transition-all duration-300', selected ? 'border-gold bg-white/5' : '')}>
      <div className="flex items-start justify-between mb-3">
        <h4 className="text-white font-body font-semibold">{pkg.name}</h4>
        {pkg.popular && (
          <span className="text-[0.7rem] font-body font-bold text-gold uppercase tracking-wider px-2 py-0.5 rounded border border-gold/30">
            Popular
          </span>
        )}
      </div>
      {pkg.desc && <p className="text-white/60 text-sm leading-relaxed mb-4">{pkg.desc}</p>}
      <div className="mb-4">
        <div className="flex items-baseline gap-2">
          <span className="font-display font-bold text-2xl text-white">
            {pkg.priceLabel ?? formatPrice(pkg.price)}
          </span>
        </div>
        <p className="text-[0.75rem] text-white/50 mt-1">
          {pkg.included?.length ?? 0} inclusions
        </p>
      </div>
      <ul className="space-y-2 mb-6">
        {(pkg.included ?? []).map((f) => (
          <li key={f} className="flex items-start gap-2 text-white/60 text-sm">
            <span className="text-gold mt-0.5">✦</span>
            {f}
          </li>
        ))}
      </ul>
      <button
        onClick={() => setSelected(!selected)}
        className={cn(
          'w-full py-3 rounded-lg text-gold text-sm font-medium transition-colors',
          selected
            ? 'border-gold bg-gold/10 hover:bg-white/5'
            : 'border-white/10 bg-transparent hover:bg-white/5',
        )}
      >
        {selected ? 'Selected' : 'Select Package'}
      </button>
    </Card>
  );
}

function formatPrice(price: number | null | undefined): string {
  if (price == null) return 'Custom quotation';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

const MOCK_SERVICES: ServiceWithRelations[] = [];

const MOCK_PACKAGES_BY_SLUG: Record<string, any[]> = {
  'wedding-photography-videography': [
    {
      id: 'pkg-w-1',
      name: 'Essential',
      priceLabel: '₹85,000',
      desc: 'Full-day coverage with a highlight film and edited gallery.',
      popular: false,
      included: [
        'Full-day photography coverage',
        '3–5 minute highlight film',
        '40–60 edited images',
        'Online gallery access',
      ],
    },
    {
      id: 'pkg-w-2',
      name: 'Cinematic',
      priceLabel: '₹1,25,000',
      desc: 'Full-day coverage with a full-length film and premium gallery.',
      popular: true,
      included: [
        'Full-day photography & videography',
        '8–12 minute cinematic film',
        '80–120 edited images',
        'Second shooter',
        'Online gallery access',
      ],
    },
  ],
  'pre-wedding-shoots': [
    {
      id: 'pkg-pw-1',
      name: 'Half-Day',
      priceLabel: '₹45,000',
      desc: 'One location, 40+ edited images and a highlight film.',
      popular: true,
      included: [
        'Half-day session (4 hours)',
        'One location',
        '40+ edited images',
        '60–90 second highlight film',
      ],
    },
  ],
};
