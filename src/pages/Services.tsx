import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Separator } from '@/components/ui/Separator';
import { Card, CardMedia } from '@/components/ui/Card';
import { formatINR } from '@/lib/utils';
import { getServices } from '@/lib/queries';

export default function Services() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getServices()
      .then((rows) => {
        if (mounted) setServices(rows);
      })
      .catch((err) => {
        console.warn('[Services] Using mock data (Supabase not configured):', err.message);
        if (mounted) setServices(MOCK_SERVICES);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <section className="section relative bg-ink">
        <Container className="text-center py-24">
          <div className="flex flex-col items-center gap-4 text-white/60">
            <div className="w-12 h-12 rounded-full border border-white/10 border-t-gold animate-spin"></div>
            <p>Loading services…</p>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <div className="relative bg-ink">
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526535721210-f9216d714635?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 to-ink/90"></div>
        <Container className="relative z-10 text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/10 text-gold text-[0.8rem] font-body font-medium uppercase tracking-wider mb-4">
            Our Services
          </span>
          <h1 className="font-display text-[3.5rem] md:text-[4.5rem] font-semibold text-white leading-[1.1] mb-6">
            Services
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Nine dedicated services, each with transparent pricing and
            tailored packages. Select a service to explore details, view
            related work, and send an enquiry.
          </p>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id || service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing note */}
      <section className="section relative">
        <Container>
          <div className="max-w-2xl mx-auto text-center py-20">
            <h2 className="font-display text-3xl md:text-4rem font-semibold text-white leading-[1.1] mb-6">
              Transparent Pricing in ₹
            </h2>
            <p className="text-white/70 text-lg mb-10 leading-relaxed">
              Every price shown is managed dynamically and displayed in Indian
              Rupees. Select a package to open the enquiry form — no payments
              are processed online.
            </p>
            <Separator variant="gold" className="mx-auto my-10 w-[60px]" />
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">View All Packages</Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/contact">Enquire Now</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

function ServiceCard({ service }: { service: any }) {
  return (
    <Card hover bordered padding="none" className="group overflow-hidden flex flex-col">
      <CardMedia
        src={service.cover_image?.file_url || service.image}
        alt={service.name}
        ratio={4 / 5}
        className="group-hover:scale-105 transition-transform duration-700"
      />
      <div className="p-7">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[0.75rem] font-body font-medium text-gold uppercase tracking-wider">
            {service.category?.name || service.category}
          </span>
        </div>
        <Link
          to={`/services/${service.slug}`}
          className="block mb-3"
        >
          <h3 className="text-white font-body font-semibold text-xl mb-2">
            {service.name}
          </h3>
          <p className="text-white/60 text-sm leading-relaxed line-clamp-2">
            {service.short_description || service.shortDesc}
          </p>
        </Link>
        <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between">
          <div className="text-2xl font-display font-bold text-white">
            {service.starting_price != null ? formatINR(service.starting_price) : 'On enquiry'}
          </div>
          <Link
            to={`/services/${service.slug}`}
            className="text-white/70 text-xs font-medium hover:text-gold underline-offset-2"
          >
            Details <ArrowRight className="ml-1 w-3 h-3" />
          </Link>
        </div>
      </div>
    </Card>
  );
}

const MOCK_SERVICES = [
  {
    id: 'mock-1',
    slug: 'wedding-photography-videography',
    name: 'Wedding Photography & Videography',
    category: { name: 'Wedding' },
    shortDesc:
      'Full-day cinematic coverage of your wedding celebrations, from getting ready to the reception.',
    startingPrice: 85000,
    image:
      'https://images.unsplash.com/photo-1534746310562-dbe5d7828694?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'mock-2',
    slug: 'pre-wedding-shoots',
    name: 'Pre-Wedding Shoots',
    category: { name: 'Pre-Wedding' },
    shortDesc:
      'Romantic, editorial pre-wedding sessions at iconic locations, crafted around your story.',
    startingPrice: 45000,
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'mock-3',
    slug: 'birthday-celebrations',
    name: 'Birthday & Celebrations',
    category: { name: 'Celebration' },
    shortDesc:
      'Vibrant coverage of birthdays, anniversaries and milestone celebrations.',
    startingPrice: 25000,
    image:
      'https://images.unsplash.com/photo-1532266993764-22e33f4d8f5e?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'mock-4',
    slug: 'corporate-shoots',
    name: 'Corporate Shoots',
    category: { name: 'Corporate' },
    shortDesc:
      'Professional headshots, team photography, events and brand imagery.',
    startingPrice: 35000,
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'mock-5',
    slug: 'product-photography-video',
    name: 'Product Photography & Video',
    category: { name: 'Product' },
    shortDesc:
      'Studio product shots and short-form video for e-commerce and brands.',
    startingPrice: 30000,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'mock-6',
    slug: 'half-saree-traditional-functions',
    name: 'Half-Saree / Traditional Functions',
    category: { name: 'Traditional' },
    shortDesc:
      'Candid and formal coverage of half-saree ceremonies and traditional functions.',
    startingPrice: 30000,
    image:
      'https://images.unsplash.com/photo-1534447773710-a50714a022c7?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'mock-7',
    slug: 'maternity-shoots',
    name: 'Maternity Shoots',
    category: { name: 'Maternity' },
    shortDesc:
      'Tender, artistic maternity portraits in studio or natural locations.',
    startingPrice: 30000,
    image:
      'https://images.unsplash.com/photo-1529656366794-b909048748f1?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'mock-8',
    slug: 'traditional-candid-photography',
    name: 'Traditional & Candid Photography',
    category: { name: 'Traditional' },
    shortDesc:
      'Documentary-style candid coverage of cultural and family events.',
    startingPrice: 35000,
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b2440326?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'mock-9',
    slug: 'drone-coverage',
    name: 'Drone Coverage',
    category: { name: 'Drone' },
    shortDesc:
      'Aerial photography and videography for events, venues and landscapes.',
    startingPrice: 40000,
    image:
      'https://images.unsplash.com/photo-1436491865342-7a0478603d09?q=80&w=1000&auto=format&fit=crop',
  },
];
