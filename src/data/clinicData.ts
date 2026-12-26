export type ServiceCategory = 'all' | 'preventive' | 'surgical' | 'urgent';

export interface ClinicService {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  included: string[];
  recommendedFor: string;
  visitDuration: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  availabilityNote?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  alt: string;
}

export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  credentials: string;
  focus: string;
  since?: string;
  bio: string;
}

export interface VisitGuideTab {
  id: string;
  label: string;
  title: string;
  summary: string;
  checklist: {
    heading: string;
    detail: string;
  }[];
  note: string;
}

export interface DayHours {
  dayIndex: number;
  day: string;
  shortDay: string;
  label: string;
  openMinutes: number | null;
  closeMinutes: number | null;
}

export const CLINIC_INFO = {
  name: 'Taylor Veterinary Clinic',
  tagline: 'Full-service animal hospital',
  city: 'Red Deer, Alberta',
  addressLine1: 'Unit 1C, 6315 Horn Street',
  addressLine2: 'Red Deer, AB T4N 6H5',
  fullAddress: 'Unit 1C, 6315 Horn Street, Red Deer, AB T4N 6H5, Canada',
  phoneDisplay: '(403) 343-0888',
  phoneHref: 'tel:+14033430888',
  email: 'taylorveterinaryclinic@gmail.com',
  emailHref: 'mailto:taylorveterinaryclinic@gmail.com',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Unit+1C+6315+Horn+St+Red+Deer+AB+T4N+6H5',
  onlineStoreUrl: 'https://taylorvetclinic.clientvantage.ca/',
  facebookUrl: 'https://www.facebook.com/Taylor-Veterinary-Clinic-417810171615744/',
  instagramUrl: 'https://www.instagram.com/taylorveterinaryclinic/',
  established: 'May 2012',
  ratingSummary: '4.5 / 5',
  communities: ['Red Deer', 'Blackfalds', 'Lacombe', 'Sylvan Lake', 'Penhold', 'Springbrook', 'Innisfail', 'Ponoka', 'Gull Lake'],
  heroImage: '/src/assets/images/real/hero.jpeg',
  exteriorImage: '/src/assets/images/exterior_enhanced_v2_1798002570064.jpg',
  lobbyImage: '/src/assets/images/lobby_enhanced_v2_1798004317371.jpg',
} as const;

export const CLINIC_HOURS: DayHours[] = [
  { dayIndex: 1, day: 'Monday', shortDay: 'Mon', label: '8:00 AM – 8:00 PM', openMinutes: 8 * 60, closeMinutes: 20 * 60 },
  { dayIndex: 2, day: 'Tuesday', shortDay: 'Tue', label: '8:00 AM – 8:00 PM', openMinutes: 8 * 60, closeMinutes: 20 * 60 },
  { dayIndex: 3, day: 'Wednesday', shortDay: 'Wed', label: '8:00 AM – 8:00 PM', openMinutes: 8 * 60, closeMinutes: 20 * 60 },
  { dayIndex: 4, day: 'Thursday', shortDay: 'Thu', label: '8:00 AM – 8:00 PM', openMinutes: 8 * 60, closeMinutes: 20 * 60 },
  { dayIndex: 5, day: 'Friday', shortDay: 'Fri', label: '8:00 AM – 8:00 PM', openMinutes: 8 * 60, closeMinutes: 20 * 60 },
  { dayIndex: 6, day: 'Saturday', shortDay: 'Sat', label: '9:00 AM – 5:00 PM', openMinutes: 9 * 60, closeMinutes: 17 * 60 },
  { dayIndex: 0, day: 'Sunday', shortDay: 'Sun', label: 'Closed', openMinutes: null, closeMinutes: null },
];

