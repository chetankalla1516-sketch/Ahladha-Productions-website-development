import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Input } from '@/components/ui/Input';
import { DataTable } from '@/admin/components/DataTable';
import { AdminLayout } from '@/admin/layout/AdminLayout';
import {
  getAllFAQs,
  createFAQ,
  updateFAQ,
  deleteFAQ,
} from '@/lib/queries';
import type { FAQ } from '@/types';

export default function AdminFAQ() {
  const [faqs, setFAQs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<FAQ | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    getAllFAQs()
      .then((rows) => {
        if (!mounted) return;
        setFAQs(rows);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to load FAQs');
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
        question: formData.get('question') as string,
        answer: formData.get('answer') as string,
        category: formData.get('category') as string || null,
        sort_order: Number(formData.get('sort_order') || 0),
        is_published: formData.get('is_published') === 'on',
      };
      if (editing) {
        await updateFAQ(editing.id, input);
      } else {
        await createFAQ(input);
      }
      setOpen(false);
      setEditing(null);
      setSaving(false);
      const all = await getAllFAQs();
      setFAQs(all);
    } catch (err: any) {
      setError(err.message || 'Save failed');
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this FAQ?')) return;
    try {
      await deleteFAQ(id);
      setFAQs(faqs.filter((f) => f.id !== id));
    } catch (err: any) {
      setError(err.message || 'Delete failed');
    }
  };

  const handleTogglePublished = async (id: string, current: boolean) => {
    try {
      await updateFAQ(id, { is_published: !current } as any);
      setFAQs(faqs.map((f) => (f.id === id ? { ...f, is_published: !current } : f)));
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
              FAQ Manager
            </span>
            <h1 className="font-display text-2xl font-semibold text-white mb-2">
              Frequently Asked Questions
            </h1>
            <p className="text-white/60 text-sm">
              Manage FAQ questions and answers shown on the public FAQ page.
            </p>
          </div>
          <div className="lg:ml-auto">
            <Button onClick={() => { setEditing(null); setOpen(true); }}>
              <Plus className="w-4 h-4 mr-2" /> Add FAQ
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
              { key: 'question', label: 'Question' },
              { key: 'answer', label: 'Answer', render: (v) => (String(v || '').length > 60 ? String(v).slice(0, 60) + '…' : v) },
              { key: 'category', label: 'Category', render: (v) => v || '—' },
              { key: 'is_published', label: 'Published', render: (v, row) => (
                <button
                  onClick={() => handleTogglePublished(row.id, v)}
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
            data={faqs}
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
                {editing ? 'Edit FAQ' : 'Add New FAQ'}
              </h3>
              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white"
              >
                <span className="w-5 h-5">✕</span>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <Input label="Question" name="question" defaultValue={editing?.question || ''} required />
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-body font-medium text-white/90">Answer</label>
                <textarea
                  name="answer"
                  defaultValue={editing?.answer || ''}
                  rows={4}
                  className="w-full rounded-md border border-white/20 bg-white/5 px-4 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                  required
                />
              </div>
              <Input label="Category (optional)" name="category" defaultValue={editing?.category || ''} />
              <Input label="Sort Order" name="sort_order" type="number" defaultValue={editing?.sort_order ?? 0} />
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="is_published"
                  defaultChecked={editing?.is_published !== false}
                  className="w-5 h-5 rounded border-white/20 bg-white/5 text-gold focus:ring-gold"
                />
                <label className="text-sm text-white/80">Published on website</label>
              </div>
              <div className="flex gap-3 pt-4">
                <Button type="submit" isLoading={saving} className="w-full bg-gold text-ink hover:bg-white">
                  {editing ? 'Update FAQ' : 'Create FAQ'}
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
