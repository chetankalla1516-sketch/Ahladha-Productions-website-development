import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Input';
import { DataTable } from '@/admin/components/DataTable';
import { AdminLayout } from '@/admin/layout/AdminLayout';
import {
  getAllPricingPackages,
  createPricingPackage,
  updatePricingPackage,
  deletePricingPackage,
  getAllServices,
} from '@/lib/queries';
import type { PricingPackageWithFeatures } from '@/types';
import { formatINR } from '@/lib/utils';

export default function AdminPricing() {
  const [packages, setPackages] = useState<PricingPackageWithFeatures[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<PricingPackageWithFeatures | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    Promise.all([getAllPricingPackages(), getAllServices()])
      .then(([pkgs, svcs]) => {
        if (!mounted) return;
        setPackages(pkgs);
        setServices(svcs);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to load pricing');
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const form = e.currentTarget as HTMLFormElement;
      const formData = new FormData(form);
      const input = {
        service_id: formData.get('service_id') as string,
        name: formData.get('name') as string,
        slug: formData.get('slug') as string,
        description: formData.get('description') as string || null,
        price:
          formData.get('price') && String(formData.get('price')).trim() !== ''
            ? Number(formData.get('price'))
            : null,
        pricing_type: (formData.get('pricing_type') as
          | 'fixed'
          | 'starting_from'
          | 'packages'
          | 'custom_quotation') || 'fixed',
        is_visible: formData.get('is_visible') === 'on',
        is_popular: formData.get('is_popular') === 'on',
        sort_order: Number(formData.get('sort_order') || 0),
      };
      if (editing) {
        await updatePricingPackage(editing.id, input);
      } else {
        await createPricingPackage(input);
      }
      setOpen(false);
      setEditing(null);
      setSaving(false);
      const all = await getAllPricingPackages();
      setPackages(all);
    } catch (err: any) {
      setError(err.message || 'Save failed');
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this pricing package?')) return;
    try {
      await deletePricingPackage(id);
      setPackages(packages.filter((p) => p.id !== id));
    } catch (err: any) {
      setError(err.message || 'Delete failed');
    }
  };

  return (
    <AdminLayout>
      <Container>
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center mb-8">
          <div>
            <span className="text-[0.85rem] font-body font-medium text-gold uppercase tracking-wider">
              Pricing Manager
            </span>
            <h1 className="font-display text-2xl font-semibold text-white mb-2">
              Pricing Packages
            </h1>
            <p className="text-white/60 text-sm">
              Manage packages, INR pricing, inclusions and visibility.
            </p>
          </div>
          <div className="lg:ml-auto">
            <Button onClick={() => { setEditing(null); setOpen(true); }}>
              <Plus className="w-4 h-4 mr-2" /> Add Package
            </Button>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-lg border border-red/50 bg-red/10 text-red/90 text-sm">
            {error}
          </div>
        )}

        <div className="mb-8">
          <DataTable
            columns={[
              { key: 'name', label: 'Package Name' },
              { key: 'service', label: 'Service', render: (_v, row) => (row as any).services?.name || '—' },
              { key: 'price', label: 'Price (₹)', render: (v) => (v != null ? formatINR(v) : 'Custom quotation') },
              { key: 'is_visible', label: 'Visible', render: (v) => (
                <span className={`px-3 py-1 rounded text-[0.7rem] font-body font-bold border ${
                  v ? 'bg-emerald/10 text-emerald-300 border-emerald/30' : 'bg-slate/10 text-slate-400 border-slate/30'
                }`}>
                  {v ? 'Yes' : 'No'}
                </span>
              )},
              { key: 'is_popular', label: 'Popular', render: (v) => (
                <span className={`px-3 py-1 rounded text-[0.7rem] font-body font-bold border ${
                  v ? 'bg-gold/10 text-gold border-gold/30' : 'bg-slate/10 text-slate-400 border-slate/30'
                }`}>
                  {v ? 'Yes' : 'No'}
                </span>
              )},
              { key: 'actions', label: '', render: (_, row) => (
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-white/60 hover:text-gold"
                    onClick={() => { setEditing(row); setOpen(true); }}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-white/60 hover:text-red-400"
                    onClick={() => handleDelete(row.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              )},
            ]}
            data={packages}
            loading={loading}
            rowKey="id"
          />
        </div>

        {/* Form modal */}
        <div
          className={`fixed inset-0 z-[50] bg-black/60 backdrop-blur-sm flex items-center justify-center ${
            open ? '' : 'hidden'
          }`}
        >
          <div className="bg-charcoal border border-white/10 rounded-xl p-8 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-xl font-semibold text-white">
                {editing ? 'Edit Package' : 'Add New Package'}
              </h3>
              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white"
              >
                <span className="w-5 h-5">✕</span>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid md:grid-cols-2 gap-5">
                <Select
                  label="Service"
                  name="service_id"
                  defaultValue={editing?.service_id || ''}
                  options={services.map((s) => ({ value: s.id, label: s.name }))}
                  required
                />
                <Input
                  label="Package Name"
                  name="name"
                  defaultValue={editing?.name || ''}
                  required
                />
                <Input
                  label="Slug (URL)"
                  name="slug"
                  defaultValue={editing?.slug || ''}
                  placeholder="wedding-essential"
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-body font-medium text-white/90">Description</label>
                <textarea
                  name="description"
                  defaultValue={editing?.description || ''}
                  rows={3}
                  className="w-full rounded-md border border-white/20 bg-white/5 px-4 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <Input
                  label="Price (₹)"
                  name="price"
                  type="number"
                  defaultValue={editing?.price ?? ''}
                  placeholder="Leave blank for custom quotation"
                />
                <Select
                  label="Pricing Format"
                  name="pricing_type"
                  defaultValue={editing?.pricing_type || 'fixed'}
                  options={[
                    { value: 'fixed', label: 'Fixed Price' },
                    { value: 'starting_from', label: 'Starting From' },
                    { value: 'packages', label: 'Multiple Packages' },
                    { value: 'custom_quotation', label: 'Custom Quotation' },
                  ]}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    name="is_visible"
                    defaultChecked={editing?.is_visible !== false}
                    className="w-5 h-5 rounded border-white/20 bg-white/5 text-gold focus:ring-gold"
                  />
                  <label className="text-sm text-white/80">Visible on website</label>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    name="is_popular"
                    defaultChecked={editing?.is_popular || false}
                    className="w-5 h-5 rounded border-white/20 bg-white/5 text-gold focus:ring-gold"
                  />
                  <label className="text-sm text-white/80">Mark as Popular</label>
                </div>
              </div>
              <Input label="Sort Order" name="sort_order" type="number" defaultValue={editing?.sort_order ?? 0} />
              <div className="flex flex-col gap-1.5 pt-2">
                <label className="text-xs font-body font-medium text-white/60 uppercase tracking-wider">
                  Package Features (included items, one per line)
                </label>
                <textarea
                  name="features"
                  defaultValue={(editing?.features?.map((f) => f.label).join('\n')) || ''}
                  rows={4}
                  className="w-full rounded-md border border-white/20 bg-white/5 px-4 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                  placeholder="Full-day coverage\nEdited gallery\nOnline access"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <Button type="submit" isLoading={saving} className="w-full bg-gold text-ink hover:bg-white">
                  {editing ? 'Update Package' : 'Create Package'}
                </Button>
                <Button variant="outline" type="button" onClick={() => setOpen(false)} className="w-full">
                  Cancel
                </Button>
              </div>
              <p className="text-[0.75rem] text-white/50 mt-3">
                Features are stored as package_features linked to this package.
              </p>
            </form>
          </div>
        </div>
      </Container>
    </AdminLayout>
  );
}
