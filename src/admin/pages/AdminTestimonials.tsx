import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Input } from '@/components/ui/Input';
import { DataTable } from '@/admin/components/DataTable';
import { AdminLayout } from '@/admin/layout/AdminLayout';
import {
  getAllTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from '@/lib/queries';
import type { Testimonial } from '@/types';

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    getAllTestimonials()
      .then((rows) => {
        if (!mounted) return;
        setTestimonials(rows);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to load testimonials');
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
        role: formData.get('role') as string || null,
        content: formData.get('content') as string,
        image_id: formData.get('image_id') as string || null,
        rating: formData.get('rating') ? Number(formData.get('rating')) : null,
        is_approved: formData.get('is_approved') === 'on',
        sort_order: Number(formData.get('sort_order') || 0),
      };
      if (editing) {
        await updateTestimonial(editing.id, input);
      } else {
        await createTestimonial(input);
      }
      setOpen(false);
      setEditing(null);
      setSaving(false);
      const all = await getAllTestimonials();
      setTestimonials(all);
    } catch (err: any) {
      setError(err.message || 'Save failed');
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this testimonial?')) return;
    try {
      await deleteTestimonial(id);
      setTestimonials(testimonials.filter((t) => t.id !== id));
    } catch (err: any) {
      setError(err.message || 'Delete failed');
    }
  };

  const handleToggleApproved = async (id: string, current: boolean) => {
    try {
      await updateTestimonial(id, { is_approved: !current } as any);
      setTestimonials(testimonials.map((t) => (t.id === id ? { ...t, is_approved: !current } : t)));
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
              Testimonials Manager
            </span>
            <h1 className="font-display text-2xl font-semibold text-white mb-2">
              Testimonials
            </h1>
            <p className="text-white/60 text-sm">
              Manage approved testimonials displayed on the website.
            </p>
          </div>
          <div className="lg:ml-auto">
            <Button onClick={() => { setEditing(null); setOpen(true); }}>
              <Plus className="w-4 h-4 mr-2" /> Add Testimonial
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
              { key: 'name', label: 'Name' },
              { key: 'role', label: 'Role', render: (v) => v || '—' },
              { key: 'content', label: 'Testimonial', render: (v) => (String(v || '').length > 70 ? String(v).slice(0, 70) + '…' : v) },
              { key: 'rating', label: 'Rating', render: (v) => (v != null ? '★'.repeat(v) + (5 - (v as number)) : '—') },
              { key: 'is_approved', label: 'Approved', render: (v, row) => (
                <button
                  onClick={() => handleToggleApproved(row.id, v)}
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
            data={testimonials}
            loading={loading}
            rowKey="id"
          />
        </div>

        <div
          className={`fixed inset-0 z-[50] bg-black/60 backdrop-blur-sm flex items-center justify-center ${
            open ? '' : 'hidden'
          }`}
        >
          <div className="bg-charcoal border border-white/10 rounded-xl p-8 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-xl font-semibold text-white">
                {editing ? 'Edit Testimonial' : 'Add New Testimonial'}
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
                <Input label="Name" name="name" defaultValue={editing?.name || ''} required />
                <Input label="Role / Title" name="role" defaultValue={editing?.role || ''} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-body font-medium text-white/90">Content</label>
                <textarea
                  name="content"
                  defaultValue={editing?.content || ''}
                  rows={4}
                  className="w-full rounded-md border border-white/20 bg-white/5 px-4 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                  required
                />
              </div>
              <div className="grid md:grid-cols-3 gap-5">
                <Input label="Media Asset ID (optional)" name="image_id" defaultValue={editing?.image_id || ''} />
                <Input label="Rating (1-5)" name="rating" type="number" min="1" max="5" defaultValue={editing?.rating ?? ''} />
                <Input label="Sort Order" name="sort_order" type="number" defaultValue={editing?.sort_order ?? 0} />
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="is_approved"
                  defaultChecked={editing?.is_approved || false}
                  className="w-5 h-5 rounded border-white/20 bg-white/5 text-gold focus:ring-gold"
                />
                <label className="text-sm text-white/80">Approved (show on website)</label>
              </div>
              <div className="flex gap-3 pt-4">
                <Button type="submit" isLoading={saving} className="w-full bg-gold text-ink hover:bg-white">
                  {editing ? 'Update Testimonial' : 'Create Testimonial'}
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
