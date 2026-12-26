import { ArrowLeft, ArrowRight, Check, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import {
  DEDICATED_SERVICE_PAGES,
  EDUCATIONAL_ARTICLES,
  EducationalArticle,
} from '../data/seoContent';
import { ClinicImage } from './ClinicImage';

interface ArticleViewProps {
  article: EducationalArticle;
  onBackHome: () => void;
  onOpenBooking: (serviceId?: string) => void;
  onSelectServicePage: (slug: string) => void;
  onSelectArticle: (slug: string) => void;
}

export function ArticleView({
  article,
  onBackHome,
  onOpenBooking,
  onSelectServicePage,
  onSelectArticle,
}: ArticleViewProps) {
  const relatedService = DEDICATED_SERVICE_PAGES.find(
    (s) => s.slug === article.relatedServiceSlug
  );
  const moreArticles = EDUCATIONAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <article className="max-w-[920px] mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-20">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#46584F] hover:text-[#1B4332] transition-colors cursor-pointer mb-8"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to home &amp; guides</span>
      </button>

      <header>
        <p className="text-[13px] font-medium text-[#62746B]">
          {article.category} · {article.readTime} · Reviewed by {article.reviewedBy}
        </p>
        <h1
          className="font-display font-medium tracking-[-0.02em] text-[#14201A] leading-[1.12] mt-3"
          style={{ fontSize: 'clamp(1.95rem, 3.6vw, 2.85rem)', textWrap: 'balance' }}
        >
          {article.title}
        </h1>
        <p className="mt-5 text-[17px] leading-[1.68] text-[#46584F]">
          {article.summary}
        </p>
      </header>

      <div className="mt-8 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#DCE4DF] bg-[#EDF2EF]">
        <ClinicImage
          src={article.image}
          alt={article.imageAlt}
          fallbackTitle={article.title}
          loading="eager"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Key takeaways */}
      <div className="mt-8 rounded-2xl bg-[#EDF2EF] border border-[#DCE4DF] p-6 sm:p-7">
        <p className="text-xs font-semibold text-[#1B4332] mb-3">Quick takeaways</p>
        <ul className="space-y-2.5 text-sm leading-relaxed text-[#14201A]">
          {article.keyTakeaways.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Article body */}
      <div className="mt-10 space-y-9">
        {article.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-2xl font-medium text-[#14201A]">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-3.5 text-[15.5px] leading-[1.72] text-[#46584F]">
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {section.bullets && (
              <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-[#46584F]">
                {section.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[#1B4332] font-bold">·</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Clinic CTA */}
      <div className="mt-12 rounded-2xl bg-white border border-[#DCE4DF] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <h3 className="font-display text-xl font-medium text-[#14201A]">
            Have questions about your pet?
          </h3>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#62746B]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
              {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
            </span>
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-[#14201A] hover:text-[#1B4332] tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
              {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking(article.bookingServiceId)}
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            {article.ctaLabel}
          </button>
          {relatedService && (
            <button
              type="button"
              onClick={() => onSelectServicePage(relatedService.slug)}
              className="inline-flex items-center gap-1 text-sm font-medium text-[#1B4332] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              <span>{relatedService.navLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* More guides */}
      <div className="mt-14 pt-10 border-t border-[#DCE4DF]">
        <h3 className="font-sans text-xs font-semibold text-[#62746B] mb-5">
          More pet health guides
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {moreArticles.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => onSelectArticle(item.slug)}
              className="group text-left rounded-xl bg-white border border-[#DCE4DF] hover:border-[#1B4332]/45 p-5 transition-colors cursor-pointer"
            >
              <p className="text-[11px] font-medium text-[#62746B]">{item.category}</p>
              <p className="font-display text-[17px] font-medium text-[#14201A] group-hover:text-[#1B4332] mt-1.5 leading-snug">
                {item.title}
              </p>
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}
