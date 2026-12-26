import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  Mail,
  Phone,
  ShoppingBag,
} from 'lucide-react';
import {
  ADDITIONAL_SERVICES,
  CLINIC_HOURS,
  CLINIC_INFO,
  CLINIC_SERVICES,
  FULL_SERVICES_DIRECTORY,
  GALLERY_PHOTOS,
  ONLINE_STORE_INFO,
  REPUTATION_THEMES,
  SERVICE_FILTERS,
  SPAY_NEUTER_BENEFITS,
  SUPPORT_STAFF,
  TEAM_MEMBERS,
  VACCINATION_SCHEDULE,
  VISIT_GUIDE_TABS,
  ClinicService,
  ServiceCategory,
  getClinicStatus,
} from './data/clinicData';
import { Header } from './components/Header';
import { ClinicImage } from './components/ClinicImage';
import { ClinicGallery } from './components/ClinicGallery';
import { ServiceDrawer } from './components/ServiceDrawer';
import { BookingModal } from './components/BookingModal';
import { AppointmentForm } from './components/AppointmentForm';
import { ServicePageView } from './components/ServicePageView';
import { ArticleView } from './components/ArticleView';
import {
  DEDICATED_SERVICE_PAGES,
  EDUCATIONAL_ARTICLES,
  TPLO_RADIOGRAPHS,
} from './data/seoContent';

const HOME_SEO_TITLE = 'Taylor Veterinary Clinic | Veterinarian in Red Deer, AB';
const HOME_SEO_DESCRIPTION =
  'Taylor Veterinary Clinic in Red Deer, Alberta offers compassionate dog and cat care, orthopedic & general surgery (TPLO/ACL, fracture repair), vaccinations, dental care, and urgent care. Call (403) 343-0888.';

type ActiveRoute =
  | { type: 'home' }
  | { type: 'service'; slug: string }
  | { type: 'article'; slug: string };

