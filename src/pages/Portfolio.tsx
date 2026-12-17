import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Play, Maximize } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Separator } from '@/components/ui/Separator';
import { Card, CardMedia } from '@/components/ui/Card';
import { Lightbox } from '@/components/common/Lightbox';
import { cn } from '@/lib/utils';

interface ProjectMedia {
  id: string;
  src: string;
  kind: 'image' | 'video';
  alt?: string;
  caption?: string;
  poster?: string;
}

interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  category_key: string;
  location: string | null;
  description: string;
  cover: string;
  media: ProjectMedia[];
  video?: string;
}

export default function Portfolio() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [lightbox, setLightbox] = useState<{ open: boolean; items: ProjectMedia[]; index: number } | null>(null);

  const categories = [
    { key: 'all', label: 'All' },
    { key: 'wedding', label: 'Wedding' },
    { key: 'pre_wedding', label: 'Pre-Wedding' },
    { key: 'birthday', label: 'Birthday' },
    { key: 'corporate', label: 'Corporate' },
    { key: 'product', label: 'Product' },
    { key: 'half_saree', label: 'Half-Saree' },
    { key: 'maternity', label: 'Maternity' },
    { key: 'traditional', label: 'Traditional' },
    { key: 'candid', label: 'Candid' },
    { key: 'drone', label: 'Drone' },
  ];

  const filtered = useMemo(() => {
    return MOCK_PROJECTS.filter((p) => {
      const matchCat = category === 'all' || p.category_key === category;
      const matchSearch =
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [search, category]);

  const openLightbox = (items: ProjectMedia[], startIndex: number) => {
    setLightbox({ open: true, items, index: startIndex });
  };

  return (
    <section className="section relative bg-ink">
      <Container>
        <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center mb-12">
          <div>
            <span className="text-[0.85rem] font-body font-medium text-gold uppercase tracking-wider">
              Portfolio
            </span>
            <h1 className="font-display text-2xl md:text-3.5rem font-semibold text-white mb-4">
              Featured Work
            </h1>
            <p className="text-white/60 text-sm">
              A curated selection of recent photography and videography
              commissions.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 md:ml-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                placeholder="Search projects…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-64 md:w-80 pl-10 pr-4 py-2 rounded-lg border border-white/20 bg-white/5 text-sm text-white focus:outline-none focus:border-gold transition-colors"
              />
            </div>
            <div className="flex gap-2 overflow-hidden">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setCategory(cat.key)}
                  className={cn(
                    'px-4 py-1.5 rounded-full text-sm font-medium transition-colors border whitespace-nowrap',
                    category === cat.key
                      ? 'bg-gold text-ink border-gold'
                      : 'border-white/10 text-white/60 hover:text-white hover:border-white/30',
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-white/60 text-lg">No projects found.</p>
            <Button variant="outline" onClick={() => setSearch('')}>
              Clear filters
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                openLightbox={openLightbox}
              />
            ))}
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <Button variant="outline" asChild>
            <Link to="/">Return Home</Link>
          </Button>
        </div>
      </Container>

      {lightbox && (
        <Lightbox
          isOpen={lightbox.open}
          onClose={() => setLightbox(null)}
          items={lightbox.items}
          initialIndex={lightbox.index}
        />
      )}
    </section>
  );
}

function ProjectCard({
  project,
  openLightbox,
}: {
  project: Project;
  openLightbox: (items: ProjectMedia[], index: number) => void;
}) {
  const navigate = useNavigate();
  const hasVideo = project.media.some((m) => m.kind === 'video') || !!project.video;

  const allMedia: ProjectMedia[] = [
    { id: 'cover', src: project.cover, kind: 'image', alt: project.title },
    ...project.media,
  ];

  return (
    <Card
      hover
      bordered
      padding="none"
      className="group overflow-hidden cursor-pointer"
      onClick={() => navigate(`/portfolio/${project.slug}`)}
    >
      <div className="relative">
        <CardMedia
          src={project.cover}
          alt={project.title}
          ratio={4 / 5}
          className="group-hover:scale-105 transition-transform duration-700"
        />
        {hasVideo && (
          <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-ink/80 backdrop-blur flex items-center justify-center text-white">
            <Play className="w-5 h-5 fill-ink" />
          </div>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            openLightbox(allMedia, 0);
          }}
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white hover:text-ink"
          aria-label="Open gallery"
        >
          <Maximize className="w-5 h-5" />
        </button>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[0.75rem] font-body font-medium text-gold uppercase tracking-wider">
            {project.category}
          </span>
          {project.location && (
            <span className="text-[0.75rem] text-white/50">{project.location}</span>
          )}
        </div>
        <h3 className="text-white font-body font-semibold text-lg mb-2 leading-tight">
          {project.title}
        </h3>
        <p className="text-white/60 text-sm leading-relaxed line-clamp-2">
          {project.description}
        </p>
      </div>
      <Separator variant="hair" className="my-0" />
      <div className="p-6 flex items-center justify-between">
        <span className="text-white text-xs font-medium uppercase tracking-wider">
          View Project
        </span>
        <ArrowRight className="w-3 h-3 text-gold" />
      </div>
    </Card>
  );
}