export const SERVICE_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'preventive', label: 'Preventive & Dental' },
  { id: 'surgical', label: 'Surgery & Orthopedic' },
  { id: 'urgent', label: 'Urgent & Emergency' },
];

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: 'vaccinations',
    number: '01',
    title: 'Vaccinations',
    category: 'preventive',
    categoryLabel: 'Preventive care',
    shortDescription:
      'Annual vaccines, puppy and kitten plans, deworming, microchipping, health exams, and travel health certificates tailored to your pet’s lifestyle.',
    fullDescription:
      'Vaccines are given at routine wellness appointments after a complete physical examination. We build individualized schedules for dogs, cats, puppies, and kittens across Red Deer based on age, health, and outdoor exposure.',
    included: [
      'Canine vaccines: Rabies, DA2PP (Distemper, Parvovirus, Adenovirus, Parainfluenza), Bordetella (Kennel Cough), Leptospirosis, and Lyme disease',
      'Feline vaccines: Rabies, FVRCP (Panleukopenia, Rhinotracheitis, Calicivirus), and Feline Leukemia',
      'Puppy and kitten starter series and annual wellness boosters',
      'Gastrointestinal parasite deworming and preventive planning',
      'Microchipping and national or international travel health certificates',
    ],
    recommendedFor: 'Puppies, kittens, annual adult checkups, and traveling pets',
    visitDuration: '30 – 45 minutes',
    image: '/src/assets/images/enhanced_exam_room_1798002033220.jpg',
    imageAlt: 'Bright private examination room at Taylor Veterinary Clinic in Red Deer',
    featured: true,
  },
  {
    id: 'spay-neuter',
    number: '02',
    title: 'Spay & Neuter',
    category: 'surgical',
    categoryLabel: 'Sterilization surgery',
    shortDescription:
      'Safe dog and cat spay and neuter surgeries with pre-surgical checks, pain management, and clear recovery support—ideal around 6 months of age.',
    fullDescription:
      'Spaying and neutering prevent unwanted litters and significantly reduce serious long-term health risks. Spaying lowers the risk of uterine infections (pyometra, metritis), ovarian cysts, and mammary tumors, while neutering reduces prostatitis, paraphimosis, and certain hormone-driven behaviors.',
    included: [
      'Pre-anesthetic physical assessment and optional blood work screening',
      'Individualized anesthesia and proactive pain-control protocol',
      'Continuous patient monitoring throughout surgery and recovery',
      'Warm, supervised post-operative recovery room stay',
      'Written discharge care instructions and incision check guidance',
    ],
    recommendedFor: 'Dogs and cats around 6 months of age or older (call to discuss timing)',
    visitDuration: 'Morning drop-off, same-day afternoon pickup',
  },
  {
    id: 'dental',
    number: '03',
    title: 'Dental',
    category: 'preventive',
    categoryLabel: 'Oral health & cleaning',
    shortDescription:
      'Professional dog and cat dental cleanings in our dedicated dental suite to remove plaque and tartar, freshen breath, and protect teeth.',
    fullDescription:
      'Regular veterinary dentistry prevents painful gum disease, oral infection, and avoidable tooth loss. During every routine exam our doctors evaluate your pet’s mouth and guide you on home dental hygiene and when a full anesthetized cleaning is recommended.',
    included: [
      'Complete oral cavity exam and tooth-by-tooth assessment',
      'Ultrasonic scaling to remove plaque and hardened tartar buildup',
      'Enamel polishing to slow future bacterial buildup',
      'Dedicated dental wet table and wall-mounted dental X-ray room',
      'Practical at-home brushing and dental care guidance',
    ],
    recommendedFor: 'Dogs and cats showing tartar, bad breath, or red gums',
    visitDuration: 'Morning drop-off, same-day discharge',
    image: '/src/assets/images/enhanced_dental_suite_1798002035948.jpg',
    imageAlt: 'Dedicated veterinary dental suite with dental unit and X-ray arm at Taylor Veterinary Clinic',
  },
  {
    id: 'surgery',
    number: '04',
    title: 'Surgery',
    category: 'surgical',
    categoryLabel: 'General & soft tissue',
    shortDescription:
      'Comprehensive soft-tissue and abdominal procedures including foreign-body surgery, enterotomy, gastrotomy, and cystotomy with modern surgical lighting.',
    fullDescription:
      'Our hospital is equipped to handle both scheduled soft-tissue surgeries and complex internal procedures. Every surgical patient receives attentive anesthesia monitoring, sterile instrumentation, and thoughtful pain management from admission to discharge.',
    included: [
      'Foreign-body removal, enterotomy, and gastrotomy procedures',
      'Cystotomy and soft-tissue mass or wound repair surgeries',
      'Pre-operative lab diagnostics and fluid therapy support',
      'Dedicated surgical suite with dual overhead LED lights',
      'Supervised recovery kennels and structured home-care follow-up',
    ],
    recommendedFor: 'Scheduled soft-tissue surgeries, bladder stones, and gastrointestinal obstructions',
    visitDuration: 'Scheduled morning admission or urgent same-day care',
    image: '/src/assets/images/enhanced_surgery_prep_1798002035492.jpg',
    imageAlt: 'Surgical suite entrance and dual overhead LED surgical lights inside Taylor Veterinary Clinic',
  },
  {
    id: 'orthopedic',
    number: '05',
    title: 'Orthopedic',
    category: 'surgical',
    categoryLabel: 'TPLO / ACL & fracture repair',
    shortDescription:
      'Orthopedic evaluations, digital X-rays, TPLO/ACL procedures, and fracture repair led by Dr. S. Nain (24 years DVM, MVet Science, PhD).',
    fullDescription:
      'Using our in-house Raymax digital radiography (DR) system, our team assesses lameness, ligament tears, and bone fractures promptly. Dr. S. Nain has completed multiple orthopedic courses and brings a strong special interest in orthopedic surgery including TPLO/ACL procedures and fracture repair.',
    included: [
      'Digital X-ray (Raymax DR) evaluation for joints, limbs, and fractures',
      'TPLO / ACL cranial cruciate ligament repair consultations and surgery',
      'Fracture assessment and surgical stabilization',
      'Post-operative pain control and structured mobility recovery plans',
      'Direct coordination with our Red Deer team for follow-up rechecks',
    ],
    recommendedFor: 'Limping, sudden non-weight-bearing injuries, ACL tears, and fractures',
    visitDuration: 'Consultation 45 min · Surgery scheduled individually',
    image: '/src/assets/images/enhanced_radiology_dr_1798002035582.jpg',
    imageAlt: 'Raymax DR digital radiography room used for orthopedic and injury imaging',
    featured: true,
    availabilityNote:
      'Dr. S. Nain is not a board-certified specialist and has limited hours. Please call (403) 343-0888 to confirm availability and book an orthopedic consultation.',
  },
  {
    id: 'urgent-care',
    number: '06',
    title: 'Urgent Care',
    category: 'urgent',
    categoryLabel: 'Same-day sick visits',
    shortDescription:
      'Prompt daytime care for sudden illness, minor wounds, ear or skin flare-ups, vomiting, diarrhea, and lameness—supported by in-house blood work.',
    fullDescription:
      'When your dog or cat needs attention today rather than next week, call our Red Deer desk right away. In-house blood work, urinalysis, fecal analysis, and digital X-rays help our doctors pinpoint causes quickly and start targeted treatment the same visit.',
    included: [
      'Same-day clinical assessment during regular clinic hours',
      'In-house blood chemistry, urinalysis, and fecal analysis',
      'Digital X-ray imaging for rapid internal checks',
      'Treatment for vomiting, diarrhea, allergic flare-ups, and wounds',
      'On-site veterinary pharmacy for immediate take-home medications',
    ],
    recommendedFor: 'Non-life-threatening illnesses or injuries needing same-day veterinary attention',
    visitDuration: '45 – 60 minutes (please call ahead)',
  },
  {
    id: 'emergency-care',
    number: '07',
    title: 'Emergency Care',
    category: 'urgent',
    categoryLabel: 'Stabilization & critical care',
    shortDescription:
      'Urgent stabilization, toxin exposure care, ICU oxygen support, and emergency surgery during regular clinic hours (Mon–Fri 8–8, Sat 9–5).',
    fullDescription:
      'Our treatment floor includes oxygen-supported ICU recovery units, surgical readiness, and in-house diagnostics so emergencies can be triaged immediately during open hours. Please call (403) 343-0888 while on your way so our medical team can prepare for arrival.',
    included: [
      'Immediate triage and stabilization during regular clinic hours',
      'Oxygen-controlled ICU recovery and monitoring enclosures',
      'Toxicology assessment led by experienced clinical staff',
      'Emergency surgical readiness including foreign-body procedures',
      'Rapid fluid therapy, lab work, and digital radiology',
    ],
    recommendedFor: 'Breathing distress, collapse, suspected toxin ingestion, trauma, or active bleeding',
    visitDuration: 'Immediate priority — call (403) 343-0888 en route',
    image: '/src/assets/images/enhanced_icu_recovery_1798002182917.jpg',
    imageAlt: 'Clinic treatment area with oxygen ICU recovery cages, wet prep table, and in-house lab equipment',
    availabilityNote:
      'Emergency care is provided during regular clinic hours: Mon–Fri 8:00 AM–8:00 PM and Sat 9:00 AM–5:00 PM. After hours or on Sundays, please proceed directly to the nearest 24-hour veterinary emergency hospital.',
  },
];

