import { ArrowLeft, ArrowRight, Check, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import {
  DEDICATED_SERVICE_PAGES,
  DedicatedServicePage,
  EDUCATIONAL_ARTICLES,
  SERVICE_AREA_COMMUNITIES,
} from '../data/seoContent';
import { ClinicImage } from './ClinicImage';

interface ServicePageViewProps {
  page: DedicatedServicePage;
  onBackHome: () => void;
  onOpenBooking: (serviceId?: string) => void;
  onSelectServicePage: (slug: string) => void;
  onSelectArticle: (slug: string) => void;
}

export function ServicePageView({
  page,
  onBackHome,
  onOpenBooking,
  onSelectServicePage,
  onSelectArticle,
}: ServicePageViewProps) {
  const relatedArticles = EDUCATIONAL_ARTICLES.filter((a) =>
    page.relatedArticleSlugs.includes(a.slug)
  );
  const otherServices = DEDICATED_SERVICE_PAGES.filter((s) => s.slug !== page.slug);

  return (
    <article className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-20">
      {/* Breadcrumb back link */}
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#46584F] hover:text-[#1B4332] transition-colors cursor-pointer mb-8"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to all clinic services</span>
      </button>

      {/* Hero split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-7">
          <p className="text-[13px] font-medium text-[#62746B]">{page.eyebrow}</p>
          <h1
            className="font-display font-medium tracking-[-0.02em] text-[#14201A] leading-[1.1] mt-3"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)', textWrap: 'balance' }}
          >
            {page.h1}
          </h1>
          <p className="mt-5 text-[16px] leading-[1.68] text-[#46584F] max-w-[60ch]">
            {page.intro}
          </p>

          {page.availabilityNote && (
            <p className="mt-5 rounded-xl bg-[#EDF2EF] border border-[#DCE4DF] px-4 py-3.5 text-sm leading-relaxed text-[#46584F]">
              {page.availabilityNote}
            </p>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenBooking(page.bookingServiceId)}
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Book {page.navLabel} Appointment
            </button>
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#14201A] hover:text-[#1B4332] transition-colors underline underline-offset-4 decoration-[#DCE4DF] hover:decoration-[#1B4332] whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
              <span>Call {CLINIC_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          {page.image && (
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#DCE4DF] bg-[#EDF2EF]">
              <ClinicImage
                src={page.image}
                alt={page.imageAlt ?? page.h1}
                fallbackTitle={page.navLabel}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Location & Phone Card */}
          <div className="rounded-2xl bg-white border border-[#DCE4DF] p-6 space-y-3 text-sm">
            <p className="text-xs font-medium text-[#62746B]">Location &amp; Hours</p>
            <div className="flex items-start gap-2.5 text-[#14201A]">
              <MapPin className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold">{CLINIC_INFO.addressLine1}</p>
                <p className="text-[#46584F]">{CLINIC_INFO.addressLine2}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#1B4332] shrink-0" aria-hidden="true" />
              <a
                href={CLINIC_INFO.phoneHref}
                className="font-semibold text-[#14201A] hover:text-[#1B4332] tabular-nums"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
            <p className="pt-2 border-t border-[#EDF2EF] text-xs text-[#62746B] tabular-nums">
              Mon–Fri 8:00 AM–8:00 PM · Sat 9:00 AM–5:00 PM · Sun Closed
            </p>
            <p className="text-xs text-[#62746B]">
              Serving {SERVICE_AREA_COMMUNITIES.join(', ')}.
            </p>
          </div>
        </div>
      </div>

      {/* What it includes & Animals treated */}
      <div className="mt-14 pt-12 border-t border-[#DCE4DF] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-8">
          <h2 className="font-display text-2xl sm:text-[28px] font-medium text-[#14201A]">
            What this service includes
          </h2>
          <ul className="mt-5 space-y-3 text-[15px] text-[#46584F]">
            {page.includes.map((item) => (
              <li key={item} className="flex items-start gap-3 leading-relaxed">
                <Check className="w-4 h-4 text-[#1B4332] mt-1 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4 lg:pl-8 lg:border-l border-[#DCE4DF]">
          <h2 className="font-display text-2xl font-medium text-[#14201A]">
            Animals we treat
          </h2>
          <ul className="mt-4 space-y-2.5 text-[15px] text-[#46584F]">
            {page.animalsTreated.map((animal) => (
              <li key={animal} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="text-[#1B4332] font-bold">·</span>
                <span>{animal}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* What pet owners should expect */}
      <div className="mt-14 pt-12 border-t border-[#DCE4DF]">
        <h2 className="font-display text-2xl sm:text-[28px] font-medium text-[#14201A]">
          What pet owners should expect
        </h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {page.whatToExpect.map((item, idx) => (
            <div
              key={item.step}
              className="rounded-2xl bg-white border border-[#DCE4DF] p-6"
            >
              <span className="text-xs font-medium text-[#62746B] tabular-nums">
                0{idx + 1}.
              </span>
              <h3 className="font-sans text-[15px] font-semibold text-[#14201A] mt-2">
                {item.step}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#46584F]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Example Radiographs */}
      {page.radiographs && page.radiographs.length > 0 && (
        <div className="mt-14 pt-12 border-t border-[#DCE4DF]">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
            <div>
              <h2 className="font-display text-2xl sm:text-[28px] font-medium text-[#14201A]">
                Example post-op TPLO radiographs
              </h2>
              <p className="mt-1.5 text-sm text-[#46584F]">
                Digital X-rays taken on our in-house Raymax DR system following TPLO stabilization.
              </p>
            </div>
            <p className="text-xs text-[#62746B]">
              Performed at Taylor Veterinary Clinic · Patient details anonymized
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {page.radiographs.map((xray) => (
              <figure
                key={xray.src}
                className="overflow-hidden rounded-2xl bg-white border border-[#DCE4DF] flex flex-col"
              >
                <div className="aspect-square w-full bg-[#0E1411] p-3 flex items-center justify-center">
                  <ClinicImage
                    src={xray.src}
                    alt={xray.alt}
                    fallbackTitle={xray.label}
                    className="w-full h-full object-contain"
                  />
                </div>
                <figcaption className="px-5 py-4 border-t border-[#EDF2EF]">
                  <p className="text-sm font-semibold text-[#14201A]">{xray.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#46584F]">
                    {xray.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      {/* Common Q&A */}
      <div className="mt-14 pt-12 border-t border-[#DCE4DF]">
        <h2 className="font-display text-2xl sm:text-[28px] font-medium text-[#14201A]">
          Common questions &amp; answers
        </h2>
        <dl className="mt-6 divide-y divide-[#DCE4DF] rounded-2xl bg-white border border-[#DCE4DF] px-6 sm:px-8">
          {page.faqs.map((faq) => (
            <div key={faq.question} className="py-5">
              <dt className="font-sans text-[15px] font-semibold text-[#14201A]">
                {faq.question}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-[#46584F]">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Related articles */}
      {relatedArticles.length > 0 && (
        <div className="mt-14 pt-12 border-t border-[#DCE4DF]">
          <h2 className="font-display text-2xl font-medium text-[#14201A]">
            Helpful reading from our clinic
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedArticles.map((article) => (
              <button
                key={article.slug}
                type="button"
                onClick={() => onSelectArticle(article.slug)}
                className="group text-left rounded-2xl bg-white border border-[#DCE4DF] hover:border-[#1B4332]/45 p-6 transition-colors cursor-pointer flex flex-col"
              >
                <p className="text-xs font-medium text-[#62746B]">
                  {article.category} · {article.readTime}
                </p>
                <h3 className="font-display text-lg font-medium text-[#14201A] group-hover:text-[#1B4332] mt-2 leading-snug">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm text-[#46584F] leading-relaxed flex-1">
                  {article.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4332]">
                  <span>Read guide</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Explore other service pages */}
      <div className="mt-14 pt-10 border-t border-[#DCE4DF]">
        <p className="text-xs font-medium text-[#62746B] mb-4">Other veterinary services in Red Deer</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
          {otherServices.map((svc) => (
            <button
              key={svc.slug}
              type="button"
              onClick={() => onSelectServicePage(svc.slug)}
              className="text-sm font-medium text-[#14201A] hover:text-[#1B4332] underline underline-offset-4 decoration-[#DCE4DF] hover:decoration-[#1B4332] cursor-pointer whitespace-nowrap"
            >
              {svc.navLabel}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}
