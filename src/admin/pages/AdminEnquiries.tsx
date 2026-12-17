import { useState, useEffect } from 'react';
import { Search, Download, Mail, Clock, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Input';
import { DataCard } from '@/admin/components/DataTable';
import { AdminLayout } from '@/admin/layout/AdminLayout';
import {
  getEnquiries,
  updateEnquiryStatus,
} from '@/lib/queries';
import type { Enquiry } from '@/types';
import { formatDate } from '@/lib/utils';

const STATUSES: { value: Enquiry['status']; label: string; color: string }[] = [
  { value: 'new', label: 'New', color: 'bg-amber/10 text-amber-300 border-amber/30' },
  { value: 'contacted', label: 'Contacted', color: 'bg-blue/10 text-blue-300 border-blue/30' },
  { value: 'quoted', label: 'Quoted', color: 'bg-purple/10 text-purple-300 border-purple/30' },
  { value: 'confirmed', label: 'Confirmed', color: 'bg-emerald/10 text-emerald-300 border-emerald/30' },
  { value: 'completed', label: 'Completed', color: 'bg-green/10 text-green-300 border-green/30' },
  { value: 'closed', label: 'Closed', color: 'bg-slate/10 text-slate-400 border-slate/30' },
];

function statusColor(status: Enquiry['status']): string {
  return STATUSES.find((s) => s.value === status)?.color || '';
}

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    getEnquiries()
      .then((rows) => {
        if (!mounted) return;
        setEnquiries(rows);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to load enquiries');
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = enquiries.filter((e) => {
    const matchSearch =
      e.full_name.toLowerCase().includes(search.toLowerCase()) ||
      e.phone.includes(search) ||
      (e.email && e.email.toLowerCase().includes(search.toLowerCase())) ||
      (e.event_location && e.event_location.toLowerCase().includes(search.toLowerCase()));
    const matchStatus = statusFilter === 'all' || e.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const counts = {
    new: enquiries.filter((e) => e.status === 'new').length,
    contacted: enquiries.filter((e) => e.status === 'contacted').length,
    quoted: enquiries.filter((e) => e.status === 'quoted').length,
    confirmed: enquiries.filter((e) => e.status === 'confirmed').length,
  };

  const handleStatusChange = async (id: string, status: Enquiry['status']) => {
    setSaving(id);
    try {
      await updateEnquiryStatus(id, status, 'admin');
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status } : e)),
      );
      setSaving(null);
    } catch (err: any) {
      setError(err.message || 'Status update failed');
      setSaving(null);
    }
  };

  const handleExportCSV = () => {
    const headers = [
      'ID', 'Name', 'Phone', 'Email', 'Shoot Type', 'Preferred Date',
      'Location', 'Package', 'Budget', 'Message', 'Status', 'Created At',
    ];
    const rows = filtered.map((e) => [
      e.id, e.full_name, e.phone, e.email || '', e.shoot_type || '',
      e.preferred_date || '', e.event_location || '', e.selected_package || '',
      e.approximate_budget ?? '', e.message || '', e.status, e.created_at,
    ]);
    const csvContent = [headers.join(','), ...rows.map(r =>
      r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(','))
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ahladha-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <AdminLayout>
      <Container>
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center mb-8">
          <div>
            <span className="text-[0.85rem] font-body font-medium text-gold uppercase tracking-wider">
              Enquiry Manager
            </span>
            <h1 className="font-display text-2xl font-semibold text-white mb-2">
              Customer Enquiries
            </h1>
            <p className="text-white/60 text-sm">
              Search, filter, update status and export enquiries.
            </p>
          </div>
          <div className="lg:ml-auto flex gap-3">
            <Button variant="outline" onClick={handleExportCSV} className="flex items-center gap-2">
              <Download className="w-4 h-4" /> Export CSV
            </Button>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-lg border border-red/50 bg-red/10 text-red/90 text-sm">
            {error}
          </div>
        )}

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <DataCard title="Total" value={enquiries.length} icon={<Clock className="w-5 h-5" />} />
          <DataCard title="New" value={counts.new} icon={<Clock className="w-5 h-5" />} color="gold" />
          <DataCard title="Contacted" value={counts.contacted} icon={<Mail className="w-5 h-5" />} />
          <DataCard title="Confirmed" value={counts.confirmed} icon={<Check className="w-5 h-5" />} />
        </div>

        <div className="flex items-end gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <Input
              placeholder="Search by name, phone, email, location…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select
            label="Status"
            defaultValue="all"
            onChange={(ev) => setStatusFilter(ev.target.value as any)}
            options={[
              { value: 'all', label: 'All Statuses' },
              ...STATUSES.map((s) => ({ value: s.value, label: s.label })),
            ]}
            className="w-48"
          />
        </div>

        {filtered.length === 0 && !loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-white/60">
            <p className="text-sm">No enquiries match your filters.</p>
          </div>
        ) : (
          <div className="rounded-xl border border-white/10 bg-charcoal/30 overflow-hidden">
            <table className="w-full text-left border-collapse divide-y divide-white/10">
              <thead>
                <tr>
                  <th className="px-5 py-4 border-b border-white/10 bg-charcoal/50 text-xs font-body font-medium text-white/50 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-5 py-4 border-b border-white/10 bg-charcoal/50 text-xs font-body font-medium text-white/50 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-5 py-4 border-b border-white/10 bg-charcoal/50 text-xs font-body font-medium text-white/50 uppercase tracking-wider">
                    Event
                  </th>
                  <th className="px-5 py-4 border-b border-white/10 bg-charcoal/50 text-xs font-body font-medium text-white/50 uppercase tracking-wider">
                    Package
                  </th>
                  <th className="px-5 py-4 border-b border-white/10 bg-charcoal/50 text-xs font-body font-medium text-white/50 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-5 py-4 border-b border-white/10 bg-charcoal/50 text-xs font-body font-medium text-white/50 uppercase tracking-wider text-right">
                    Date
                  </th>
                  <th className="px-5 py-4 border-b border-white/10 bg-charcoal/50 text-xs font-body font-medium text-white/50 uppercase tracking-wider text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((e) => (
                  <tr key={e.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-5 py-4 border-b border-white/10 text-sm text-white/80">
                      <div className="font-medium">{e.full_name}</div>
                      <div className="text-[0.75rem] text-white/50">{e.email || '—'}</div>
                    </td>
                    <td className="px-5 py-4 border-b border-white/10 text-sm text-white/80">
                      <div className="font-medium">{e.phone}</div>
                    </td>
                    <td className="px-5 py-4 border-b border-white/10 text-sm text-white/80">
                      <div className="text-[0.75rem]">{e.shoot_type || '—'}</div>
                      <div className="text-[0.7rem] text-white/50">{e.event_location || '—'}</div>
                    </td>
                    <td className="px-5 py-4 border-b border-white/10 text-sm text-white/80">
                      {e.selected_package || '—'}
                      {e.approximate_budget != null && (
                        <div className="text-[0.7rem] text-white/50">
                          ₹{e.approximate_budget.toLocaleString('en-IN')}
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-4 border-b border-white/10 text-sm">
                      <span className={`px-2 py-0.5 rounded text-[0.65rem] font-body font-bold border ${statusColor(e.status)}`}>
                        {e.status.charAt(0).toUpperCase() + e.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-5 py-4 border-b border-white/10 text-sm text-white/60 text-right">
                      {formatDate(e.created_at)}
                    </td>
                    <td className="px-5 py-4 border-b border-white/10 text-sm text-right">
                      <Select
                        value={e.status}
                        onChange={(ev) => handleStatusChange(e.id, ev.target.value as any)}
                        options={STATUSES.map((s) => ({ value: s.value, label: s.label }))}
                        className="w-32 text-xs bg-transparent border-none focus:ring-0"
                      />
                      {saving === e.id && (
                        <span className="text-[0.65rem] text-white/40 animate-pulse ml-2">Saving…</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Container>
    </AdminLayout>
  );
}
