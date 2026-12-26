import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryPhoto } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface ClinicGalleryProps {
  photos: GalleryPhoto[];
}

export function ClinicGallery({ photos }: ClinicGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, photos.length]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group text-left bg-white border border-[#DCE4DF] hover:border-[#1B4332]/45 rounded-xl overflow-hidden transition-colors cursor-pointer flex flex-col"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#EDF2EF]">
              <ClinicImage
                src={photo.src}
                alt={photo.alt}
                fallbackTitle={photo.title}
                className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-3.5 sm:p-4">
              <p className="text-sm font-medium text-[#14201A] group-hover:text-[#1B4332] transition-colors">
                {photo.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox modal */}
      {activePhoto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div
            className="fixed inset-0 bg-[#0D1712]/85 backdrop-blur-[2px]"
            onClick={() => setActiveIndex(null)}
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-4xl bg-white rounded-2xl overflow-hidden border border-[#DCE4DF]">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#DCE4DF]">
              <div className="text-xs font-medium text-[#62746B] tabular-nums">
                <span>{activeIndex + 1} / {photos.length}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span className="text-[#14201A]">{activePhoto.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo viewer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#DCE4DF] text-[#14201A] hover:bg-[#EDF2EF] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative bg-[#14201A] aspect-[4/3] max-h-[65vh] w-full flex items-center justify-center overflow-hidden">
              <ClinicImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackTitle={activePhoto.title}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + photos.length) % photos.length)
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#14201A] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#14201A] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-4 bg-white border-t border-[#DCE4DF]">
              <p className="text-sm text-[#46584F]">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
