import { useState, useEffect, FormEvent } from 'react';
import { CheckCircle2, Phone } from 'lucide-react';
import { APPOINTMENT_SERVICE_OPTIONS, CLINIC_INFO } from '../data/clinicData';

interface AppointmentFormProps {
  initialServiceId?: string;
  compact?: boolean;
  onSuccessDone?: () => void;
}

interface FormValues {
  ownerName: string;
  email: string;
  phone: string;
  petName: string;
  species: string;
  serviceId: string;
  preferredTime: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface SubmittedRequest {
  reference: string;
  ownerName: string;
  petName: string;
  species: string;
  serviceTitle: string;
  preferredTime: string;
  email: string;
  phone: string;
}

const SPECIES_OPTIONS = ['Dog', 'Cat', 'Rabbit', 'Bird / Exotic', 'Other'];
const TIME_WINDOWS = [
  'Next available',
  'Weekday morning (8 AM – 12 PM)',
  'Weekday afternoon (12 PM – 5 PM)',
  'Weekday evening (5 PM – 8 PM)',
  'Saturday (9 AM – 5 PM)',
];

function generateReference(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `TVC-${num}`;
}

export function AppointmentForm({
  initialServiceId,
  compact = false,
  onSuccessDone,
}: AppointmentFormProps) {
  const [values, setValues] = useState<FormValues>({
    ownerName: '',
    email: '',
    phone: '',
    petName: '',
    species: 'Dog',
    serviceId: initialServiceId || 'vaccinations',
    preferredTime: 'Next available',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedRequest | null>(null);

  useEffect(() => {
    if (initialServiceId) {
      setValues((prev) => ({ ...prev, serviceId: initialServiceId }));
    }
  }, [initialServiceId]);

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.ownerName.trim()) {
      next.ownerName = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      next.phone = 'Please enter a 10-digit phone number.';
    }
    if (!values.petName.trim()) {
      next.petName = 'Please share your pet’s name.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const serviceTitle =
      APPOINTMENT_SERVICE_OPTIONS.find((s) => s.id === values.serviceId)?.label ??
      'General Consultation';

    setSubmitted({
      reference: generateReference(),
      ownerName: values.ownerName.trim(),
      petName: values.petName.trim(),
      species: values.species,
      serviceTitle,
      preferredTime: values.preferredTime,
      email: values.email.trim(),
      phone: values.phone.trim(),
    });
  };

  if (submitted) {
    return (
      <div className="space-y-5 py-2" role="status" aria-live="polite">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display text-2xl font-medium text-[#14201A]">
              Request received for {submitted.petName}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#46584F]">
              Thank you, {submitted.ownerName}. Our front desk will confirm your appointment window by phone or email during clinic hours.
            </p>
          </div>
        </div>

        <dl className="bg-[#F6F8F7] border border-[#DCE4DF] rounded-xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
          <div>
            <dt className="text-xs text-[#62746B]">Reference</dt>
            <dd className="font-medium text-[#14201A] tabular-nums mt-0.5">{submitted.reference}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#62746B]">Service</dt>
            <dd className="font-medium text-[#14201A] mt-0.5">{submitted.serviceTitle}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#62746B]">Preferred time</dt>
            <dd className="font-medium text-[#14201A] mt-0.5">{submitted.preferredTime}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#62746B]">Pet</dt>
            <dd className="font-medium text-[#14201A] mt-0.5">
              {submitted.petName} · {submitted.species}
            </dd>
          </div>
        </dl>

        <p className="text-xs text-[#62746B] leading-relaxed">
          For same-day urgent or emergency concerns, please call us directly at{' '}
          <a href={CLINIC_INFO.phoneHref} className="font-medium text-[#1B4332] hover:underline tabular-nums">
            {CLINIC_INFO.phoneDisplay}
          </a>
          . Note: this preview form does not transmit live emails until connected to your clinic inbox.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setValues((prev) => ({ ...prev, petName: '', notes: '' }));
            }}
            className="px-4 py-2.5 text-sm font-medium text-[#14201A] border border-[#DCE4DF] hover:bg-[#EDF2EF] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            Submit Another Request
          </button>
          {onSuccessDone && (
            <button
              type="button"
              onClick={onSuccessDone}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Done
            </button>
          )}
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#14201A] placeholder:text-[#62746B]/70 transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 focus:border-[#1B4332]';

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-4' : 'space-y-5'}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`owner-name-${compact ? 'm' : 'p'}`} className="block text-xs font-medium text-[#46584F] mb-1.5">
            Your name
          </label>
          <input
            id={`owner-name-${compact ? 'm' : 'p'}`}
            type="text"
            autoComplete="name"
            value={values.ownerName}
            onChange={(e) => updateField('ownerName', e.target.value)}
            placeholder="Alex Morgan"
            className={`${inputBase} ${errors.ownerName ? 'border-[#9B2C2C]' : 'border-[#DCE4DF]'}`}
          />
          {errors.ownerName && (
            <p className="mt-1 text-xs text-[#9B2C2C]">{errors.ownerName}</p>
          )}
        </div>

        <div>
          <label htmlFor={`phone-${compact ? 'm' : 'p'}`} className="block text-xs font-medium text-[#46584F] mb-1.5">
            Phone number
          </label>
          <input
            id={`phone-${compact ? 'm' : 'p'}`}
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="(403) 555-0192"
            className={`${inputBase} tabular-nums ${errors.phone ? 'border-[#9B2C2C]' : 'border-[#DCE4DF]'}`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#9B2C2C]">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`email-${compact ? 'm' : 'p'}`} className="block text-xs font-medium text-[#46584F] mb-1.5">
            Email address
          </label>
          <input
            id={`email-${compact ? 'm' : 'p'}`}
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="you@example.com"
            className={`${inputBase} ${errors.email ? 'border-[#9B2C2C]' : 'border-[#DCE4DF]'}`}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#9B2C2C]">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor={`pet-name-${compact ? 'm' : 'p'}`} className="block text-xs font-medium text-[#46584F] mb-1.5">
            Pet’s name
          </label>
          <input
            id={`pet-name-${compact ? 'm' : 'p'}`}
            type="text"
            value={values.petName}
            onChange={(e) => updateField('petName', e.target.value)}
            placeholder="Maple"
            className={`${inputBase} ${errors.petName ? 'border-[#9B2C2C]' : 'border-[#DCE4DF]'}`}
          />
          {errors.petName && (
            <p className="mt-1 text-xs text-[#9B2C2C]">{errors.petName}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`species-${compact ? 'm' : 'p'}`} className="block text-xs font-medium text-[#46584F] mb-1.5">
            Pet type
          </label>
          <select
            id={`species-${compact ? 'm' : 'p'}`}
            value={values.species}
            onChange={(e) => updateField('species', e.target.value)}
            className={`${inputBase} border-[#DCE4DF]`}
          >
            {SPECIES_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`service-${compact ? 'm' : 'p'}`} className="block text-xs font-medium text-[#46584F] mb-1.5">
            Service needed
          </label>
          <select
            id={`service-${compact ? 'm' : 'p'}`}
            value={values.serviceId}
            onChange={(e) => updateField('serviceId', e.target.value)}
            className={`${inputBase} border-[#DCE4DF]`}
          >
            {APPOINTMENT_SERVICE_OPTIONS.map((svc) => (
              <option key={svc.id} value={svc.id}>
                {svc.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`time-${compact ? 'm' : 'p'}`} className="block text-xs font-medium text-[#46584F] mb-1.5">
          Preferred time window
        </label>
        <select
          id={`time-${compact ? 'm' : 'p'}`}
          value={values.preferredTime}
          onChange={(e) => updateField('preferredTime', e.target.value)}
          className={`${inputBase} border-[#DCE4DF]`}
        >
          {TIME_WINDOWS.map((windowLabel) => (
            <option key={windowLabel} value={windowLabel}>
              {windowLabel}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={`notes-${compact ? 'm' : 'p'}`} className="block text-xs font-medium text-[#46584F] mb-1.5">
          Reason for visit (optional)
        </label>
        <textarea
          id={`notes-${compact ? 'm' : 'p'}`}
          rows={compact ? 2 : 3}
          value={values.notes}
          onChange={(e) => updateField('notes', e.target.value)}
          placeholder="Annual vaccines, limping since Tuesday, grooming trim, etc."
          className={`${inputBase} border-[#DCE4DF] resize-none`}
        />
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button
          type="submit"
          className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
        >
          Request Appointment
        </button>

        <div className="flex items-center gap-2 text-xs text-[#62746B]">
          <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            Urgent? Call{' '}
            <a href={CLINIC_INFO.phoneHref} className="font-medium text-[#14201A] hover:underline tabular-nums">
              {CLINIC_INFO.phoneDisplay}
            </a>
          </span>
        </div>
      </div>
    </form>
  );
}