export interface StaffMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  credentials: string;
  since?: string;
  bio: string;
}

export interface VaccineGroup {
  species: string;
  summary: string;
  vaccines: { name: string; description: string }[];
}

export interface ServiceOption {
  id: string;
  label: string;
}

export const APPOINTMENT_SERVICE_OPTIONS: ServiceOption[] = [
  { id: 'vaccinations', label: 'Vaccinations & Wellness Exam' },
  { id: 'bird-avian', label: 'Bird, Avian & Exotic Pet Exam (Call to Confirm)' },
  { id: 'health-exam-deworming', label: 'Health Exam, Deworming or Microchipping' },
  { id: 'health-certificates', label: 'National / International Health Certificate' },
  { id: 'spay-neuter', label: 'Spay & Neuter Surgery' },
  { id: 'dental', label: 'Dental Cleaning & Dentistry' },
  { id: 'surgery', label: 'General & Soft-Tissue Surgery' },
  { id: 'orthopedic', label: 'Orthopedic Surgery (TPLO / ACL / Fracture Repair)' },
  { id: 'radiology-diagnostics', label: 'Radiology / X-Rays & Blood Work' },
  { id: 'urgent-care', label: 'Urgent Care / Sick Visit' },
  { id: 'emergency-care', label: 'Veterinary Emergency Care (Call 403-343-0888)' },
  { id: 'grooming', label: 'Nail Trimming & Lion Shaves' },
  { id: 'day-boarding', label: 'Day Boarding' },
  { id: 'pharmacy', label: 'Pharmacy / Prescription Refill' },
];

export const VACCINATION_SCHEDULE: VaccineGroup[] = [
  {
    species: 'Dogs (Canine)',
    summary: 'Administered during annual wellness exams and puppy starter series based on lifestyle and exposure.',
    vaccines: [
      { name: 'Rabies', description: 'Essential protection required for travel and public safety.' },
      { name: 'DA2PP', description: 'Core protection against Distemper, Parvovirus, Adenovirus (Hepatitis), and Parainfluenza.' },
      { name: 'Bordetella', description: 'Recommended for dogs visiting parks, boarding, grooming, or classes (Kennel Cough).' },
      { name: 'Leptospirosis', description: 'Protects dogs exposed to wildlife, standing water, or rural Central Alberta trails.' },
      { name: 'Lyme disease', description: 'Recommended for dogs spending time in tall grass, wooded areas, or tick habitats.' },
    ],
  },
  {
    species: 'Cats (Feline)',
    summary: 'Tailored for indoor and outdoor cats, including kitten booster series and annual checkups.',
    vaccines: [
      { name: 'Rabies', description: 'Protects both indoor and outdoor cats against rabies exposure.' },
      { name: 'FVRCP', description: 'Core protection against Panleukopenia (feline distemper), Rhinotracheitis, and Calicivirus.' },
      { name: 'Feline Leukemia (FeLV)', description: 'Recommended for kittens, outdoor cats, or cats interacting with unfamiliar felines.' },
    ],
  },
];

