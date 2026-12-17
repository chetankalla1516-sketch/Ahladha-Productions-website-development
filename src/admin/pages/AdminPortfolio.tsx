import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Trash2,
  Edit,
  Eye,
  Search,
  RefreshCw,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Input';
import { DataTable } from '@/admin/components/DataTable';
import { AdminLayout } from '@/admin/layout/AdminLayout';
import {
  getAllProjects,
  createProject,
  updateProject,
  deleteProject,
  getCategories,
} from '@/lib/queries';
import type { PortfolioProjectWithMedia } from '@/types';

export default function AdminPortfolio() {
  const [projects, setProjects] = useState<PortfolioProjectWithMedia[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<PortfolioProjectWithMedia | null>(null);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    Promise.all([getAllProjects(), getCategories()])
      .then(([projects, cats]) => {
        if (!mounted) return;
        setProjects(projects);
        setCategories(cats);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to load projects');
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category?.name?.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const form = e.currentTarget as HTMLFormElement;
      const formData = new FormData(form);
      const input = {
        title: formData.get('title') as string,
        slug: formData.get('slug') as string,
        description: formData.get('description') as string || null,
        category_id: formData.get('category_id') as string || null,
        location: formData.get('location') as string || null,
        shoot_date: formData.get('shoot_date') as string || null,
        is_featured: formData.get('is_featured') === 'on',
        visibility: (formData.get('visibility') as
          | 'draft'
          | 'published'
          | 'archived') || 'draft',
      };
      if (editing) {
        await updateProject(editing.id, input);
      } else {
        await createProject(input);
      }
      setOpen(false);
      setEditing(null);
      setSaving(false);
      // Refresh
      const all = await getAllProjects();
      setProjects(all);
    } catch (err: any) {
      setError(err.message || 'Save failed');
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Archive this project?')) return;
    try {
      await deleteProject(id);
      setProjects(projects.filter((p) => p.id !== id));
    } catch (err: any) {
      setError(err.message || 'Delete failed');
    }
  };

  const handlePublish = async (id: string, current: string) => {
    const next: 'draft' | 'published' | 'archived' =
      current === 'published' ? 'draft' : 'published';
    try {
      await updateProject(id, { visibility: next } as any);
      setProjects(projects.map((p) => (p.id === id ? { ...p, visibility: next } : p)));
    } catch (err: any) {
      setError(err.message || 'Update failed');
    }
  };

  const openCreate = () => {
    setEditing(null);
    setOpen(true);
  };

  const openEdit = (p: PortfolioProjectWithMedia) => {
    setEditing(p);
    setOpen(true);
  };

  return (
    <AdminLayout>
      <Container>
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center mb-8">
          <div>
            <span className="text-[0.85rem] font-body font-medium text-gold uppercase tracking-wider">
              Portfolio Manager
            </span>
            <h1 className="font-display text-2xl font-semibold text-white mb-2">
              Projects
            </h1>
            <p className="text-white/60 text-sm">
              Create, edit, publish and archive portfolio projects.
            </p>
          </div>
          <div className="lg:ml-auto flex gap-3">
            <Button onClick={openCreate}>
              <Plus className="w-4 h-4 mr-2" /> Add Project
            </Button>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-lg border border-red/50 bg-red/10 text-red/90 text-sm">
            {error}
          </div>
        )}

        <div className="flex items-end gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <Input
              placeholder="Search projects…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" onClick={() => window.location.reload()}>
            <RefreshCw className="w-4 h-4 mr-2" /> Refresh
          </Button>
        </div>

        <DataTable
          columns={[
            { key: 'title', label: 'Project' },
            { key: 'category', label: 'Category', render: (_v, row) => row.category?.name || '—' },
            { key: 'location', label: 'Location', render: (v) => v || '—' },
            { key: 'visibility', label: 'Status', render: (v) => (
              <span className={`text-[0.7rem] font-body font-bold px-2 py-0.5 rounded border ${
                v === 'published'
                  ? 'bg-emerald/10 text-emerald-300 border-emerald/30'
                  : v === 'draft'
                  ? 'bg-amber/10 text-amber-300 border-amber/30'
                  : 'bg-slate/10 text-slate-400 border-slate/30'
              }`}>
                {v.charAt(0).toUpperCase() + v.slice(1)}
              </span>
            )},
            { key: 'actions', label: '', render: (_, row) => (
              <div className="flex gap-2">
                <Link to={`/portfolio/${row.slug}`} target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Eye className="w-4 h-4" />
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-white/60 hover:text-gold"
                  onClick={() => openEdit(row)}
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
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-white/60 hover:text-gold"
                  onClick={() => handlePublish(row.id, row.visibility)}
                >
                  {row.visibility === 'published' ? (
                    <Eye className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4 opacity-50" />
                  )}
                </Button>
              </div>
            )},
          ]}
          data={filtered}
          loading={loading}
          rowKey="id"
        />

        <div className="mt-8">
          <h3 className="text-white font-body font-medium mb-4">Project Media & Details</h3>
          <p className="text-white/50 text-sm mb-4">
            Upload images and videos for each project via the Media Manager.
            Media is linked to projects through the portfolio_projects and
            media_assets tables.
          </p>
        </div>

        {/* Create/Edit form modal */}
        <div
          className={`fixed inset-0 z-[50] bg-black/60 backdrop-blur-sm flex items-center justify-center ${
            open ? '' : 'hidden'
          }`}
        >
          <div className="bg-charcoal border border-white/10 rounded-xl p-8 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-xl font-semibold text-white">
                {editing ? 'Edit Project' : 'Add New Project'}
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
                <Input
                  label="Project Title"
                  name="title"
                  defaultValue={editing?.title || ''}
                  required
                />
                <Input
                  label="Slug (URL)"
                  name="slug"
                  defaultValue={editing?.slug || ''}
                  placeholder="wedding-udaipur-palace"
                  required
                />
              </div>
              <Select
                label="Category"
                name="category_id"
                defaultValue={editing?.category_id || ''}
                options={categories.map((c) => ({ value: c.id, label: c.name }))}
              />
              <Input label="Location" name="location" defaultValue={editing?.location || ''} />
              <Input label="Shoot Date" name="shoot_date" type="date" defaultValue={editing?.shoot_date || ''} />
              <TextareaAdmin
                label="Description"
                name="description"
                defaultValue={editing?.description || ''}
              />
              <div className="grid md:grid-cols-2 gap-5">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    name="is_featured"
                    defaultChecked={editing?.is_featured || false}
                    className="w-5 h-5 rounded border-white/20 bg-white/5 text-gold focus:ring-gold"
                  />
                  <label className="text-sm text-white/80">Featured project</label>
                </div>
                <Select
                  label="Visibility"
                  name="visibility"
                  defaultValue={editing?.visibility || 'draft'}
                  options={[
                    { value: 'draft', label: 'Draft' },
                    { value: 'published', label: 'Published' },
                    { value: 'archived', label: 'Archived' },
                  ]}
                />
              </div>
              <div className="flex gap-3 pt-4">
                <Button type="submit" isLoading={saving} className="w-full bg-gold text-ink hover:bg-white">
                  {editing ? 'Update Project' : 'Create Project'}
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => setOpen(false)}
                  className="w-full"
                >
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

function TextareaAdmin({
  label,
  name,
  defaultValue,
}: {
  label: string;
  name: string;
  defaultValue: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-body font-medium text-white/90">{label}</label>
      <textarea
        name={name}
        defaultValue={defaultValue}
        rows={3}
        className="w-full rounded-md border border-white/20 bg-white/5 px-4 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
      />
    </div>
  );
}
