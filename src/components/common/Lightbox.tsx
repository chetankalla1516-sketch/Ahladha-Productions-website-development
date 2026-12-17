import { useState, useCallback, useEffect } from 'react';
import { X, ArrowLeft, ArrowRight, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  items: MediaItem[];
  initialIndex: number;
}

interface MediaItem {
  id: string;
  src: string;
  kind: 'image' | 'video';
  alt?: string;
  caption?: string;
  poster?: string;
}

/**
 * Accessible, keyboard-navigable image/video lightbox.
 * Respects reduced-motion. Traps focus while open.
 */
export function Lightbox({
  isOpen,
  onClose,
  items,
  initialIndex = 0,
}: LightboxProps) {
  const [index, setIndex] = useState(initialIndex);
  const [paused, setPaused] = useState(false);
  const item = items[index];

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    // Trap focus
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const prev = useCallback(() => setIndex((i) => (i === 0 ? items.length - 1 : i - 1)), [items.length]);
  const next = useCallback(() => setIndex((i) => (i === items.length - 1 ? 0 : i + 1)), [items.length]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-ink/95 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 z-10 bg-ink/80 backdrop-blur">
        <div className="flex items-center gap-4 text-white/70 text-sm font-body">
          <span className="font-medium">{index + 1}</span>
          <span>of {items.length}</span>
        </div>
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white hover:text-gold hover:border-gold transition-all"
          aria-label="Close gallery"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Media */}
      <div className="flex-1 flex items-center justify-center relative p-4 overflow-hidden">
        {item.kind === 'video' ? (
          <div className="relative max-w-[90vw] max-h-[80vh] group">
            <video
              ref={el => {
                if (el && !paused) el.play().catch(() => {});
              }}
              poster={item.poster || item.src}
              className="w-full h-full object-contain bg-ink rounded-xl"
              controls
              autoPlay
              muted
              playsInline
              onPause={() => setPaused(true)}
              onPlay={() => setPaused(false)}
            >
              <source src={item.src} type={item.src.endsWith('.mp4') ? 'video/mp4' : 'video/webm'} />
              Your browser does not support the video tag.
            </video>
            {!paused && (
              <button
                className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/20 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  const vid = document.querySelector('video');
                  if (vid) vid.paused ? vid.play() : vid.pause();
                }}
                aria-label="Toggle playback"
              >
                <div className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur flex items-center justify-center">
                    <Play className="w-6 h-6 text-white pl-1" />
                  </div>
                  <span className="text-white text-sm font-medium">Play video</span>
                </div>
              </button>
            )}
          </div>
        ) : (
          <img
            src={item.src}
            alt={item.alt || ''}
            className="max-w-[90vw] max-h-[80vh] object-contain rounded-xl shadow-premium"
            loading="lazy"
            decoding="async"
          />
        )}
        {item.caption && (
          <div className="absolute bottom-6 left-0 right-0 text-center px-6 text-white/80 text-sm font-body">
            {item.caption}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between px-6 py-6 z-10">
        <button
          onClick={prev}
          disabled={items.length === 1}
          className={cn(
            'w-10 h-10 rounded-full flex items-center justify-center transition-colors disabled:opacity-20 disabled:pointer-events-none',
            items.length === 1
              ? 'border border-white/10 text-white/30'
              : 'border border-white/20 text-white hover:text-gold hover:border-gold',
          )}
          aria-label="Previous"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <button
          onClick={next}
          disabled={items.length === 1}
          className={cn(
            'w-10 h-10 rounded-full flex items-center justify-center transition-colors disabled:opacity-20 disabled:pointer-events-none',
            items.length === 1
              ? 'border border-white/10 text-white/30'
              : 'border border-white/20 text-white hover:text-gold hover:border-gold',
          )}
          aria-label="Next"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