export const SPAY_NEUTER_BENEFITS = {
  idealAge: '6 months of age (recommended baseline; call to discuss breed-specific timing)',
  female: [
    'Prevents unwanted pregnancies and heat cycles',
    'Reduces or eliminates life-threatening uterine infections (pyometra and metritis)',
    'Prevents ovarian cysts and significantly lowers mammary gland tumor risk',
  ],
  male: [
    'Prevents unwanted litters and reduces roaming',
    'Reduces risk of prostatitis and paraphimosis',
    'Helps reduce hormone-driven marking and certain unwanted behaviors',
  ],
};

export const FULL_SERVICES_DIRECTORY = [
  {
    id: 'wellness-preventive',
    title: 'Wellness and Preventive Care',
    detail:
      'Routine veterinary care including vaccinations for preventable diseases and deworming for gastrointestinal parasites. Nutritional requirements vary with the breed, age, and medical condition of your dog or cat—please consult with our veterinarians for tailored advice. In Red Deer, our wellness care includes puppy and kitten visits, dog and cat vaccinations, parasite prevention, microchipping, and ongoing preventive care planning.',
  },
  {
    id: 'health-exam',
    title: 'Health or Clinical Examination',
    detail:
      'Our veterinarians perform regular health examinations on pets (dogs, cats, and exotics) and watch for signs of different medical conditions. Each health exam starts with a medical history, followed by a complete physical examination. During this process, our veterinarians may recommend diagnostic options to arrive at a definitive diagnosis.',
  },
  {
    id: 'health-certificates',
    title: 'National and International Health Certificates',
    detail:
      'All pets traveling need a current examination confirming health and vaccination status. Regulations vary for different travel situations. Please check with the consulate of the country to which you are traveling to ensure all paperwork is complete before your appointment.',
  },
  {
    id: 'dental-detail',
    title: 'Dental Cleaning & Dentistry — Dogs & Cats',
    detail:
      'Dogs and cats need regular dental care to remove tartar and plaque, prevent tooth loss, and eliminate bad breath. During routine visits at our hospital, our veterinarians advise on daily dental hygiene. Our Red Deer veterinary dentistry includes dental cleaning for dogs and cats to help prevent pain, infection, and tooth loss.',
  },
  {
    id: 'radiology-detail',
    title: 'Radiology and X-Rays',
    detail:
      'We are proud to offer a state-of-the-art digital radiology machine (Raymax DR) at our hospital to visualize inside the animal body. Digital veterinary radiology and X-rays in Red Deer help our veterinarians diagnose injuries and illness in dogs and cats promptly and accurately.',
  },
  {
    id: 'diagnostics-detail',
    title: 'Diagnostics, Blood Work and Treatments',
    detail:
      'We provide comprehensive diagnostics including blood work, urine analysis, fecal analysis, and more to diagnose different medical conditions and guide timely treatments. Veterinary diagnostics in Red Deer help ensure clear answers and targeted care for dogs and cats.',
  },
  {
    id: 'grooming-boarding-detail',
    title: 'Grooming & Day Boarding',
    detail:
      'Our technicians and assistants offer nail trimming, lion shaves (lionshaves), and comfortable day boarding to our clients.',
  },
  {
    id: 'urgent-pharmacy-detail',
    title: 'Urgent & Emergency Care · Pharmacy · Microchipping',
    detail:
      'Need urgent care for your dog or cat? Call (403) 343-0888 during regular hours: Monday–Friday 8:00 AM–8:00 PM, Saturday 9:00 AM–5:00 PM, Sunday closed. Visit Unit 1C, 6315 Horn St, Red Deer, AB T4N 6H5. We also provide on-site pharmacy services and microchipping for dogs and cats in Red Deer, Alberta.',
  },
  {
    id: 'orthopedic-summary',
    title: 'Orthopedic & General Surgery — TPLO/ACL, Fracture Repair',
    detail:
      'Veterinary surgery for dogs and cats in Red Deer, including orthopedic surgery (TPLO/ACL procedures and fracture repair), foreign-body surgery, enterotomy, gastrotomy, and cystotomy. Dr. Nain has 24 years as a DVM, MVet Science, PhD, multiple orthopedic courses, and a special interest in orthopedic surgery (not board-certified; limited hours). Call (403) 343-0888 to book or confirm availability.',
  },
];

export const ONLINE_STORE_INFO = {
  title: 'Shop Pet Products Online',
  description:
    'Browse thousands of pet products and order from home for clinic pickup or home delivery. Food, supplements, treats, toys, and accessories, plus a wide selection for large animals (equine) and exotics (rabbits, hamsters, reptiles, and birds).',
  url: 'https://taylorvetclinic.clientvantage.ca/',
  label: 'taylorvetclinic.clientvantage.ca',
};

