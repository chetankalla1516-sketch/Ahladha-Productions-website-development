import { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Image,
  Upload,
  Sliders,
  DollarSign,
  Mail,
  FileText,
  User,
  Settings,
  LogOut,
  ChevronLeft,
  Search,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const ADMIN_NAV = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Portfolio', href: '/admin/portfolio', icon: Image },
  { name: 'Media', href: '/admin/media', icon: Upload },
  { name: 'Services', href: '/admin/services', icon: Sliders },
  { name: 'Pricing', href: '/admin/pricing', icon: DollarSign },
  { name: 'Enquiries', href: '/admin/enquiries', icon: Mail },
  { name: 'Content', href: '/admin/content', icon: FileText },
  { name: 'FAQs', href: '/admin/faq', icon: FileText },
  { name: 'Testimonials', href: '/admin/testimonials', icon: User },
  { name: 'Account', href: '/admin/account', icon: Settings },
];

export function AdminLayout({ children }: { children?: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/admin/login');
  };

  return (
    <div className="flex h-svh bg-ink text-white">
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 h-full z-20 border-r border-white/10 flex flex-col',
          collapsed ? 'w-16' : 'w-64',
          'transition-width duration-300 ease-premium overflow-hidden',
        )}
      >
        <div className="flex items-center justify-between px-4 py-6 bg-charcoal/50 border-b border-white/10 z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center text-ink font-display font-bold text-xs tracking-tight">
              A
            </div>
            {!collapsed && (
              <span className="font-display font-semibold text-white tracking-tight">
                Ahladha<span className="text-gold">Productions</span>
              </span>
            )}
          </div>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 text-white/60 hover:text-white transition-colors"
            aria-label="Toggle sidebar"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-gold text-ink'
                    : 'text-white/70 hover:bg-white/5 hover:text-white',
                )}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {!collapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            <span className={cn(collapsed ? 'hidden' : 'block')}>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div
        className={cn(
          'flex-1 flex flex-col overflow-hidden',
          collapsed ? 'ml-16' : 'ml-64',
        )}
      >
        <header className="border-b border-white/10 bg-charcoal/30 px-8 py-5 flex items-center justify-between shrink-0 z-10">
          <div className="flex items-center gap-3">
            <Search className="w-4 h-4 text-white/40 shrink-0" />
            <input
              type="text"
              placeholder="Search…"
              className="bg-transparent border-none text-white text-sm focus:ring-0 w-32 md:w-48 placeholder-white/30"
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:block text-white/60 text-xs font-body uppercase tracking-widest">
              Admin CMS
            </span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">{children ?? <Outlet />}</main>
      </div>
    </div>
  );
}

export default AdminLayout;
