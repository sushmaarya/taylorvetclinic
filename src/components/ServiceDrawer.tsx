import { useEffect } from 'react';
import { X, Check, Clock, ArrowRight } from 'lucide-react';
import { ClinicService } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface ServiceDrawerProps {
  service: ClinicService | null;
  onClose: () => void;
  onBookService: (serviceId: string) => void;
}

export function ServiceDrawer({ service, onClose, onBookService }: ServiceDrawerProps) {
  useEffect(() => {
    if (!service) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#14201A]/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg bg-white h-full overflow-y-auto border-l border-[#DCE4DF] flex flex-col">
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[#DCE4DF] px-6 py-4 flex items-center justify-between gap-4">
          <div className="text-xs font-medium text-[#62746B] tabular-nums">
            <span>{service.number}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{service.categoryLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCE4DF] text-[#14201A] hover:bg-[#EDF2EF] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 flex-1 space-y-7">
          {service.image && (
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCE4DF]">
              <ClinicImage
                src={service.image}
                alt={service.imageAlt ?? service.title}
                fallbackTitle={service.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div>
            <h2
              id="service-drawer-title"
              className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#14201A]"
            >
              {service.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#46584F]">
              {service.fullDescription}
            </p>
          </div>

          <div className="pt-5 border-t border-[#DCE4DF] grid grid-cols-1 gap-4">
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#1B4332] mt-1 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-[#62746B]">Typical visit timing</p>
                <p className="text-sm text-[#14201A] mt-0.5 tabular-nums">{service.visitDuration}</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-[#62746B]">Recommended for</p>
              <p className="text-sm text-[#14201A] mt-0.5">{service.recommendedFor}</p>
            </div>
            {service.availabilityNote && (
              <div className="rounded-xl bg-[#EDF2EF] border border-[#DCE4DF] p-4 text-xs leading-relaxed text-[#46584F]">
                {service.availabilityNote}
              </div>
            )}
          </div>

          <div className="pt-5 border-t border-[#DCE4DF]">
            <h3 className="font-sans text-sm font-semibold text-[#14201A] mb-3.5">
              What is included
            </h3>
            <ul className="space-y-3">
              {service.included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#46584F] leading-relaxed">
                  <Check className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="sticky bottom-0 bg-[#F6F8F7] border-t border-[#DCE4DF] px-6 py-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-medium text-[#46584F] hover:text-[#14201A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Back to services
          </button>
          <button
            type="button"
            onClick={() => onBookService(service.id)}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Book This Service</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