export const SUPPORT_STAFF: StaffMember[] = [
  {
    id: 'pulvermacher',
    initials: 'JP',
    name: 'Jennifer Pulvermacher',
    role: 'Clinic Manager',
    credentials: 'Certified Medical Office Assistant, Vancouver Island University',
    since: 'Since September 2013',
    bio: 'Part of the Taylor Veterinary Clinic team since September 2013. A Certified Medical Office Assistant from Vancouver Island University who is deeply passionate about animal well-being and strives to give them the best care. Proud pet parent to two rowdy cats, Kitsy and Kaytan.',
  },
  {
    id: 'anderson',
    initials: 'TA',
    name: 'Tiffany Anderson',
    role: 'Registered Veterinary Technologist',
    credentials: 'Over 10 years in small animal practices',
    since: 'Since March 2021',
    bio: 'Registered Veterinary Technologist with over 10 years of experience in small animal practices, working at Taylor Veterinary Clinic since March 2021. She shares her home with a loud and demanding cat named Lily.',
  },
  {
    id: 'woodcock',
    initials: 'SW',
    name: 'Sarah Woodcock',
    role: 'Registered Veterinary Technologist',
    credentials: 'AHT Program, Olds College (2022)',
    bio: 'Registered Veterinary Technologist who completed her Animal Health Technology (AHT) program at Olds College in 2022. She has a kitty named Ripley and likes to spend her free time outdoors and travelling.',
  },
  {
    id: 'besorio',
    initials: 'VB',
    name: 'Venesse Besorio',
    role: 'Registered Veterinary Technologist',
    credentials: 'Veterinary Technology, Olds College (2024)',
    since: 'Since October 2024',
    bio: 'Graduated from the Veterinary Technology program at Olds College in 2024 and began her career here in October 2024 as a Registered Veterinary Technologist. She shares her life with her four dogs—Maple, Toffee, Rocky, and Louis—and enjoys watching movies, cooking, and baking sweet treats.',
  },
  {
    id: 'sands',
    initials: 'HS',
    name: 'Hailey Sands',
    role: 'Registered Veterinary Technologist',
    credentials: 'Veterinary Technology, Olds College',
    since: 'Since March 2026',
    bio: 'Registered Veterinary Technologist who graduated from Olds College and moved to Red Deer in 2025. She joined Taylor Veterinary Clinic in March 2026 and enjoys walking dogs, reading with her book club, and caring for her senior cat, Pinky.',
  },
  {
    id: 'rempel',
    initials: 'SR',
    name: 'Stephanie Rempel',
    role: 'Veterinary Assistant',
    credentials: 'Health Care Aid & Medical Office Assistant background',
    bio: 'Full-time mom of two daughters working as a Veterinary Assistant. She began as a Health Care Aid and furthered her education as a Medical Office Assistant before switching to veterinary medicine. She loves spending time with the animals at work or at the dog park with her Chihuahua, Cali, and Blue Heeler, Akita.',
  },
  {
    id: 'hurlburt',
    initials: 'JH',
    name: 'Jessica Hurlburt',
    role: 'Veterinary Assistant',
    credentials: 'Small animal care & client support',
    since: 'Since August 2023',
    bio: 'Veterinary Assistant who joined Taylor Veterinary Clinic in August 2023 and continues to expand her knowledge in the animal industry. She owns 5 cats (Alice, Zeppelin, Duncan, Archie, and Lola) and enjoys spending time with loved ones, art, and gaming.',
  },
  {
    id: 'shackleton',
    initials: 'KS',
    name: 'Kimi Shackleton',
    role: 'Veterinary Assistant',
    credentials: 'Client care & patient support',
    bio: 'Full-time mom to one daughter and dedicated pet mom to a sassy kitty named Wilbur. Working as a Veterinary Assistant with aspirations to further her career in the animal field, she spends her free time with her kids and feeding her fish, Slim Shady.',
  },
];

