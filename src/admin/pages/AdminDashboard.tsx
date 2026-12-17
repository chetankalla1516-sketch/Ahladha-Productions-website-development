import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Image,
  Upload,
  Mail,
  DollarSign,
  Sliders,
  FileText,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { AdminLayout } from '@/admin/layout/AdminLayout';
import { DataCard } from '@/admin/components/DataTable';
import {
  getEnquiries,
  getAllProjects,
  getAllServices,
  getAllPricingPackages,
} from '@/lib/queries';
import type { Enquiry } from '@/types';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalEnquiries: 0,
    newEnquiries: 0,
    contacted: 0,
    confirmed: 0,
    totalProjects: 0,
    publishedProjects: 0,
  });
  const [recent, setRecent] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([getEnquiries(), getAllProjects(), getAllServices(), getAllPricingPackages()])
      .then(([enquiries, projects]) => {
        if (!mounted) return;
        const newEnquiries = enquiries.filter((e) => e.status === 'new').length;
        const contacted = enquiries.filter((e) => e.status === 'contacted').length;
        const confirmed = enquiries.filter((e) => e.status === 'confirmed').length;
        const published = projects.filter((p) => p.visibility === 'published').length;
        setStats({
          totalEnquiries: enquiries.length,
          newEnquiries,
          contacted,
          confirmed,
          totalProjects: projects.length,
          publishedProjects: published,
        });
        setRecent(enquiries.slice(0, 5));
        setLoading(false);
      })
      .catch((err) => {
        console.warn('[Dashboard] Supabase not configured:', err.message);
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <AdminLayout>
        <Container className="py-20 text-center">
          <div className="w-10 h-10 rounded-full border border-white/10 border-t-gold animate-spin mx-auto mb-4"></div>
          <p className="text-white/60">Loading dashboard…</p>
        </Container>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <Container>
        <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center mb-10">
          <div>
            <span className="text-[0.85rem] font-body font-medium text-gold uppercase tracking-wider">
              Dashboard
            </span>
            <h1 className="font-display text-2xl md:text-3xl font-semibold text-white mb-2">
              Studio Overview
            </h1>
            <p className="text-white/60 text-sm">
              Manage your Ahladha Productions website content and enquiries.
            </p>
          </div>
          <div className="md:ml-auto flex gap-3">
            <Link to="/admin/portfolio">
              <Button>Manage Portfolio</Button>
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <DataCard
            title="Total Enquiries"
            value={stats.totalEnquiries}
            icon={<Mail className="w-5 h-5" />}
          />
          <DataCard
            title="New Enquiries"
            value={stats.newEnquiries}
            subtitle="Awaiting response"
            icon={<FileText className="w-5 h-5" />}
            color="gold"
          />
          <DataCard
            title="Contacted"
            value={stats.contacted}
            icon={<Mail className="w-5 h-5" />}
          />
          <DataCard
            title="Confirmed"
            value={stats.confirmed}
            icon={<DollarSign className="w-5 h-5" />}
          />
          <DataCard
            title="Total Projects"
            value={stats.totalProjects}
            icon={<Image className="w-5 h-5" />}
          />
          <DataCard
            title="Published Projects"
            value={stats.publishedProjects}
            subtitle="Visible on website"
            icon={<LayoutDashboard className="w-5 h-5" />}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-charcoal/30 rounded-xl border border-white/10 p-8">
            <h3 className="text-white font-body font-medium mb-6">Recent Enquiries</h3>
            {recent.length === 0 ? (
              <p className="text-white/50 text-sm">No enquiries yet.</p>
            ) : (
              <div className="space-y-4">
                {recent.map((e) => (
                  <div key={e.id} className="flex items-start gap-4 p-3 rounded-lg border border-white/5 hover:bg-white/5 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-charcoal/50 flex items-center justify-center shrink-0 text-gold mt-0.5">
                      <span className="text-xs font-bold">{e.full_name.charAt(0).toUpperCase()}</span>
                    </div>
                    <div className="flex-1">
                      <div className="text-white font-body font-medium text-sm">{e.full_name}</div>
                      <div className="text-white/60 text-xs mt-1">
                        {e.shoot_type} • {new Date(e.created_at).toLocaleDateString('en-IN')}
                      </div>
                      <div className="text-white/50 text-xs mt-2">
                        {e.event_location || '—'}
                      </div>
                      <span className={`text-[0.7rem] font-body font-bold px-2 py-0.5 rounded ${
                        e.status === 'new'
                          ? 'bg-amber/10 text-amber-300 border border-amber/30'
                          : 'bg-white/10 text-white/50 border border-white/10'
                      }`}>
                        {e.status.charAt(0).toUpperCase() + e.status.slice(1)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-6 pt-6 border-t border-white/10">
              <Link to="/admin/enquiries" className="text-gold text-sm font-medium hover:underline">
                View all enquiries →
              </Link>
            </div>
          </div>

          <div className="bg-charcoal/30 rounded-xl border border-white/10 p-8">
            <h3 className="text-white font-body font-medium mb-6">Quick Actions</h3>
            <div className="space-y-3">
              <Link
                to="/admin/portfolio"
                className="flex items-center gap-3 px-5 py-3 rounded-lg border border-white/10 bg-white/5 text-left text-white/90 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Image className="w-5 h-5" /> Manage Portfolio
              </Link>
              <Link
                to="/admin/enquiries"
                className="flex items-center gap-3 px-5 py-3 rounded-lg border border-white/10 bg-white/5 text-left text-white/90 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5" /> Manage Enquiries
              </Link>
              <Link
                to="/admin/services"
                className="flex items-center gap-3 px-5 py-3 rounded-lg border border-white/10 bg-white/5 text-left text-white/90 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Sliders className="w-5 h-5" /> Manage Services
              </Link>
              <Link
                to="/admin/pricing"
                className="flex items-center gap-3 px-5 py-3 rounded-lg border border-white/10 bg-white/5 text-left text-white/90 hover:bg-white/10 hover:text-white transition-colors"
              >
                <DollarSign className="w-5 h-5" /> Manage Pricing
              </Link>
              <Link
                to="/admin/media"
                className="flex items-center gap-3 px-5 py-3 rounded-lg border border-white/10 bg-white/5 text-left text-white/90 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Upload className="w-5 h-5" /> Media Manager
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </AdminLayout>
  );
}
