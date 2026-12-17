import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Input';
import { DataTable } from '@/admin/components/DataTable';
import { AdminLayout } from '@/admin/layout/AdminLayout';
import {
  getAllServices,
  createService,
  updateService,
  deleteService,
  getCategories,
} from '@/lib/queries';
import type { ServiceWithRelations } from '@/types';
import { formatINR } from '@/lib/utils';

export default function AdminServices() {
  const [services, setServices] = useState<ServiceWithRelations[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<ServiceWithRelations | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    Promise.all([getAllServices(), getCategories()])
      .then(([services, cats]) => {
        if (!mounted) return;
        setServices(services);
        setCategories(cats);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to load services');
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
        name: formData.get('name') as string,
        slug: formData.get('slug') as string,
        description: formData.get('description') as string || '',
        short_description: formData.get('short_description') as string || null,
        category_id: formData.get('category_id') as string || null,
        starting_price:
          formData.get('starting_price') && String(formData.get('starting_price')).trim() !== ''
            ? Number(formData.get('starting_price'))
            : null,
        pricing_type: (formData.get('pricing_type') as
          | 'fixed'
          | 'starting_from'
          | 'packages'
          | 'custom_quotation') || 'packages',
        is_active: formData.get('is_active') === 'on',
        is_featured: formData.get('is_featured') === 'on',
        sort_order: Number(formData.get('sort_order') || 0),
      };
      if (editing) {
        await updateService(editing.id, input);
      } else {
        await createService(input);
      }
      setOpen(false);
      setEditing(null);
      setSaving(false);
      const all = await getAllServices();
      setServices(all);
    } catch (err: any) {
      setError(err.message || 'Save failed');
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this service?')) return;
    try {
      await deleteService(id);
      setServices(services.filter((s) => s.id !== id));
    } catch (err: any) {
      setError(err.message || 'Delete failed');
    }
  };

  const handleToggleActive = async (id: string, current: boolean) => {
    try {
      await updateService(id, { is_active: !current } as any);
      setServices(services.map((s) => (s.id === id ? { ...s, is_active: !current } : s)));
    } catch (err: any) {
      setError(err.message || 'Update failed');
    }
  };

  return (
    <AdminLayout>
      <Container>
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center mb-8">
          <div>
            <span className="text-[0.85rem] font-body font-medium text-gold uppercase tracking-wider">
              Services Manager
            </span>
            <h1 className="font-display text-2xl font-semibold text-white mb-2">
              Services
            </h1>
            <p className="text-white/60 text-sm">
              Manage the nine services, descriptions, cover images and active state.
            </p>
          </div>
          <div className="lg:ml-auto">
            <Button onClick={() => { setEditing(null); setOpen(true); }}>
              <Plus className="w-4 h-4 mr-2" /> Add Service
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
              { key: 'name', label: 'Service Name' },
              { key: 'category', label: 'Category', render: (_v, row) => row.category?.name || '—' },
              { key: 'starting_price', label: 'Starting Price (₹)', render: (v) => (v != null ? formatINR(v) : 'On enquiry') },
              { key: 'is_active', label: 'Active', render: (v, row) => (
                <button
                  onClick={() => handleToggleActive(idOrNull(row.id), v)}
                  className={`px-3 py-1 rounded text-[0.7rem] font-body font-bold border ${
                    v
                      ? 'bg-emerald/10 text-emerald-300 border-emerald/30'
                      : 'bg-slate/10 text-slate-400 border-slate/30'
                  }`}
                >
                  {v ? 'Yes' : 'No'}
                </button>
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
            data={services}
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
                {editing ? 'Edit Service' : 'Add New Service'}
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
                <Input label="Service Name" name="name" defaultValue={editing?.name || ''} required />
                <Input
                  label="Slug (URL)"
                  name="slug"
                  defaultValue={editing?.slug || ''}
                  placeholder="wedding-photography"
                  required
                />
              </div>
              <Select
                label="Category"
                name="category_id"
                defaultValue={editing?.category_id || ''}
                options={categories.map((c) => ({ value: c.id, label: c.name }))}
              />
              <Input
                label="Short Description"
                name="short_description"
                defaultValue={editing?.short_description || ''}
              />
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-body font-medium text-white/90">Description</label>
                <textarea
                  name="description"
                  defaultValue={editing?.description || ''}
                  rows={4}
                  className="w-full rounded-md border border-white/20 bg-white/5 px-4 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <Input
                  label="Starting Price (₹)"
                  name="starting_price"
                  type="number"
                  defaultValue={editing?.starting_price ?? ''}
                />
                <Select
                  label="Pricing Type"
                  name="pricing_type"
                  defaultValue={editing?.pricing_type || 'packages'}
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
                    name="is_active"
                    defaultChecked={editing?.is_active !== false}
                    className="w-5 h-5 rounded border-white/20 bg-white/5 text-gold focus:ring-gold"
                  />
                  <label className="text-sm text-white/80">Active</label>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    name="is_featured"
                    defaultChecked={editing?.is_featured || false}
                    className="w-5 h-5 rounded border-white/20 bg-white/5 text-gold focus:ring-gold"
                  />
                  <label className="text-sm text-white/80">Featured</label>
                </div>
              </div>
              <Input label="Sort Order" name="sort_order" type="number" defaultValue={editing?.sort_order ?? 0} />
              <div className="flex gap-3 pt-4">
                <Button type="submit" isLoading={saving} className="w-full bg-gold text-ink hover:bg-white">
                  {editing ? 'Update Service' : 'Create Service'}
                </Button>
                <Button variant="outline" type="button" onClick={() => setOpen(false)} className="w-full">
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </AdminLayout>
  );
}

function idOrNull(id: string | undefined): string {
  return id ?? '';
}