export const ADDITIONAL_SERVICES = [
  {
    title: 'Radiology & In-House Diagnostics',
    detail: 'Digital radiology/X-rays, blood work, urine analysis, and fecal analysis for fast, accurate answers.',
  },
  {
    title: 'Grooming & Day Boarding',
    detail: 'Our technicians and assistants offer nail trimming, lion shaves, and day boarding for clinic clients.',
  },
  {
    title: 'On-Site Pharmacy & Online Store',
    detail: 'Pick up prescriptions in clinic or browse thousands of products for dogs, cats, equine, and exotics online.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'storefront',
    src: '/src/assets/images/exterior_enhanced_v2_1798002570064.jpg',
    title: 'Clinic Exterior',
    caption: 'Unit 1C, 6315 Horn Street — easy pull-up parking right outside the front entrance in Red Deer.',
    alt: 'Front exterior of Taylor Veterinary Clinic showing red signage and front parking spaces',
  },
  {
    id: 'lobby',
    src: '/src/assets/images/lobby_enhanced_v2_1798004317371.jpg',
    title: 'Reception & Retail Lobby',
    caption: 'Our welcoming front desk with veterinary diets, pet care essentials, and direct hallway access.',
    alt: 'Interior reception desk and veterinary diet retail shelves at Taylor Veterinary Clinic',
  },
  {
    id: 'entrance-displays',
    src: '/src/assets/images/entrance_enhanced_1798004317266.jpg',
    title: 'Front Entrance & Retail Displays',
    caption: 'Bright front entrance with Hill’s and Royal Canin product shelves and pet care items.',
    alt: 'Clinic front entrance door beside pet nutrition displays and central shelving',
  },
  {
    id: 'waiting-scale',
    src: '/src/assets/images/waiting_enhanced_1798004315907.jpg',
    title: 'Waiting Area & Nutrition Shelves',
    caption: 'Bright waiting area stocked with Royal Canin and Hill’s diets plus a floor walk-on scale for dogs.',
    alt: 'Clinic waiting area with pet food displays, front desk, and walk-on dog scale',
  },
  {
    id: 'reception-desk',
    src: '/src/assets/images/reception_enhanced_1798004316886.jpg',
    title: 'Check-In Desk & Pet Care Corner',
    caption: 'Main reception counter alongside cat furniture, veterinary diets, and calming care products.',
    alt: 'Clinic check-in desk, retail shelving, and cat care display',
  },
  {
    id: 'exam',
    src: '/src/assets/images/enhanced_exam_room_1798002033220.jpg',
    title: 'Private Exam Room',
    caption: 'Calm, spotless examination rooms designed for unhurried checkups and vaccinations.',
    alt: 'Clean veterinary exam room with table, sink, cabinetry, and pet health guides',
  },
  {
    id: 'dental',
    src: '/src/assets/images/enhanced_dental_suite_1798002035948.jpg',
    title: 'Dental Suite',
    caption: 'Dedicated wet table, ultrasonic dental delivery unit, and wall-mounted dental X-ray arm.',
    alt: 'Veterinary dental room equipped with dental cart, wet table, and dental radiography arm',
  },
  {
    id: 'dental-workstation',
    src: '/src/assets/images/dental_workstation_enhanced_1798004336069.jpg',
    title: 'Dental Wet Table & X-Ray Monitor',
    caption: 'Dedicated dental procedure tub paired with wall-mounted radiography arm and imaging workstation.',
    alt: 'Veterinary dental wet table beside imaging computer workstation',
  },
  {
    id: 'xray',
    src: '/src/assets/images/enhanced_radiology_dr_1798002035582.jpg',
    title: 'Digital Radiology (DR)',
    caption: 'In-house Raymax DR digital X-ray room supporting rapid orthopedic and emergency imaging.',
    alt: 'Raymax DR digital X-ray machine, workstation, and protective aprons',
  },
  {
    id: 'radiology-hall',
    src: '/src/assets/images/enhanced_radiology_hall_1798002184272.jpg',
    title: 'Radiology Suite & Treatment Hall',
    caption: 'Central corridor connecting the Radiology Room, surgical suite, prep tables, and double wash sink.',
    alt: 'Clinic hallway showing Radiologist Room door, overhead lights, and prep tables',
  },
  {
    id: 'surgery',
    src: '/src/assets/images/enhanced_surgery_prep_1798002035492.jpg',
    title: 'Surgery & Treatment Area',
    caption: 'Dual overhead LED surgical lights and stainless preparation table beside the surgical suite door.',
    alt: 'Surgical suite barn door, prep table, and dual overhead LED surgical lights',
  },
  {
    id: 'prep-overview',
    src: '/src/assets/images/enhanced_prep_tables_1798002182182.jpg',
    title: 'Surgical Prep & Lighting',
    caption: 'Two full-length stainless preparation tables positioned under adjustable overhead LED lighting.',
    alt: 'Two stainless-steel veterinary prep tables under glowing overhead surgical lights',
  },
  {
    id: 'lab-station',
    src: '/src/assets/images/enhanced_diagnostic_lab_1798002180766.jpg',
    title: 'In-House Diagnostic Lab',
    caption: 'On-site blood chemistry and hematology analyzers supporting timely diagnosis and treatment plans.',
    alt: 'Veterinary laboratory counter with diagnostic analyzers, computer, and stainless prep tables',
  },
  {
    id: 'pharmacy-treatment',
    src: '/src/assets/images/enhanced_pharmacy_treatment_1798002180296.jpg',
    title: 'Treatment Floor & On-Site Pharmacy',
    caption: 'Fully stocked veterinary pharmacy shelving beside wet treatment and preparation stations.',
    alt: 'Clinic treatment floor showing veterinary pharmacy shelves, refrigerator, and stainless sink table',
  },
  {
    id: 'pharmacy-recovery',
    src: '/src/assets/images/pharmacy_recovery_enhanced_1798004338151.jpg',
    title: 'Pharmacy & Recovery Access',
    caption: 'Direct sightlines between medication shelves, prep stations, and patient recovery kennels.',
    alt: 'Interior view linking pharmacy shelving, sliding surgery door, and patient recovery kennels',
  },
  {
    id: 'treatment-icu',
    src: '/src/assets/images/enhanced_icu_recovery_1798002182917.jpg',
    title: 'ICU Recovery & Oxygen Enclosures',
    caption: 'Temperature- and oxygen-controlled ICU enclosures alongside the lab centrifuge and treatment station.',
    alt: 'Treatment floor with stainless ICU oxygen cages, wet prep table, and laboratory centrifuge',
  },
  {
    id: 'kennels',
    src: '/src/assets/images/enhanced_recovery_kennels_1798002182714.jpg',
    title: 'Spacious Recovery Kennels',
    caption: 'Quiet, easy-to-sanitize stainless enclosures for large dogs during surgical recovery or day boarding.',
    alt: 'Clean spacious stainless-steel dog kennels in a soft blue room',
  },
  {
    id: 'storefront-lit',
    src: '/src/assets/images/storefront_evening_enhanced_1798004337512.jpg',
    title: 'Evening Storefront View',
    caption: 'Illuminated exterior signage for easy arrival during our weekday evening hours until 8:00 PM.',
    alt: 'Front exterior of Taylor Veterinary Clinic with illuminated red signage',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'arya',
    initials: 'SA',
    name: 'Dr. S. Arya',
    role: 'Veterinarian',
    credentials: 'MSc in Animal Nutrition, University of Saskatchewan (2010)',
    focus: 'Preventive medicine, surgery and pet nutrition',
    since: 'Since May 2012',
    bio: 'At Taylor Veterinary Clinic since May 2012. MSc in Animal Nutrition, University of Saskatchewan (2010); volunteered at veterinary facilities in Lethbridge and Calgary before moving to Red Deer. Special interests: preventive medicine, surgery and pet nutrition.',
  },
  {
    id: 'nain',
    initials: 'SN',
    name: 'Dr. S. Nain',
    role: 'Veterinarian, DVM, MVet Science, PhD — Orthopedic Surgery Special Interest',
    credentials: '24 years DVM · MVet Science · PhD, University of Saskatchewan (2008)',
    focus: 'Orthopedic surgery (TPLO/ACL, fracture repair), avian & exotic care, toxicology & emergency medicine',
    since: 'Since May 2012',
    bio: 'At Taylor Veterinary Clinic since May 2012, with 24 years of experience as a DVM. MVet Science; PhD, University of Saskatchewan (2008); then two years at the Western College of Veterinary Medicine, Saskatoon, and one year at the University College of Veterinary Medicine, University of Calgary. Extensive experience in avian health, exotic animal medicine, toxicology, and emergency medicine. Multiple orthopedic courses; special interest in orthopedic surgery including TPLO/ACL and fracture repair; surgical experience also includes foreign-body surgery, enterotomy, gastrotomy and cystotomy. Not a board-certified specialist; limited hours — please call (403) 343-0888 to confirm availability.',
  },
  {
    id: 'singh',
    initials: 'CS',
    name: 'Dr. C. Singh',
    role: 'Veterinarian',
    credentials: 'Bachelor of Veterinary Sciences, KCVAS, Punjab, India',
    focus: 'Veterinary medicine and surgery',
    bio: 'Bachelor of Veterinary Sciences from KCVAS, Punjab, India. Deep interest in veterinary medicine and surgery. Enjoys time with his dog Jenny, reading, and entertaining friends and family.',
  },
  {
    id: 'kaakee',
    initials: 'PK',
    name: 'Dr. P. Kaakee',
    role: 'Veterinarian',
    credentials: 'Ontario Veterinary College (1996)',
    focus: 'Small animal veterinary medicine',
    since: 'Since 2022',
    bio: 'Dr. Pam graduated from the Ontario Veterinary College in 1996 and spent most of her early career in Standardbred racing. She joined our practice in 2022 to transition to small animal practice full time. She shares 3 cats and 3 horses with her husband and enjoys spending her free time with her horses or going on road trips.',
  },
  {
    id: 'sylvester',
    initials: 'DS',
    name: 'Dr. D. Sylvester',
    role: 'Veterinarian',
    credentials: 'Veterinarian',
    focus: 'Small animal veterinary care',
    bio: 'Profile coming soon.',
  },
];

