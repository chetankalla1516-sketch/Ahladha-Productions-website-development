import { Link } from 'react-router-dom';
import { ArrowRight, Play, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Separator } from '@/components/ui/Separator';
import { Card, CardMedia } from '@/components/ui/Card';

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-ink">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-charcoal">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 60% 40% at 30% 20%, rgba(198,165,107,0.10), transparent 40%), radial-gradient(ellipse 50% 50% at 80% 80%, rgba(153,148,139,0.08), transparent 40%)',
          }}
        />
        <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1516035069371-29a1b2440326?q=80&w=2048&auto=format&fit=crop')] bg-cover bg-center opacity-45"></div>
        <div className="absolute inset-0 z-10 bg-ink/55"></div>

        <Container className="relative z-20 flex flex-col items-center text-center px-6 py-20">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/10 text-gold text-[0.8rem] font-body font-medium uppercase tracking-wider mb-6">
            Now Booking
          </span>
          <h1 className="font-display text-[4.5rem] md:text-[5.5rem] font-semibold text-white leading-[1.02] tracking-tight mb-6">
            Stories told in <br />
            <span className="text-gold italic">light & emotion.</span>
          </h1>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-body">
            Ahladha Productions is a premium photography and videography
            studio. Cinematic weddings, intimate celebrations, bold brands —
            captured with elegance and delivered with care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/portfolio"
              className="bg-gold text-ink font-medium px-8 py-4 rounded-full font-body hover:bg-white transition-colors"
            >
              Explore Portfolio <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Button variant="ghost" size="lg" asChild>
              <a href="/contact">Enquire Now</a>
            </Button>
          </div>
        </Container>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce text-white/60 text-xs font-body uppercase tracking-widest">
          scroll
        </div>
      </section>

      {/* Featured Portfolio */}
      <section className="section relative">
        <Container>
          <div className="section-head">
            <span className="section-kicker">Featured Work</span>
            <h2 className="section-title">Recent Projects</h2>
            <p className="section-desc">
              A curated selection of recent photography and videography
              commissions. Each project is shot with intention and edited for
              emotion.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <FeaturedCard key={i} index={i} />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link to="/portfolio" className="text-gold font-medium flex items-center gap-2 hover:underline-offset-2 hover:underline">
              View all projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Services Overview */}
      <section className="section bg-charcoal/30 relative">
        <div
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526535721210-f9216d714635?q=80&w=2048&auto=format&fit=crop')] bg-cover bg-center opacity-20"
        />
        <Container className="relative z-10">
          <div className="section-head text-center">
            <span className="section-kicker">Our Services</span>
            <h2 className="section-title">Services We Offer</h2>
            <p className="section-desc">
              Nine dedicated services, each with transparent pricing and
              tailored packages. Select a service to explore its details and
              enquire.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {SERVICES.slice(0, 6).map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/services" className="text-gold font-medium flex items-center gap-2 inline-block hover:underline-offset-2 hover:underline">
              All services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="section">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-kicker">Why Ahladha</span>
              <h2 className="section-title text-left">Approach & Excellence</h2>
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                We believe photography is more than documentation — it's
                emotional storytelling. Every frame is composed with care,
                every moment treated as if it were our own.
              </p>
              <ul className="space-y-5">
                {WHY_CHOOSE.map((item) => (
                  <li key={item.label} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-gold/10 text-gold flex shrink-0 items-center justify-center mt-0.5">
                      <span className="text-sm font-bold">{item.icon}</span>
                    </div>
                    <div>
                      <h4 className="text-white font-body font-medium">{item.label}</h4>
                      <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div
                className="relative overflow-hidden rounded-xl border border-white/10 shadow-premium"
                style={{ aspectRatio: 1 }}
              >
                <div
                  className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534447773710-a50714a022c7?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center scale-105 transition-transform duration-700 group-hover:scale-100"
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent"></div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Pricing Highlights */}
      <section className="section relative">
        <Container>
          <div className="section-head text-center">
            <span className="section-kicker">Transparent Pricing</span>
            <h2 className="section-title">Investment</h2>
            <p className="section-desc">
              All prices are displayed in Indian Rupees (₹) and managed
              dynamically. Select a package to enquire — no payments are
              processed online.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PRICING_HIGHLIGHTS.map((p) => (
              <PricingHighlight key={p.name} {...p} />
            ))}
          </div>
          <Separator className="my-12" variant="gold" />
          <div className="text-center">
            <p className="text-white/60 text-sm mb-6">
              Prices shown are development placeholders until approved rates are
              supplied by the studio.
            </p>
            <Link to="/services" className="inline-flex items-center gap-2 text-gold font-medium hover:underline-offset-2 hover:underline">
              View all packages <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Contact CTA */}
      <section className="section relative overflow-hidden">
        <div
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=2048&auto=format&fit=crop')] bg-cover bg-center opacity-30"
        />
        <div className="absolute inset-0 bg-ink/80"></div>
        <Container className="relative z-10">
          <div className="max-w-2xl mx-auto text-center py-20">
            <h2 className="font-display text-3xl md:text-4.5rem font-semibold text-white leading-[1.1] mb-6">
              Ready to book your shoot?
            </h2>
            <p className="text-white/70 text-lg mb-10">
              Tell us about your event, preferred date and budget. We'll respond
              with a personalised quotation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <a href="/contact">Enquire Now</a>
              </Button>
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-ink font-medium px-8 py-4 rounded-full hover:bg-gold transition-colors"
              >
                <Play className="w-4 h-4 mr-2" /> WhatsApp
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

function FeaturedCard({ index }: { index: number }) {
  const images = [
    'https://images.unsplash.com/photo-1534746310562-dbe5d7828694?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1532266993764-22e33f4d8f5e?q=80&w=1000&auto=format&fit=crop',
  ];
  const titles = ['Wedding at Udaipur', 'Pre-Wedding, Jaipur', 'Corporate Branding'];
  return (
    <Card hover bordered padding="none" className="group">
      <CardMedia
        src={images[index - 1]}
        alt={titles[index - 1]}
        ratio={4 / 5}
        className="group-hover:scale-105 transition-transform duration-700"
      />
      <div className="p-6">
        <h3 className="text-white font-body font-medium text-lg mb-2">{titles[index - 1]}</h3>
        <p className="text-white/60 text-sm">
          Cinematic coverage crafted with emotion and precision.
        </p>
      </div>
      <Separator variant="hair" className="my-0" />
      <Link
        to="/portfolio"
        className="block p-6 text-gold text-sm font-medium flex items-center justify-between hover:bg-white/5 transition-colors"
      >
        <span>View project</span>
        <ChevronRight className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-opacity" />
      </Link>
    </Card>
  );
}

function ServiceCard({ service }: { service: (typeof SERVICES)[number] }) {
  return (
    <Card hover bordered padding="sm" className="flex flex-col">
      <div className="mb-4">
        <span className="text-[0.75rem] font-body font-medium text-gold uppercase tracking-wider">
          {service.category}
        </span>
      </div>
      <h3 className="text-white font-body font-semibold text-lg mb-2">{service.name}</h3>
      <p className="text-white/60 text-sm leading-relaxed mb-4 flex-1">
        {service.shortDesc}
      </p>
      <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between">
        <span className="text-gold font-body font-semibold text-sm">
          From ₹{service.price.toLocaleString('en-IN')}
        </span>
        <Link to={`/services/${service.slug}`} className="text-white/70 text-xs font-medium hover:text-gold underline-offset-2">
          Details
        </Link>
      </div>
    </Card>
  );
}

function PricingHighlight({
  name,
  price,
  desc,
}: {
  name: string;
  price: string;
  desc: string;
}) {
  return (
    <Card hover bordered padding="md" className="flex flex-col">
      <h3 className="text-white font-body font-semibold text-lg mb-2">{name}</h3>
      <p className="text-white/60 text-sm leading-relaxed mb-6 flex-1">{desc}</p>
      <div className="mt-auto pt-4 border-t border-white/10">
        <div className="text-2xl font-display font-bold text-white">{price}</div>
        <p className="text-white/50 text-[0.8rem] mt-1">Starting price · ₹ INR</p>
      </div>
    </Card>
  );
}

const SERVICES = [
  {
    slug: 'wedding-photography-videography',
    name: 'Wedding Photography & Videography',
    category: 'Wedding',
    shortDesc: 'Full-day cinematic coverage of your wedding celebrations.',
    price: 85000,
  },
  {
    slug: 'pre-wedding-shoots',
    name: 'Pre-Wedding Shoots',
    category: 'Pre-Wedding',
    shortDesc: 'Romantic, editorial pre-wedding sessions at iconic locations.',
    price: 45000,
  },
  {
    slug: 'birthday-celebrations',
    name: 'Birthday & Celebrations',
    category: 'Celebration',
    shortDesc: 'Vibrant coverage of birthdays, anniversaries and milestones.',
    price: 25000,
  },
  {
    slug: 'corporate-shoots',
    name: 'Corporate Shoots',
    category: 'Corporate',
    shortDesc: 'Professional headshots, events and brand photography.',
    price: 35000,
  },
  {
    slug: 'product-photography-video',
    name: 'Product Photography & Video',
    category: 'Product',
    shortDesc: 'Studio product shots and short-form video for e-commerce.',
    price: 30000,
  },
  {
    slug: 'maternity-shoots',
    name: 'Maternity Shoots',
    category: 'Maternity',
    shortDesc: 'Tender, artistic maternity portraits in studio or outdoors.',
    price: 30000,
  },
];

const WHY_CHOOSE = [
  { label: 'Cinematic eye', icon: '✦', desc: 'Every frame composed with editorial intent and emotional clarity.' },
  { label: 'Transparent pricing', icon: '✦', desc: 'All packages and prices displayed upfront — no hidden costs.' },
  { label: 'Personalised service', icon: '✦', desc: 'From enquiry to delivery, you work directly with our team.' },
];

const PRICING_HIGHLIGHTS = [
  {
    name: 'Wedding Collection',
    price: '₹85,000',
    desc: 'Full-day coverage, cinematic film, edited gallery and online proofing.',
  },
  {
    name: 'Pre-Wedding Shoot',
    price: '₹45,000',
    desc: 'Half-day session at one location, 40+ edited images and a highlight film.',
  },
  {
    name: 'Corporate Package',
    price: '₹35,000',
    desc: 'Brand portraits, event coverage and deliverables in 7 working days.',
  },
];
