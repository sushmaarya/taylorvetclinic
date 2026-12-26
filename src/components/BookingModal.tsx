import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AppointmentForm } from './AppointmentForm';

interface BookingModalProps {
  isOpen: boolean;
  initialServiceId?: string;
  onClose: () => void;
}

export function BookingModal({ isOpen, initialServiceId, onClose }: BookingModalProps) {
  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#14201A]/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto bg-white border border-[#DCE4DF] rounded-2xl">
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[#DCE4DF] px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <h2
              id="booking-modal-title"
              className="font-display text-xl sm:text-2xl font-medium text-[#14201A]"
            >
              Request an appointment
            </h2>
            <p className="text-xs text-[#62746B] mt-0.5">
              Red Deer clinic · Mon–Fri 8 AM–8 PM, Sat 9 AM–5 PM
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCE4DF] text-[#14201A] hover:bg-[#EDF2EF] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          <AppointmentForm
            initialServiceId={initialServiceId}
            compact
            onSuccessDone={onClose}
          />
        </div>
      </div>
    </div>
  );
}