export const VISIT_GUIDE_TABS: VisitGuideTab[] = [
  {
    id: 'first-visit',
    label: 'First Visit',
    title: 'Preparing for a smooth first appointment',
    summary:
      'Whether you just welcomed a puppy or are transferring records from another clinic, a few minutes of prep helps your veterinarian focus completely on your pet.',
    checklist: [
      {
        heading: 'Previous medical records',
        detail: 'Bring vaccination certificates, recent bloodwork, or ask your previous clinic to email history to taylorveterinaryclinic@gmail.com.',
      },
      {
        heading: 'Current food & medications',
        detail: 'Note exact brand names, doses of prescriptions, supplements, and any preventive parasite treatments used.',
      },
      {
        heading: 'Safe arrival in the lobby',
        detail: 'Keep dogs on a short non-retractable leash and cats or rabbits in a secure, towel-covered carrier for a calmer wait.',
      },
    ],
    note: 'Please plan to arrive 10 minutes early for your first appointment so we can complete your pet’s chart comfortably.',
  },
  {
    id: 'surgery-day',
    label: 'Surgery Day',
    title: 'What to expect for spay, neuter, dental, or orthopedic procedures',
    summary:
      'Our team calls you with updates as soon as your pet wakes up comfortably in recovery, and walks you through written home-care instructions at pickup.',
    checklist: [
      {
        heading: 'Overnight fasting guidance',
        detail: 'For most adult dogs and cats, remove food after midnight (unless advised otherwise). Confirm exact morning food and water instructions when booking.',
      },
      {
        heading: 'Morning admission check',
        detail: 'Your veterinarian reviews pre-anesthetic lab screening options, pain control, and answers any last-minute questions before admission.',
      },
      {
        heading: 'Quiet evening recovery',
        detail: 'Set up a warm, quiet spot away from stairs and rough play. Most routine surgical and dental patients go home the same afternoon.',
      },
    ],
    note: 'Rabbits and exotic pets should never be fasted before anesthesia—always follow the species-specific instructions provided by our team.',
  },
  {
    id: 'emergency',
    label: 'Urgent Signs',
    title: 'When to call us right away for urgent or emergency care',
    summary:
      'If something feels seriously wrong, call (403) 343-0888 before heading in so our clinical team can prepare for immediate assessment on arrival.',
    checklist: [
      {
        heading: 'Breathing or collapse',
        detail: 'Labored breathing, pale or blue gums, sudden collapse, active seizures, or uncontrolled bleeding require immediate evaluation.',
      },
      {
        heading: 'Suspected toxin ingestion',
        detail: 'Bring product packaging, plants, or medication bottles with you—Dr. S. Nain and our team have extensive toxicology experience.',
      },
      {
        heading: 'Severe pain or urinary trouble',
        detail: 'Repeated unproductive retching, bloated abdomen, inability to urinate, or sudden extreme lethargy should be assessed urgently.',
      },
    ],
    note: 'Outside regular clinic hours (Mon–Fri 8 AM–8 PM, Sat 9 AM–5 PM), please seek immediate care at the nearest 24-hour veterinary emergency hospital.',
  },
  {
    id: 'exotics',
    label: 'Online Store',
    title: 'Order pet food, supplements & supplies from home',
    summary:
      'Our official ClientVantage online store lets Red Deer and Central Alberta families order vet-approved products for convenient clinic pickup or home delivery.',
    checklist: [
      {
        heading: 'Dogs, cats & specialty diets',
        detail: 'Browse everyday diets, prescription food renewals, joint supplements, dental chews, treats, toys, and accessories.',
      },
      {
        heading: 'Exotics & large animals',
        detail: 'Find curated supplies for rabbits, hamsters, birds, reptiles, and equine companions delivered right to your door or held at Unit 1C.',
      },
      {
        heading: 'Local veterinary guidance',
        detail: 'Not sure which diet or supplement fits your pet? Call (403) 343-0888 and our team will be happy to advise.',
      },
    ],
    note: 'Shop anytime at taylorvetclinic.clientvantage.ca or ask at our front desk during your next visit.',
  },
];

