import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/schoolData';
import SchoolImage from './SchoolImage';

interface LightboxModalProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export default function LightboxModal({
  items,
  currentIndex,
  onClose,
  onSelectIndex,
}: LightboxModalProps) {
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectIndex((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onSelectIndex((currentIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, currentIndex, items.length, onClose, onSelectIndex]);

  if (!isOpen || currentIndex === null) return null;
  const item = items[currentIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 bg-[#1C1917]/92 flex flex-col items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between text-[#FAF8F4]">
          <p className="text-xs tracking-wide tabular-nums text-[#DDD6CB]">
            Photo {currentIndex + 1} of {items.length}
            <span aria-hidden="true" className="mx-2">·</span>
            <span className="capitalize">{item.category}</span>
          </p>
          <button
            type="button"
            aria-label="Close photo viewer"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[#FAF8F4] hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative aspect-[4/3] w-full bg-black/40 rounded-lg overflow-hidden">
          <SchoolImage
            src={item.image}
            alt={item.title}
            objectPosition={item.objectPosition || 'center center'}
            loading="eager"
            className="w-full h-full object-contain"
          />
          {items.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => onSelectIndex((currentIndex - 1 + items.length) % items.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#1C1917]/75 hover:bg-[#5C0F1E] text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => onSelectIndex((currentIndex + 1) % items.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#1C1917]/75 hover:bg-[#5C0F1E] text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="text-[#FAF8F4] space-y-1">
          <h3 className="font-serif text-xl font-medium">{item.title}</h3>
          <p className="text-sm text-[#DDD6CB] leading-relaxed">{item.caption}</p>
        </div>
      </div>
    </div>
  );
}
