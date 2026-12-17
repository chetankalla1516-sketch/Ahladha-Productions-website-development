import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { Mail, Phone, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Separator } from '@/components/ui/Separator';
import { Card, CardMedia } from '@/components/ui/Card';
import { formatDate } from '@/lib/utils';

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();

  const project = MOCK_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="section">
        <Container>
          <h1 className="text-white text-2xl">Project not found</h1>
          <Link to="/portfolio">Back to Portfolio</Link>
        </Container>
      </section>
    );
  }

  const related = MOCK_PROJECTS.filter(
    (p) => p.category_key === project.category_key && p.id !== project.id,
  ).slice(0, 3);

  return (
    <section className="section relative bg-ink">
      {/* Cover */}
      <div
        className="relative h-[60vh] min-h-[500px] overflow-hidden"
        style={{
          backgroundImage: `url(${project.cover})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent"></div>
        <Container className="relative z-10 h-full flex items-end pb-16">
          <div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-white/60 text-sm hover:text-gold transition-colors mb-4"
            >
              <ChevronLeft className="w-4 h-4" /> Back to Portfolio
            </Link>
            <span className="text-[0.8rem] font-body font-medium text-gold uppercase tracking-wider">
              {project.category}
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-semibold text-white leading-[1.05] mb-4">
              {project.title}
            </h1>
            <div className="flex items-center gap-4 text-white/60 text-sm">
              {project.location && (
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
                  {project.location}
                </span>
              )}
              {project.date && (
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
                  {formatDate(project.date)}
                </span>
              )}
            </div>
          </div>
        </Container>
      </div>

      <Container>
        <div className="grid lg:grid-cols-12 gap-12 py-16">
          {/* Main gallery column */}
          <div className="lg:col-span-8">
            <div className="relative aspect-video rounded-2xl border border-white/10 overflow-hidden mb-8 bg-charcoal/40">
              <div
                className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516035069371-29a1b2440326?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center"
              />
              <button className="absolute left-6 top-6 w-10 h-10 rounded-full bg-ink/60 backdrop-blur flex items-center justify-center text-white hover:bg-gold hover:text-ink transition-colors z-20" aria-lightbox>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </button>
            </div>

            <div className="prose-wartime text-white/70 leading-relaxed mb-10">
              <p>
                {project.description} This gallery presents a curated selection
                from the shoot. Each image is edited for colour, mood and
                timelessness.
              </p>
            </div>

            <Separator variant="hair" className="my-12" />

            <h2 className="font-display text-2xl font-semibold text-white mb-6">
              Related Projects
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((p) => (
                <RelatedCard key={p.id} project={p} />
              ))}
            </div>
          </div>

          {/* Sidebar: details + enquiry */}
          <div className="lg:col-span-4">
            <Card bordered padding="lg" className="sticky top-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-white font-body font-semibold text-lg mb-2">
                    Enquire About This Project
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-4">
                    Interested in a similar shoot? Tell us your date, venue
                    and budget, and we’ll respond with availability.
                  </p>
                </div>
                <Button
                  asChild
                  className="w-full bg-gold text-ink hover:bg-white"
                >
                  <Link to="/contact">Send Enquiry</Link>
                </Button>
                <Separator variant="hair" className="my-4" />
                <div className="space-y-3">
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
                      <a
                        href="mailto:enquiries@ahladha.example"
                        className="text-white font-medium"
                      >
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

function RelatedCard({ project }: { project: (typeof MOCK_PROJECTS)[number] }) {
  return (
    <Card
      hover
      bordered
      padding="none"
      className="group overflow-hidden cursor-pointer"
      onClick={() => {
        // navigate handled via link; keep card clickable
      }}
    >
      <CardMedia
        src={project.cover}
        alt={project.title}
        ratio={1}
        className="group-hover:scale-105 transition-transform duration-700"
      />
      <div className="p-4">
        <h3 className="text-white font-body font-semibold text-base mb-1 leading-tight">
          {project.title}
        </h3>
        <p className="text-white/50 text-xs">{project.location}</p>
      </div>
    </Card>
  );
}

const MOCK_PROJECTS = [
  {
    id: '1',
    slug: 'wedding-udaipur-palace',
    title: 'Wedding at Udaipur Palace',
    category: 'Wedding',
    category_key: 'wedding',
    location: 'Udaipur, Rajasthan',
    date: '2025-11-20',
    description:
      'A full-day celebration captured at a heritage palace, with golden-hour portraits and candid reception moments.',
    cover:
      'https://images.unsplash.com/photo-1534746310562-dbe5d7828694?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: '2',
    slug: 'pre-wedding-jaipur',
    title: 'Pre-Wedding, Jaipur',
    category: 'Pre-Wedding',
    category_key: 'pre_wedding',
    location: 'Jaipur, Rajasthan',
    date: '2025-09-12',
    description:
      'Editorial pre-wedding session across the pink city\'s iconic forts and streets.',
    cover:
      'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: '3',
    slug: 'corporate-branding-mumbai',
    title: 'Corporate Branding',
    category: 'Corporate',
    category_key: 'corporate',
    location: 'Mumbai, Maharashtra',
    date: '2025-07-03',
    description:
      'Brand imagery and team photography for a growing design studio.',
    cover:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: '4',
    slug: 'maternity-studio',
    title: 'Maternity Portraits',
    category: 'Maternity',
    category_key: 'maternity',
    location: 'Delhi NCR',
    date: '2025-05-18',
    description:
      'Tender maternity portraits in soft studio light.',
    cover:
      'https://images.unsplash.com/photo-1529656366794-b909048748f1?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: '5',
    slug: 'traditional-candid',
    title: 'Traditional Ceremony',
    category: 'Traditional',
    category_key: 'traditional',
    location: 'Jaipur, Rajasthan',
    date: '2025-04-02',
    description:
      'Documentary coverage of a traditional family function.',
    cover:
      'https://images.unsplash.com/photo-1534447773710-a50714a022c7?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: '6',
    slug: 'drone-venue',
    title: 'Aerial Venue Coverage',
    category: 'Drone',
    category_key: 'drone',
    location: 'Goa',
    date: '2025-03-14',
    description:
      'Aerial photography and video of a seaside event venue.',
    cover:
      'https://images.unsplash.com/photo-1436491865342-7a0478603d09?q=80&w=1200&auto=format&fit=crop',
  },
];
