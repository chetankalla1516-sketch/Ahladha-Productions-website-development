import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Phone,
  Mail,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Pricing', href: '/services' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Contact', href: '/contact' },
];

const SOCIALS: { icon: any; label: string; href: string }[] = [];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isMenuOpen = isOpen;

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  const isActive = (href: string) => location.pathname === href;

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[100] transition-colors duration-300"
      aria-label="Main navigation"
    >
      <div className="relative z-20">
        <div
          className={cn(
            'max-w-[1320px] mx-auto px-6 flex items-center justify-between h-20 relative',
            isMenuOpen ? 'blur-blur' : '',
          )}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-full bg-gold flex items-center justify-center text-ink font-display font-bold text-sm tracking-tight"
              aria-label="Ahladha logo"
            >
              A
            </div>
            <span className="font-display font-semibold text-white tracking-tight text-lg">
              Ahladha<span className="text-gold">Productions</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  'transition-colors hover:text-gold hover:underline-offset-2',
                  isActive(link.href)
                    ? 'text-gold underline'
                    : 'text-white/80',
                )}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-2 text-white/80 transition-colors hover:text-gold"
            >
              <Phone className="w-4 h-4" /> Enquire
            </a>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <a href="/contact">Book a Shoot</a>
            </Button>
            <button
              className="md:hidden p-2 rounded-full text-white/80 hover:text-gold transition-colors"
              onClick={toggleMenu}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-[95] bg-ink/95 backdrop-blur-sm flex flex-col"
          role="dialog"
          aria-modal="true"
        >
          <div className="px-6 pt-6 pb-12 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center text-ink font-display font-bold text-xs tracking-tight">
                A
              </div>
              <span className="font-display font-semibold text-white tracking-tight text-base">
                Ahladha<span className="text-gold">Productions</span>
              </span>
            </div>
            <button onClick={closeMenu} className="p-2 text-white/60 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex-1 px-6 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={closeMenu}
                className={cn(
                  'block px-6 py-3 text-sm font-medium rounded-lg transition-colors',
                  isActive(link.href)
                    ? 'bg-white/5 text-gold'
                    : 'text-white/70 hover:text-white',
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="px-6 py-4 border-t border-white/10 mt-4">
              <div className="text-xs font-body text-white/50 uppercase tracking-wider mb-3">
                Contact
              </div>
              <a
                href="tel:+91XXXXXXXXXX"
                className="block px-6 py-2.5 text-sm font-medium text-white hover:text-gold transition-colors rounded-lg"
              >
                <Phone className="w-4 h-4 mr-2" /> +91 XXXXXXXXXX
              </a>
              <a
                href="mailto:enquiries@ahladha.example"
                className="block px-6 py-2.5 text-sm font-medium text-white hover:text-gold transition-colors rounded-lg mt-1"
              >
                <Mail className="w-4 h-4 mr-2" /> enquiries@ahladha.example
              </a>
            </div>
            <div className="px-6 py-4 flex gap-3">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/70 hover:text-gold hover:border-gold transition-all"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
