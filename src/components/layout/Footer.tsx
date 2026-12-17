import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const FOOTER_LINKS = [
  {
    label: 'Studio',
    items: [
      { name: 'Home', href: '/' },
      { name: 'About', href: '/about' },
      { name: 'Services', href: '/services' },
      { name: 'Portfolio', href: '/portfolio' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Contact', href: '/contact' },
      { name: 'Privacy Policy', href: '/privacy' },
    ],
  },
  {
    label: 'Services',
    items: [
      { name: 'Wedding Photography', href: '/services' },
      { name: 'Pre-Wedding Shoots', href: '/services' },
      { name: 'Corporate Shoots', href: '/services' },
      { name: 'Product Photography', href: '/services' },
      { name: 'Maternity Shoots', href: '/services' },
      { name: 'Drone Coverage', href: '/services' },
    ],
  },
];

const CONTACT_INFO = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 XXXXXXXXXX',
    href: 'tel:+91XXXXXXXXXX',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'enquiries@ahladha.example',
    href: 'mailto:enquiries@ahladha.example',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'India',
    href: '#',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon – Sun, 10:00 – 19:00',
    href: '#',
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-charcoal/80 relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_120%_at_top_right,rgba(198,165,107,0.06),transparent_60%)]"></div>
      <div className="max-w-[1320px] mx-auto px-6">
        <div className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12 border-b border-white/10 pb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center text-ink font-display font-bold text-xs tracking-tight">
                A
              </div>
              <span className="font-display font-semibold text-white tracking-tight text-lg">
                Ahladha<span className="text-gold">Productions</span>
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Premium cinematic photography and videography. Capturing stories
              with elegance, creativity, and trust.
            </p>
          </div>
          <div className="hidden md:block"></div>
          <div>
            <h3 className="text-white font-body font-medium text-sm uppercase tracking-wider mb-6">
              Explore
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS[0].items.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-white/60 text-sm transition-colors hover:text-gold hover:underline-offset-2"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-white font-body font-medium text-sm uppercase tracking-wider mb-6">
              Services
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS[1].items.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-white/60 text-sm transition-colors hover:text-gold hover:underline-offset-2"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div>
            <h3 className="text-white font-body font-medium text-sm uppercase tracking-wider mb-6">
              Get in Touch
            </h3>
            <ul className="space-y-4">
              {CONTACT_INFO.map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-white/70 mt-0.5">
                    <item.icon className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-white/70 text-sm block">{item.label}</span>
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
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-xs font-body text-white/50 leading-relaxed">
              Ahladha Productions. All rights reserved. Photography images are
              copyright of the studio and clients.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