const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    slug: 'wedding-udaipur-palace',
    title: 'Wedding at Udaipur Palace',
    category: 'Wedding',
    category_key: 'wedding',
    location: 'Udaipur, Rajasthan',
    description:
      'A full-day celebration captured at a heritage palace, with golden-hour portraits and candid reception moments.',
    cover:
      'https://images.unsplash.com/photo-1534746310562-dbe5d7828694?q=80&w=800&auto=format&fit=crop',
    media: [
      {
        id: 'm1',
        src: 'https://images.unsplash.com/photo-1534746310562-dbe5d7828694?q=80&w=1200&auto=format&fit=crop',
        kind: 'image',
        alt: 'Wedding portrait',
        caption: 'Golden-hour portraits at the palace terrace.',
      },
      {
        id: 'm2',
        src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
        kind: 'image',
        alt: 'Ceremony moment',
        caption: 'Candid ceremony moment.',
      },
      {
        id: 'm3',
        src: 'https://images.unsplash.com/photo-1532266993764-22e33f4d8f5e?q=80&w=1200&auto=format&fit=crop',
        kind: 'image',
        alt: 'Reception',
        caption: 'Reception celebrations.',
      },
    ],
  },
  {
    id: '2',
    slug: 'pre-wedding-jaipur',
    title: 'Pre-Wedding, Jaipur',
    category: 'Pre-Wedding',
    category_key: 'pre_wedding',
    location: 'Jaipur, Rajasthan',
    description:
      'Editorial pre-wedding session across the pink city\'s iconic forts and streets.',
    cover:
      'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop',
    media: [
      {
        id: 'm1',
        src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
        kind: 'image',
        alt: 'Pre-wedding',
      },
      {
        id: 'm2',
        src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        kind: 'video',
        alt: 'Pre-wedding film',
        poster: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
        caption: 'Pre-wedding highlight film.',
      },
    ],
  },
  {
    id: '3',
    slug: 'corporate-branding-mumbai',
    title: 'Corporate Branding',
    category: 'Corporate',
    category_key: 'corporate',
    location: 'Mumbai, Maharashtra',
    description:
      'Brand imagery and team photography for a growing design studio.',
    cover:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop',
    media: [
      {
        id: 'm1',
        src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop',
        kind: 'image',
        alt: 'Brand portrait',
      },
    ],
  },
  {
    id: '4',
    slug: 'maternity-studio',
    title: 'Maternity Portraits',
    category: 'Maternity',
    category_key: 'maternity',
    location: 'Delhi NCR',
    description:
      'Tender maternity portraits in soft studio light.',
    cover:
      'https://images.unsplash.com/photo-1529656366794-b909048748f1?q=80&w=800&auto=format&fit=crop',
    media: [
      {
        id: 'm1',
        src: 'https://images.unsplash.com/photo-1529656366794-b909048748f1?q=80&w=1200&auto=format&fit=crop',
        kind: 'image',
        alt: 'Maternity portrait',
      },
    ],
  },
  {
    id: '5',
    slug: 'traditional-candid',
    title: 'Traditional Ceremony',
    category: 'Traditional',
    category_key: 'traditional',
    location: 'Jaipur, Rajasthan',
    description:
      'Documentary coverage of a traditional family function.',
    cover:
      'https://images.unsplash.com/photo-1534447773710-a50714a022c7?q=80&w=800&auto=format&fit=crop',
    media: [
      {
        id: 'm1',
        src: 'https://images.unsplash.com/photo-1534447773710-a50714a022c7?q=80&w=1200&auto=format&fit=crop',
        kind: 'image',
        alt: 'Traditional ceremony',
      },
    ],
  },
  {
    id: '6',
    slug: 'drone-venue',
    title: 'Aerial Venue Coverage',
    category: 'Drone',
    category_key: 'drone',
    location: 'Goa',
    description:
      'Aerial photography and video of a seaside event venue.',
    cover:
      'https://images.unsplash.com/photo-1436491865342-7a0478603d09?q=80&w=800&auto=format&fit=crop',
    media: [
      {
        id: 'm1',
        src: 'https://images.unsplash.com/photo-1436491865342-7a0478603d09?q=80&w=1200&auto=format&fit=crop',
        kind: 'image',
        alt: 'Aerial venue',
      },
      {
        id: 'm2',
        src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        kind: 'video',
        alt: 'Aerial video',
        poster: 'https://images.unsplash.com/photo-1436491865342-7a0478603d09?q=80&w=1200&auto=format&fit=crop',
        caption: 'Aerial venue video.',
      },
    ],
  },
  {
    id: '7',
    slug: 'birthday-celebration',
    title: 'Birthday Celebration',
    category: 'Birthday',
    category_key: 'birthday',
    location: 'Delhi NCR',
    description:
      'Vibrant coverage of a milestone birthday celebration.',
    cover:
      'https://images.unsplash.com/photo-1532266993764-22e33f4d8f5e?q=80&w=800&auto=format&fit=crop',
    media: [
      {
        id: 'm1',
        src: 'https://images.unsplash.com/photo-1532266993764-22e33f4d8f5e?q=80&w=1200&auto=format&fit=crop',
        kind: 'image',
        alt: 'Birthday celebration',
      },
    ],
  },
  {
    id: '8',
    slug: 'product-studio',
    title: 'Product Studio Shots',
    category: 'Product',
    category_key: 'product',
    location: 'Mumbai, Maharashtra',
    description:
      'E-commerce product photography with clean white backgrounds.',
    cover:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
    media: [
      {
        id: 'm1',
        src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop',
        kind: 'image',
        alt: 'Product shot',
      },
    ],
  },
];