function parseHashRoute(): ActiveRoute {
  const hash = window.location.hash;
  if (hash.startsWith('#/services/')) {
    const slug = hash.replace('#/services/', '').trim();
    if (DEDICATED_SERVICE_PAGES.some((s) => s.slug === slug)) {
      return { type: 'service', slug };
    }
  }
  if (hash.startsWith('#/guides/')) {
    const slug = hash.replace('#/guides/', '').trim();
    if (EDUCATIONAL_ARTICLES.some((a) => a.slug === slug)) {
      return { type: 'article', slug };
    }
  }
  return { type: 'home' };
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [selectedService, setSelectedService] = useState<ClinicService | null>(null);
  const [activeGuideId, setActiveGuideId] = useState<string>(VISIT_GUIDE_TABS[0].id);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState<string | undefined>(undefined);
  const [copiedField, setCopiedField] = useState<'address' | 'phone' | null>(null);

  const [route, setRoute] = useState<ActiveRoute>(() =>
    typeof window !== 'undefined' ? parseHashRoute() : { type: 'home' }
  );

  const clinicStatus = useMemo(() => getClinicStatus(), []);

  const activeServicePage = useMemo(
    () =>
      route.type === 'service'
        ? DEDICATED_SERVICE_PAGES.find((s) => s.slug === route.slug) ?? null
        : null,
    [route]
  );

  const activeArticle = useMemo(
    () =>
      route.type === 'article'
        ? EDUCATIONAL_ARTICLES.find((a) => a.slug === route.slug) ?? null
        : null,
    [route]
  );

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    let nextTitle = HOME_SEO_TITLE;
    let nextDesc = HOME_SEO_DESCRIPTION;
    if (activeServicePage) {
      nextTitle = activeServicePage.seoTitle;
      nextDesc = activeServicePage.seoDescription;
    } else if (activeArticle) {
      nextTitle = activeArticle.seoTitle;
      nextDesc = activeArticle.seoDescription;
    }
    document.title = nextTitle;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', nextDesc);
    }
  }, [activeServicePage, activeArticle]);

  const navigateToServicePage = (slug: string) => {
    setSelectedService(null);
    window.location.hash = `#/services/${slug}`;
    setRoute({ type: 'service', slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToArticle = (slug: string) => {
    setSelectedService(null);
    window.location.hash = `#/guides/${slug}`;
    setRoute({ type: 'article', slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHomeSection = (sectionId: string) => {
    setSelectedService(null);
    if (route.type !== 'home') {
      setRoute({ type: 'home' });
      window.history.replaceState(null, '', sectionId === 'top' ? '#top' : `#${sectionId}`);
      window.setTimeout(() => {
        if (sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const filteredServices = useMemo(() => {
    if (activeCategory === 'all') return CLINIC_SERVICES;
    return CLINIC_SERVICES.filter((svc) => svc.category === activeCategory);
  }, [activeCategory]);

  const activeGuide = useMemo(
    () => VISIT_GUIDE_TABS.find((tab) => tab.id === activeGuideId) ?? VISIT_GUIDE_TABS[0],
    [activeGuideId]
  );

  const openBooking = (serviceId?: string) => {
    setSelectedService(null);
    setBookingServiceId(serviceId);
    setBookingOpen(true);
  };

  const handleCopy = async (field: 'address' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F6F8F7] text-[#14201A]">
      <Header
        onOpenBooking={openBooking}
        onNavigateHomeSection={navigateHomeSection}
      />

      <main className="flex-1">
        {activeServicePage ? (
          <ServicePageView
            page={activeServicePage}
            onBackHome={() => navigateHomeSection('services')}
            onOpenBooking={openBooking}
            onSelectServicePage={navigateToServicePage}
            onSelectArticle={navigateToArticle}
          />
        ) : activeArticle ? (
          <ArticleView
            article={activeArticle}
            onBackHome={() => navigateHomeSection('guides')}
            onOpenBooking={openBooking}
            onSelectServicePage={navigateToServicePage}
            onSelectArticle={navigateToArticle}
          />
        ) : (
        <>
        {/* Hero Section */}
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <p className="text-[13px] font-medium text-[#62746B]">
                <span>Veterinarian in Red Deer, AB</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>Serving families since {CLINIC_INFO.established}</span>
              </p>

              <h1
                className="font-display font-medium tracking-[-0.02em] text-[#14201A] leading-[1.08] mt-4"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)', textWrap: 'balance' }}
              >
                Compassionate care for dogs &amp; cats—including orthopedic surgery
              </h1>

              <p className="mt-5 text-[16px] leading-[1.65] text-[#46584F] max-w-[54ch]">
                A locally owned veterinary clinic in Red Deer, Alberta providing preventive medicine, vaccinations, spay &amp; neuter, dental cleaning, Raymax DR digital X-rays, orthopedic &amp; general surgery (TPLO/ACL, fracture repair, foreign-body surgery), urgent and emergency care during regular hours, and routine exotic pet exams.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Book Appointment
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

            <div className="lg:col-span-6">
              <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[430px] overflow-hidden rounded-2xl border border-[#DCE4DF] bg-[#EDF2EF]">
                <ClinicImage
                  src={CLINIC_INFO.heroImage}
                  alt="Happy terrier bounding across crisp Alberta snow — Taylor Veterinary Clinic"
                  fallbackTitle="Taylor Veterinary Clinic"
                  loading="eager"
                  className="w-full h-full object-cover object-[62%_45%]"
                />
              </div>
            </div>
          </div>

          {/* 4-column practical clinic strip directly beneath hero split */}
          <div className="mt-10 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#DCE4DF] divide-y sm:divide-y-0 sm:divide-x divide-[#DCE4DF]">
            <div className="py-5 sm:pr-6">
              <p className="text-xs font-medium text-[#62746B]">Today’s status</p>
              <p className="mt-1.5 text-[15px] font-semibold text-[#14201A]">
                {clinicStatus.label}
              </p>
              <p className="text-xs text-[#62746B] mt-0.5 tabular-nums">{clinicStatus.sublabel}</p>
            </div>

            <div className="py-5 sm:px-6">
              <p className="text-xs font-medium text-[#62746B]">Weekday &amp; Saturday hours</p>
              <p className="mt-1.5 text-[15px] font-semibold text-[#14201A] tabular-nums">
                Mon–Fri 8 AM – 8 PM
              </p>
              <p className="text-xs text-[#62746B] mt-0.5 tabular-nums">Sat 9 AM – 5 PM · Sun Closed</p>
            </div>

            <div className="py-5 sm:pr-6 lg:px-6 sm:border-t lg:border-t-0 border-[#DCE4DF]">
              <p className="text-xs font-medium text-[#62746B]">Direct line</p>
              <a
                href={CLINIC_INFO.phoneHref}
                className="mt-1.5 block text-[15px] font-semibold text-[#14201A] hover:text-[#1B4332] transition-colors tabular-nums"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
              <p className="text-xs text-[#62746B] mt-0.5">Urgent &amp; emergency calls first</p>
            </div>

            <div className="py-5 sm:pl-6 sm:border-t lg:border-t-0 border-[#DCE4DF]">
              <p className="text-xs font-medium text-[#62746B]">Hospital address</p>
              <a
                href="#visit"
                className="mt-1.5 block text-[15px] font-semibold text-[#14201A] hover:text-[#1B4332] transition-colors"
              >
                6315 Horn St, Unit 1C
              </a>
              <p className="text-xs text-[#62746B] mt-0.5">Red Deer, AB T4N 6H5</p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="scroll-mt-20 max-w-[1200px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[#62746B]">Core veterinary services</p>
              <h2
                className="font-display font-medium tracking-[-0.015em] text-[#14201A] leading-[1.15] mt-2"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
              >
                Complete medical, surgical, and urgent care
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter veterinary services"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#EDF2EF] rounded-xl border border-[#DCE4DF] self-start lg:self-auto"
            >
              {SERVICE_FILTERS.map((filter) => {
                const isActive = activeCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(filter.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-[#14201A] shadow-xs'
                        : 'text-[#46584F] hover:text-[#14201A]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Core 7 Services Quick Index */}
          <div className="mt-7 pb-6 border-b border-[#DCE4DF] flex flex-wrap items-center gap-x-6 gap-y-2.5">
            {CLINIC_SERVICES.map((svc) => (
              <button
                key={svc.id}
                type="button"
                onClick={() => setSelectedService(svc)}
                className="font-display text-[17px] sm:text-lg font-medium text-[#14201A] hover:text-[#1B4332] transition-colors underline-offset-4 hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                {svc.title}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          <div className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => {
              const spanWide = activeCategory === 'all' && service.featured;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className={`group text-left bg-white border border-[#DCE4DF] hover:border-[#1B4332]/45 rounded-2xl overflow-hidden transition-colors cursor-pointer flex flex-col ${
                    spanWide ? 'lg:col-span-2' : 'lg:col-span-1'
                  }`}
                >
                  {service.image && (
                    <div
                      className={`w-full overflow-hidden border-b border-[#EDF2EF] bg-[#EDF2EF] ${
                        spanWide ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[4/3]'
                      }`}
                    >
                      <ClinicImage
                        src={service.image}
                        alt={service.imageAlt ?? service.title}
                        fallbackTitle={service.title}
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  )}

                  <div className="p-6 sm:p-7 flex-1 flex flex-col">
                    <div className="text-xs font-medium text-[#62746B] tabular-nums">
                      <span>{service.number}</span>
                      <span aria-hidden="true" className="mx-2">·</span>
                      <span>{service.categoryLabel}</span>
                    </div>

                    <h3 className="font-display text-xl sm:text-[22px] font-medium text-[#14201A] tracking-tight mt-2.5 group-hover:text-[#1B4332] transition-colors">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#46584F] flex-1">
                      {service.shortDescription}
                    </p>

                    <div className="mt-6 pt-4 border-t border-[#EDF2EF] flex items-center justify-between gap-4 text-sm font-medium text-[#1B4332]">
                      <span>View care details</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Additional Services & Online Store */}
          <div className="mt-10 pt-8 border-t border-[#DCE4DF] grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {ADDITIONAL_SERVICES.map((item, idx) => (
              <div key={item.title} className="flex flex-col">
                <h3 className="font-sans text-sm font-semibold text-[#14201A]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#46584F]">
                  {item.detail}
                </p>
                {idx === 2 && (
                  <a
                    href={CLINIC_INFO.onlineStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4332] hover:underline underline-offset-4 whitespace-nowrap self-start"
                  >
                    <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Visit Online Store</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Dedicated Care Pages with photography */}
          <div className="mt-12 pt-10 border-t border-[#DCE4DF]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <p className="text-[13px] font-medium text-[#62746B]">Explore dedicated care pages</p>
                <h3 className="font-display text-2xl sm:text-[26px] font-medium tracking-tight text-[#14201A] mt-1">
                  Focused guides for every service
                </h3>
              </div>
              <p className="text-xs text-[#62746B]">Inclusions, Q&amp;A &amp; what to expect</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[...DEDICATED_SERVICE_PAGES]
                .sort((a, b) => {
                  const order: Record<string, number> = {
                    surgery: 0,
                    'dog-and-cat-care': 1,
                    'spay-and-neuter': 2,
                    'dental-care': 3,
                    vaccinations: 4,
                    'bird-and-avian-care': 5,
                  };
                  return (order[a.slug] ?? 9) - (order[b.slug] ?? 9);
                })
                .map((svcPage) => (
                <button
                  key={svcPage.slug}
                  type="button"
                  onClick={() => navigateToServicePage(svcPage.slug)}
                  className="group text-left bg-white border border-[#DCE4DF] hover:border-[#1B4332]/45 rounded-2xl overflow-hidden transition-colors cursor-pointer flex flex-col"
                >
                  {svcPage.image && (
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#EDF2EF] bg-[#EDF2EF]">
                      <ClinicImage
                        src={svcPage.image}
                        alt={svcPage.imageAlt ?? svcPage.h1}
                        fallbackTitle={svcPage.navLabel}
                        className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  )}
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-[11px] font-medium text-[#62746B]">{svcPage.eyebrow}</p>
                    <h4 className="font-display text-lg font-medium text-[#14201A] group-hover:text-[#1B4332] mt-1 leading-snug flex-1">
                      {svcPage.navLabel}
                    </h4>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4332]">
                      <span>Open care guide</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Compact collapsible full reference directory — keeps every written clinic detail accessible without crowding */}
            <details className="mt-8 rounded-2xl bg-white border border-[#DCE4DF] group">
              <summary className="px-6 py-4 cursor-pointer flex items-center justify-between gap-4 text-sm font-semibold text-[#14201A] list-none select-none hover:bg-[#F6F8F7] rounded-2xl transition-colors">
                <span>View complete A–Z Red Deer services reference ({FULL_SERVICES_DIRECTORY.length} topics)</span>
                <span className="text-xs font-medium text-[#1B4332] shrink-0">Expand / Collapse</span>
              </summary>
              <div className="px-6 pb-7 pt-3 border-t border-[#EDF2EF] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                {FULL_SERVICES_DIRECTORY.map((item) => (
                  <div key={item.id} className="pt-3 border-t border-[#EDF2EF] first:border-t-0 md:border-t">
                    <h4 className="font-sans text-sm font-semibold text-[#14201A]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#46584F]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </details>
          </div>

          <div className="mt-12 space-y-10">

            {/* Online Store Banner */}
            <div className="bg-[#EDF2EF] border border-[#DCE4DF] rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#62746B]">Online Store</p>
                <h3 className="font-display text-2xl font-medium text-[#14201A] mt-1">
                  {ONLINE_STORE_INFO.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#46584F]">
                  {ONLINE_STORE_INFO.description}{' '}
                  Questions? Call{' '}
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="font-medium text-[#14201A] hover:underline tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
              <a
                href={ONLINE_STORE_INFO.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Shop Online Store</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="bg-white border border-[#DCE4DF] rounded-2xl p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
                {/* Canine & Feline Vaccination Schedule */}
                <div className="lg:col-span-7 space-y-7">
                  <div>
                    <p className="text-[13px] font-medium text-[#62746B]">Preventive reference</p>
                    <h3 className="font-display text-2xl font-medium text-[#14201A] mt-1.5">
                      Canine &amp; feline vaccinations
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {VACCINATION_SCHEDULE.map((group) => (
                      <div key={group.species}>
                        <h4 className="font-sans text-sm font-semibold text-[#1B4332]">
                          {group.species}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#62746B]">
                          {group.summary}
                        </p>
                        <dl className="mt-4 divide-y divide-[#EDF2EF] text-sm">
                          {group.vaccines.map((vax) => (
                            <div key={vax.name} className="py-2.5">
                              <dt className="font-medium text-[#14201A]">{vax.name}</dt>
                              <dd className="text-xs leading-relaxed text-[#46584F] mt-0.5">
                                {vax.description}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Spay & Neuter Benefits */}
                <div className="lg:col-span-5 lg:pl-10 lg:border-l border-[#DCE4DF] flex flex-col justify-between gap-6">
                  <div>
                    <p className="text-[13px] font-medium text-[#62746B]">Sterilization guidance</p>
                    <h3 className="font-display text-2xl font-medium text-[#14201A] mt-1.5">
                      Why spay &amp; neuter?
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#46584F]">
                      Ideal age: <span className="font-medium text-[#14201A]">{SPAY_NEUTER_BENEFITS.idealAge}</span>.
                    </p>

                    <div className="mt-6 space-y-5">
                      <div>
                        <h4 className="font-sans text-xs font-semibold text-[#1B4332]">
                          Health benefits for females (spay)
                        </h4>
                        <ul className="mt-2 space-y-2 text-sm text-[#46584F]">
                          {SPAY_NEUTER_BENEFITS.female.map((point) => (
                            <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                              <Check className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0" aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-sans text-xs font-semibold text-[#1B4332]">
                          Health benefits for males (neuter)
                        </h4>
                        <ul className="mt-2 space-y-2 text-sm text-[#46584F]">
                          {SPAY_NEUTER_BENEFITS.male.map((point) => (
                            <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                              <Check className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0" aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openBooking('spay-neuter')}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#1B4332] hover:underline underline-offset-4 cursor-pointer self-start"
                  >
                    <span>Ask about spay &amp; neuter timing</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dedicated Orthopedic & General Surgery Spotlight — Dr. S. Nain */}
        <section id="orthopedic" className="scroll-mt-20 max-w-[1200px] mx-auto px-5 sm:px-8 pb-16 lg:pb-24">
          <div className="bg-white border border-[#DCE4DF] rounded-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left: Real surgical & diagnostic facility photography */}
              <div className="lg:col-span-5 bg-[#EDF2EF] border-b lg:border-b-0 lg:border-r border-[#DCE4DF] flex flex-col">
                <div className="aspect-[4/3] lg:flex-1 lg:min-h-[300px] w-full overflow-hidden">
                  <ClinicImage
                    src="/src/assets/images/enhanced_radiology_dr_1798002035582.jpg"
                    alt="Raymax DR digital radiography room used for orthopedic assessments at Taylor Veterinary Clinic"
                    fallbackTitle="Digital Radiology & Orthopedic Care"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 border-t border-[#DCE4DF] divide-x divide-[#DCE4DF]">
                  <div className="aspect-[4/3] overflow-hidden bg-[#EDF2EF]">
                    <ClinicImage
                      src="/src/assets/images/enhanced_surgery_prep_1798002035492.jpg"
                      alt="Surgery suite door and dual overhead LED surgical lights"
                      fallbackTitle="Surgical Suite"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-[4/3] overflow-hidden bg-[#EDF2EF]">
                    <ClinicImage
                      src="/src/assets/images/enhanced_diagnostic_lab_1798002180766.jpg"
                      alt="In-house diagnostic lab and surgical prep floor"
                      fallbackTitle="In-House Lab"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Right: Clear procedures, Dr. S. Nain credentials, and booking */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                <p className="text-[13px] font-medium text-[#62746B]">
                  Surgical Care · Red Deer, Alberta
                </p>
                <h2
                  className="font-display font-medium tracking-[-0.015em] text-[#14201A] leading-[1.15] mt-2"
                  style={{ fontSize: 'clamp(1.65rem, 2.7vw, 2.25rem)', textWrap: 'balance' }}
                >
                  Orthopedic &amp; general surgery — TPLO/ACL, fracture repair
                </h2>

                <p className="mt-4 text-[15px] leading-[1.68] text-[#46584F]">
                  Comprehensive orthopedic and soft-tissue surgery for dogs and cats in Red Deer, supported by in-house Raymax DR digital X-rays, pre-operative lab work, dual LED surgical lighting, and oxygen-controlled ICU recovery.
                </p>

                {/* Two-column procedure breakdown */}
                <div className="mt-6 pt-6 border-t border-[#DCE4DF] grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-[#1B4332]">
                      Orthopedic procedures
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-sm text-[#46584F]">
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0" aria-hidden="true" />
                        <span>TPLO / ACL (cruciate ligament) procedures</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0" aria-hidden="true" />
                        <span>Fracture repair &amp; stabilization</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0" aria-hidden="true" />
                        <span>In-house digital X-ray (DR) lameness assessment</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-sans text-sm font-semibold text-[#1B4332]">
                      General &amp; soft-tissue surgery
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-sm text-[#46584F]">
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0" aria-hidden="true" />
                        <span>Foreign-body removal surgery</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0" aria-hidden="true" />
                        <span>Enterotomy &amp; gastrotomy (GI surgery)</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0" aria-hidden="true" />
                        <span>Cystotomy (bladder &amp; urinary surgery)</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Dr. S. Nain Credentials & Availability */}
                <div className="mt-6 rounded-xl bg-[#F6F8F7] border border-[#DCE4DF] p-5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="font-display text-xl font-medium text-[#14201A]">
                      Dr. S. Nain
                    </h3>
                    <span className="text-xs font-medium text-[#1B4332] tabular-nums">
                      24 years DVM · MVet Science · PhD
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#46584F]">
                    PhD (University of Saskatchewan, 2008) with academic training at the Western College of Veterinary Medicine (Saskatoon) and University of Calgary. Completed multiple orthopedic courses with a special interest in orthopedic surgery, alongside extensive experience in toxicology and emergency medicine.
                  </p>
                  <p className="mt-2.5 pt-2.5 border-t border-[#DCE4DF] text-xs leading-relaxed text-[#62746B]">
                    Please note: Dr. Nain is not a board-certified specialist and has limited hours. Please call{' '}
                    <a href={CLINIC_INFO.phoneHref} className="font-medium text-[#14201A] hover:underline tabular-nums">
                      {CLINIC_INFO.phoneDisplay}
                    </a>{' '}
                    to confirm availability and schedule an orthopedic consultation.
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openBooking('orthopedic')}
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Book Orthopedic Assessment
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateToServicePage('surgery')}
                    className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-medium text-[#1B4332] bg-[#EDF2EF] hover:bg-[#E1EAE4] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Full Surgery Guide</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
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
            </div>

            {/* Example Post-Op TPLO Radiographs */}
            <div className="border-t border-[#DCE4DF] bg-[#FBFDFC] px-6 sm:px-8 lg:px-10 py-8">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-[#14201A]">
                    Example post-op TPLO radiographs
                  </h3>
                  <p className="mt-1 text-sm text-[#46584F]">
                    Digital views captured in our in-house Raymax DR radiology room after TPLO stabilization.
                  </p>
                </div>
                <p className="text-xs text-[#62746B]">
                  Performed at Taylor Veterinary Clinic · Patient details anonymized
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[880px]">
                {TPLO_RADIOGRAPHS.map((xray) => (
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

            {/* Bottom strip: Surgical & Orthopedic FAQs */}
            <div className="border-t border-[#DCE4DF] bg-[#F6F8F7] px-6 sm:px-8 lg:px-10 py-7">
              <h3 className="font-sans text-sm font-semibold text-[#14201A] mb-4">
                Frequently asked questions
              </h3>
              <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div>
                  <dt className="font-medium text-[#14201A]">
                    Is TPLO/ACL surgery available in Red Deer?
                  </dt>
                  <dd className="text-[#46584F] mt-1 leading-relaxed">
                    Yes. Orthopedic TPLO/ACL procedures and fracture repair are offered at Taylor Veterinary Clinic in Red Deer.
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-[#14201A]">
                    Are digital X-rays done on site?
                  </dt>
                  <dd className="text-[#46584F] mt-1 leading-relaxed">
                    Yes. Our in-house Raymax DR digital radiography room and lab allow prompt injury evaluation before surgery.
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-[#14201A]">
                    How do I check Dr. Nain’s availability?
                  </dt>
                  <dd className="text-[#46584F] mt-1 leading-relaxed">
                    Because orthopedic hours are limited, please call{' '}
                    <a href={CLINIC_INFO.phoneHref} className="font-medium text-[#1B4332] hover:underline tabular-nums">
                      {CLINIC_INFO.phoneDisplay}
                    </a>{' '}
                    or request an assessment online.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Educational Veterinary Articles / Pet Health Guides — balanced 3×2 photo grid */}
        <section id="guides" className="scroll-mt-20 max-w-[1200px] mx-auto px-5 sm:px-8 pb-16 lg:pb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[#62746B]">Pet health guides</p>
              <h2
                className="font-display font-medium tracking-[-0.015em] text-[#14201A] leading-[1.15] mt-2"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
              >
                Practical answers from our veterinary team
              </h2>
            </div>
            <p className="text-xs text-[#62746B] shrink-0">
              Helpful reading before your appointment
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EDUCATIONAL_ARTICLES.map((article) => (
              <button
                key={article.slug}
                type="button"
                onClick={() => navigateToArticle(article.slug)}
                className="group text-left bg-white border border-[#DCE4DF] hover:border-[#1B4332]/45 rounded-2xl overflow-hidden transition-colors cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#EDF2EF] bg-[#EDF2EF]">
                  <ClinicImage
                    src={article.image}
                    alt={article.imageAlt}
                    fallbackTitle={article.title}
                    className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs font-medium text-[#62746B]">
                    {article.category} · {article.readTime}
                  </p>
                  <h3 className="font-display text-xl font-medium text-[#14201A] group-hover:text-[#1B4332] mt-2 leading-snug">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#46584F] flex-1">
                    {article.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4332]">
                    <span>Read article</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Inside Our Clinic (Real Photo Gallery) + Proof & Visit Guide */}
        <section id="gallery" className="scroll-mt-20 bg-white border-t border-b border-[#DCE4DF]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
              <div className="max-w-2xl">
                <p className="text-[13px] font-medium text-[#62746B]">Inside our Red Deer facility</p>
                <h2
                  className="font-display font-medium tracking-[-0.015em] text-[#14201A] leading-[1.15] mt-2"
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
                >
                  Tour the clinic your pets will visit
                </h2>
              </div>
              <p className="text-xs text-[#62746B] shrink-0">
                Select any photo to enlarge
              </p>
            </div>

            <ClinicGallery photos={GALLERY_PHOTOS} />

            {/* Verified clinic strengths */}
            <div className="mt-14 pt-12 border-t border-[#DCE4DF] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-4">
                <p className="text-[13px] font-medium text-[#62746B]">
                  Trusted across Central Alberta
                </p>
                <div className="mt-4 grid grid-cols-2 gap-6">
                  <div>
                    <p className="font-display text-3xl font-medium text-[#1B4332] tabular-nums">
                      {CLINIC_INFO.ratingSummary}
                    </p>
                    <p className="text-xs text-[#62746B] mt-1">
                      Average across hundreds of Red Deer reviews
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-3xl font-medium text-[#1B4332] tabular-nums">
                      2012
                    </p>
                    <p className="text-xs text-[#62746B] mt-1">
                      Continuously serving families since May 2012
                    </p>
                  </div>
                </div>
                <p className="mt-5 text-xs text-[#62746B] leading-relaxed">
                  Serving {CLINIC_INFO.communities.join(' · ')}
                </p>
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4332] hover:underline underline-offset-4"
                >
                  <span>Visited recently? Share an honest Google review</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {REPUTATION_THEMES.map((theme) => (
                  <div key={theme.title}>
                    <h3 className="font-sans text-sm font-semibold text-[#14201A]">
                      {theme.title}
                    </h3>
                    <p className="text-sm text-[#46584F] leading-relaxed mt-1.5">
                      {theme.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Prepare for Your Visit tabs */}
            <div className="mt-16 pt-14 border-t border-[#DCE4DF]">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <p className="text-[13px] font-medium text-[#62746B]">Prepare for your visit</p>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#14201A] mt-2">
                    Helpful guidance before you arrive
                  </h3>
                </div>

                <div
                  role="tablist"
                  aria-label="Visit preparation guides"
                  className="flex flex-wrap items-center gap-1 p-1 bg-[#F6F8F7] rounded-xl border border-[#DCE4DF] self-start md:self-auto"
                >
                  {VISIT_GUIDE_TABS.map((tab) => {
                    const isActive = tab.id === activeGuide.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveGuideId(tab.id)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-white text-[#14201A] shadow-xs'
                            : 'text-[#46584F] hover:text-[#14201A]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 bg-[#F6F8F7] border border-[#DCE4DF] rounded-2xl p-6 sm:p-8 lg:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                  <div className="lg:col-span-5">
                    <h4 className="font-display text-xl sm:text-2xl font-medium text-[#14201A]">
                      {activeGuide.title}
                    </h4>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#46584F]">
                      {activeGuide.summary}
                    </p>
                    <p className="mt-5 pt-5 border-t border-[#DCE4DF] text-xs leading-relaxed text-[#62746B]">
                      {activeGuide.note}
                    </p>
                  </div>

                  <div className="lg:col-span-7 divide-y divide-[#DCE4DF]">
                    {activeGuide.checklist.map((item, idx) => (
                      <div
                        key={item.heading}
                        className={`flex gap-4 ${idx === 0 ? 'pb-5' : idx === activeGuide.checklist.length - 1 ? 'pt-5' : 'py-5'}`}
                      >
                        <span className="text-xs font-medium text-[#62746B] tabular-nums pt-1 shrink-0">
                          0{idx + 1}.
                        </span>
                        <div>
                          <h5 className="font-sans text-[15px] font-semibold text-[#14201A]">
                            {item.heading}
                          </h5>
                          <p className="mt-1 text-sm leading-relaxed text-[#46584F]">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Meet Our Team — Veterinarians, Management, RVTs & Assistants */}
        <section id="team" className="scroll-mt-20 max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#62746B]">Our veterinary team</p>
            <h2
              className="font-display font-medium tracking-[-0.015em] text-[#14201A] leading-[1.15] mt-2"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              Meet the veterinarians caring for your pets
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {TEAM_MEMBERS.map((member) => {
              const isFullWidth = member.id === 'nain';
              return (
                <article
                  key={member.id}
                  className={`bg-white border border-[#DCE4DF] rounded-2xl p-6 sm:p-8 flex flex-col ${
                    isFullWidth ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                    <div
                      aria-hidden="true"
                      className="w-13 h-13 rounded-xl bg-[#E5EEE9] text-[#1B4332] font-display text-lg font-medium flex items-center justify-center shrink-0"
                    >
                      {member.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <h3 className="font-display text-2xl font-medium text-[#14201A] leading-snug">
                          {member.name}
                        </h3>
                        {member.since && (
                          <span className="text-xs font-medium text-[#62746B] whitespace-nowrap">
                            {member.since}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-medium text-[#1B4332] mt-1">
                        {member.role}
                      </p>
                      <p className="mt-3.5 text-[15px] leading-[1.68] text-[#46584F] max-w-[78ch]">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Clinic Management, Registered Veterinary Technologists & Assistants */}
          <div className="mt-12 pt-10 border-t border-[#DCE4DF]">
            <p className="text-[13px] font-medium text-[#62746B] mb-6">
              Clinic management, technologists &amp; veterinary assistants
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {SUPPORT_STAFF.map((staff) => (
                <article
                  key={staff.id}
                  className="bg-white border border-[#DCE4DF] rounded-2xl p-6 sm:p-7 flex flex-col"
                >
                  <div className="flex items-start gap-4">
                    <div
                      aria-hidden="true"
                      className="w-12 h-12 rounded-xl bg-[#EDF2EF] text-[#1B4332] font-display text-lg font-medium flex items-center justify-center shrink-0"
                    >
                      {staff.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <h3 className="font-display text-xl font-medium text-[#14201A] leading-snug">
                          {staff.name}
                        </h3>
                        {staff.since && (
                          <span className="text-xs font-medium text-[#62746B] whitespace-nowrap">
                            {staff.since}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-medium text-[#1B4332] mt-0.5">
                        {staff.role}
                      </p>
                      <p className="text-xs text-[#62746B] mt-0.5">
                        {staff.credentials}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-[1.68] text-[#46584F]">
                    {staff.bio}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Visit Us & Interactive Appointment Request */}
        <section id="visit" className="scroll-mt-20 bg-white border-t border-[#DCE4DF]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              {/* Location, Exterior Photo & Hours */}
              <div className="lg:col-span-5 space-y-7">
                <div>
                  <p className="text-[13px] font-medium text-[#62746B]">Visit our clinic</p>
                  <h2
                    className="font-display font-medium tracking-[-0.015em] text-[#14201A] leading-[1.15] mt-2"
                    style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.25rem)', textWrap: 'balance' }}
                  >
                    Find us on Horn Street in Red Deer
                  </h2>
                </div>

                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCE4DF] bg-[#EDF2EF]">
                  <ClinicImage
                    src={CLINIC_INFO.exteriorImage}
                    alt="Exterior storefront of Taylor Veterinary Clinic with illuminated red sign and front parking"
                    fallbackTitle="Taylor Veterinary Clinic Storefront"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-4 pt-2 border-t border-[#DCE4DF]">
                  <div className="flex items-start justify-between gap-4 pt-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#1B4332] mt-1 shrink-0" aria-hidden="true" />
                      <div className="text-sm">
                        <p className="font-semibold text-[#14201A]">{CLINIC_INFO.addressLine1}</p>
                        <p className="text-[#46584F] mt-0.5">{CLINIC_INFO.addressLine2}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('address', CLINIC_INFO.fullAddress)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#46584F] hover:text-[#14201A] transition-colors cursor-pointer shrink-0 py-1"
                    >
                      {copiedField === 'address' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 text-sm">
                      <Phone className="w-4 h-4 text-[#1B4332] shrink-0" aria-hidden="true" />
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="font-semibold text-[#14201A] hover:text-[#1B4332] transition-colors tabular-nums"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', CLINIC_INFO.phoneDisplay)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#46584F] hover:text-[#14201A] transition-colors cursor-pointer shrink-0 py-1"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="w-4 h-4 text-[#1B4332] shrink-0" aria-hidden="true" />
                    <a
                      href={CLINIC_INFO.emailHref}
                      className="text-[#46584F] hover:text-[#14201A] transition-colors break-all"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>

                  <div className="pt-2">
                    <a
                      href={CLINIC_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4332] hover:underline underline-offset-4 whitespace-nowrap"
                    >
                      <span>Get directions on Google Maps</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Full Weekly Hours */}
                <div className="pt-6 border-t border-[#DCE4DF]">
                  <div className="flex items-baseline justify-between gap-4 mb-4">
                    <h3 className="font-sans text-sm font-semibold text-[#14201A]">
                      Hours of operation
                    </h3>
                    <span className="text-xs font-medium text-[#1B4332]">
                      {clinicStatus.label} · {clinicStatus.sublabel}
                    </span>
                  </div>

                  <dl className="divide-y divide-[#EDF2EF] text-sm">
                    {CLINIC_HOURS.map((entry) => {
                      const isToday = entry.dayIndex === clinicStatus.todayDayIndex;
                      return (
                        <div
                          key={entry.day}
                          className={`py-2.5 flex items-center justify-between gap-4 ${
                            isToday ? 'font-semibold text-[#14201A]' : 'text-[#46584F]'
                          }`}
                        >
                          <dt className="flex items-center gap-2">
                            <span>{entry.day}</span>
                            {isToday && (
                              <span className="text-[11px] font-medium text-[#1B4332]">
                                Today
                              </span>
                            )}
                          </dt>
                          <dd className="tabular-nums">{entry.label}</dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </div>

              {/* Inline Appointment Request Card */}
              <div className="lg:col-span-7 bg-[#F6F8F7] border border-[#DCE4DF] rounded-2xl p-6 sm:p-8 lg:p-10">
                <h3 className="font-display text-2xl sm:text-[26px] font-medium text-[#14201A]">
                  Request an appointment
                </h3>
                <p className="mt-2 text-sm text-[#46584F] leading-relaxed mb-7">
                  Tell us about your pet and preferred time window. Our reception desk will follow up to confirm your visit slot.
                </p>

                <AppointmentForm initialServiceId={bookingServiceId} />
              </div>
            </div>
          </div>
        </section>
        </>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="bg-[#F6F8F7] border-t border-[#DCE4DF]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#DCE4DF]">
            <div className="md:col-span-5">
              <a
                href="#top"
                className="font-display text-xl font-medium tracking-tight text-[#14201A]"
              >
                {CLINIC_INFO.name}
              </a>
              <p className="mt-3 text-sm leading-relaxed text-[#46584F] max-w-sm">
                Full-service veterinary medicine, vaccinations, spay &amp; neuter, dental, surgery, orthopedic, urgent, and emergency care in Red Deer, Alberta.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-[#46584F]">
                <a
                  href={CLINIC_INFO.onlineStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1B4332] transition-colors underline underline-offset-4 decoration-[#DCE4DF]"
                >
                  Online Store
                </a>
                <a
                  href={CLINIC_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1B4332] transition-colors underline underline-offset-4 decoration-[#DCE4DF]"
                >
                  Facebook
                </a>
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1B4332] transition-colors underline underline-offset-4 decoration-[#DCE4DF]"
                >
                  Instagram
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-sans text-xs font-semibold text-[#62746B] mb-3.5">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm text-[#46584F]">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateHomeSection('services')}
                    className="hover:text-[#14201A] transition-colors cursor-pointer"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateToServicePage('surgery')}
                    className="hover:text-[#14201A] transition-colors cursor-pointer"
                  >
                    Orthopedic &amp; Surgery
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateHomeSection('guides')}
                    className="hover:text-[#14201A] transition-colors cursor-pointer"
                  >
                    Pet Health Guides
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateHomeSection('team')}
                    className="hover:text-[#14201A] transition-colors cursor-pointer"
                  >
                    Our Team
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateHomeSection('visit')}
                    className="hover:text-[#14201A] transition-colors cursor-pointer"
                  >
                    Visit Us
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-sans text-xs font-semibold text-[#62746B] mb-3.5">
                Contact
              </h3>
              <div className="space-y-2 text-sm text-[#46584F]">
                <p>
                  {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
                </p>
                <p>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="font-medium text-[#14201A] hover:text-[#1B4332] transition-colors tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={CLINIC_INFO.emailHref}
                    className="hover:text-[#14201A] transition-colors"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#62746B]">
            <p>© 2026 {CLINIC_INFO.name}. All rights reserved.</p>
            <p>Serving Red Deer, Blackfalds, Lacombe, Sylvan Lake, Penhold, Springbrook &amp; Innisfail.</p>
          </div>
        </div>
      </footer>

      {/* Interactive overlays */}
      <ServiceDrawer
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(serviceId) => openBooking(serviceId)}
      />

      <BookingModal
        isOpen={bookingOpen}
        initialServiceId={bookingServiceId}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
