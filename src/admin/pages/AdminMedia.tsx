import { useState, useEffect } from 'react';
import { Upload, Image, Video, Trash2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { DataCard } from '@/admin/components/DataTable';
import { AdminLayout } from '@/admin/layout/AdminLayout';
import { getMediaAssets } from '@/lib/queries';
import { getSupabaseClientSafe } from '@/lib/supabase';
import type { MediaAsset } from '@/types';

export default function AdminMedia() {
  const [media, setMedia] = useState<MediaAsset[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    getMediaAssets()
      .then((rows) => {
        if (!mounted) return;
        setMedia(rows);
      })
      .catch((err) => {
        setError(err.message || 'Failed to load media');
      });
    return () => {
      mounted = false;
    };
  }, []);

  const images = media.filter((m) => m.kind === 'image').length;
  const videos = media.filter((m) => m.kind === 'video').length;

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this media asset?')) return;
    try {
      // Delete via Supabase
      const supabase = getSupabaseClientSafe();
      if (!supabase) throw new Error('Supabase not configured');
      const { error } = await supabase.from('media_assets').delete().eq('id', id);
      if (error) throw error;
      setMedia(media.filter((m) => m.id !== id));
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
              Media Manager
            </span>
            <h1 className="font-display text-2xl font-semibold text-white mb-2">
              Media Library
            </h1>
            <p className="text-white/60 text-sm">
              Upload, view and organise images and videos used across the site.
            </p>
          </div>
          <div className="lg:ml-auto">
            <Button variant="outline" disabled>
              <Upload className="w-4 h-4 mr-2" /> Upload Media
            </Button>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-lg border border-red/50 bg-red/10 text-red/90 text-sm">
            {error}
          </div>
        )}

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <DataCard title="Total Assets" value={media.length} icon={<Image className="w-5 h-5" />} />
          <DataCard title="Images" value={images} icon={<Image className="w-5 h-5" />} />
          <DataCard title="Videos" value={videos} icon={<Video className="w-5 h-5" />} />
          <DataCard title="Unused" value="0" icon={<RefreshCw className="w-5 h-5" />} />
        </div>

        <div className="bg-charcoal/30 rounded-xl border border-white/10 p-8">
          <h3 className="text-white font-body font-medium mb-6">Media Assets</h3>
          <p className="text-white/60 text-sm mb-4">
            Media is stored in Supabase Storage and referenced through the
            media_assets table. Use the upload button to add new files.
          </p>
          {media.length === 0 ? (
            <p className="text-white/50 text-sm">No media assets uploaded yet.</p>
          ) : (
            <div className="grid md:grid-cols-4 gap-4">
              {media.map((m) => (
                <div key={m.id} className="group relative rounded-lg border border-white/10 overflow-hidden">
                  <img
                    src={m.file_url}
                    alt={m.alt_text || m.name}
                    className="w-full h-32 object-cover group-hover:opacity-80 transition-opacity"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity p-3">
                    <div className="text-white text-sm font-medium mb-1">{m.name}</div>
                    <div className="text-[0.7rem] text-white/60 mb-3">{m.kind}</div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(m.id)}
                      className="w-auto h-auto p-1.5 text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 p-8 rounded-xl border border-white/10 bg-white/5">
          <h3 className="text-white font-body font-medium mb-4">Upload Instructions</h3>
          <ul className="space-y-2 text-white/60 text-sm list-disc pl-5">
            <li>Images: JPEG, PNG, WebP (max 10MB each)</li>
            <li>Videos: MP4, WebM (max 100MB each)</li>
            <li>Alt text and captions improve accessibility and SEO</li>
            <li>Mark an image as cover to use it as a project thumbnail</li>
          </ul>
        </div>
      </Container>
    </AdminLayout>
  );
}