export const REPUTATION_THEMES = [
  {
    title: 'Clear, honest communication',
    detail: 'Pet owners consistently highlight that our veterinarians take time to explain exam findings, X-rays, and treatment plans plainly without rushing.',
  },
  {
    title: 'Calm, welcoming staff',
    detail: 'From front desk greetings to gentle exam-room handling for anxious dogs, cats, and rabbits, families value how warmly their pets are treated.',
  },
  {
    title: 'Accessible weekday evenings',
    detail: 'Open until 8:00 PM Monday through Friday and 9:00 AM–5:00 PM Saturdays so working families across Red Deer can fit care into their week.',
  },
];

export function getClinicStatus(): {
  isOpen: boolean;
  label: string;
  sublabel: string;
  todayDayIndex: number;
} {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Edmonton',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);

    const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const hourNum = Number(parts.find((p) => p.type === 'hour')?.value ?? '9') % 24;
    const minNum = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

    const map: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    const todayDayIndex = map[weekdayStr] ?? now.getDay();
    const currentMinutes = hourNum * 60 + minNum;
    const todayHours = CLINIC_HOURS.find((h) => h.dayIndex === todayDayIndex);

    if (
      todayHours &&
      todayHours.openMinutes !== null &&
      todayHours.closeMinutes !== null &&
      currentMinutes >= todayHours.openMinutes &&
      currentMinutes < todayHours.closeMinutes
    ) {
      const closeHour = Math.floor(todayHours.closeMinutes / 60);
      const displayClose = closeHour > 12 ? `${closeHour - 12}:00 PM` : `${closeHour}:00 AM`;
      return {
        isOpen: true,
        label: 'Open now',
        sublabel: `Closes at ${displayClose} MT`,
        todayDayIndex,
      };
    }

    if (todayHours && todayHours.openMinutes !== null && currentMinutes < todayHours.openMinutes) {
      const openHour = Math.floor(todayHours.openMinutes / 60);
      return {
        isOpen: false,
        label: 'Closed now',
        sublabel: `Opens today at ${openHour}:00 AM MT`,
        todayDayIndex,
      };
    }

    for (let offset = 1; offset <= 7; offset++) {
      const nextIdx = (todayDayIndex + offset) % 7;
      const nextHours = CLINIC_HOURS.find((h) => h.dayIndex === nextIdx);
      if (nextHours && nextHours.openMinutes !== null) {
        const openHour = Math.floor(nextHours.openMinutes / 60);
        const dayText = offset === 1 ? 'tomorrow' : nextHours.day;
        return {
          isOpen: false,
          label: 'Closed now',
          sublabel: `Opens ${dayText} at ${openHour}:00 AM MT`,
          todayDayIndex,
        };
      }
    }

    return { isOpen: false, label: 'Closed now', sublabel: 'Red Deer, AB (MT)', todayDayIndex };
  } catch {
    return { isOpen: false, label: 'Mon–Fri 8 AM–8 PM', sublabel: 'Red Deer, AB (MT)', todayDayIndex: 1 };
  }
}
