import { useState, useEffect } from 'react';
import { Save, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Input } from '@/components/ui/Input';
import { DataTable } from '@/admin/components/DataTable';
import { AdminLayout } from '@/admin/layout/AdminLayout';
import {
  getAllSiteSettings,
  upsertSiteSetting,
} from '@/lib/queries';
import type { SiteSetting } from '@/lib/queries';

export default function AdminContent() {
  const [settings, setSettings] = useState<SiteSetting[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [edited, setEdited] = useState<Record<string, string>>({});
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    getAllSiteSettings()
      .then((rows) => {
        if (!mounted) return;
        setSettings(rows);
        setEdited(Object.fromEntries(rows.map((r) => [r.key, r.value])));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to load settings');
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleSave = async (key: string, value: string) => {
    setSaving(true);
    try {
      await upsertSiteSetting({ key, value });
      setEdited((prev) => ({ ...prev, [key]: value }));
      setError('');
    } catch (err: any) {
      setError(err.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout>
      <Container>
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center mb-8">
          <div>
            <span className="text-[0.85rem] font-body font-medium text-gold uppercase tracking-wider">
              Site Content Manager
            </span>
            <h1 className="font-display text-2xl font-semibold text-white mb-2">
              Editable Content
            </h1>
            <p className="text-white/60 text-sm">
              Edit homepage hero text, about content, contact details and social links.
            </p>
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
              { key: 'key', label: 'Setting Key' },
              { key: 'group', label: 'Group', render: (v) => v || '—' },
              { key: 'value', label: 'Value', render: (_v, row) => {
                  const cur = edited[row.key] ?? row.value;
                  return (
                    <Input
                      value={cur}
                      onChange={(e) => setEdited((prev) => ({ ...prev, [row.key]: e.target.value }))}
                      className="w-full text-sm bg-transparent border-none focus:ring-0 text-white/90"
                    />
                  );
                }},
              { key: 'actions', label: '', render: (_, row) => (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-auto px-3"
                  onClick={() => handleSave(row.key, edited[row.key] ?? row.value)}
                  isLoading={saving}
                >
                  <Save className="w-4 h-4" />
                </Button>
              )},
            ]}
            data={settings}
            loading={loading}
            rowKey="key"
          />
        </div>

        <div className="bg-charcoal/30 rounded-xl border border-white/10 p-8">
          <h3 className="text-white font-body font-medium mb-4">Available Editable Keys</h3>
          <p className="text-white/60 text-sm mb-4">
            These keys power public content. Add values here and reference them
            in your site settings.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { key: 'hero_headline', label: 'Homepage Hero Headline' },
              { key: 'hero_subhead', label: 'Homepage Hero Subhead' },
              { key: 'about_title', label: 'About Page Title' },
              { key: 'contact_email', label: 'Contact Email' },
              { key: 'contact_phone', label: 'Contact Phone' },
              { key: 'instagram_url', label: 'Instagram URL' },
              { key: 'business_location', label: 'Business Location' },
            ].map((item) => (
              <div key={item.key} className="p-4 rounded-lg border border-white/10 bg-white/5">
                <div className="text-xs font-body font-medium text-gold uppercase tracking-wider mb-1">
                  {item.key}
                </div>
                <div className="text-white text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center gap-3">
          <Button
            variant="outline"
            onClick={() => window.location.reload()}
            disabled={saving}
          >
            <RefreshCw className="w-4 h-4 mr-2" /> Refresh
          </Button>
          <p className="text-xs text-white/50">
            Values are saved to Supabase site_settings table. Changes appear on
            the public site immediately.
          </p>
        </div>
      </Container>
    </AdminLayout>
  );
}
