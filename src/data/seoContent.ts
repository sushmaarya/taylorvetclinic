export interface ServicePageFaq {
  question: string;
  answer: string;
}

export interface ServiceRadiograph {
  src: string;
  label: string;
  caption: string;
  alt: string;
}

export const TPLO_RADIOGRAPHS: ServiceRadiograph[] = [
  {
    src: '/assets/aistudio/image_a191fd07.png',
    label: 'Lateral view · Left stifle',
    caption:
      'Post-operative lateral radiograph showing the tibial plateau leveling osteotomy (TPLO) locking plate and screws.',
    alt: 'Post-operative lateral digital X-ray of a dog left stifle showing a TPLO bone plate and locking screws',
  },
  {
    src: '/src/assets/images/tplo_xray_ap_redacted.png',
    label: 'Ventrodorsal (AP) view · Left stifle',
    caption:
      'Post-operative frontal radiograph comparing both stifles with the left tibial TPLO plate and screws in place.',
    alt: 'Post-operative ventrodorsal digital X-ray comparing both canine stifles with a TPLO plate and screws stabilizing the left tibia',
  },
];

export interface DedicatedServicePage {
  slug: string;
  bookingServiceId: string;
  navLabel: string;
  eyebrow: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  intro: string;
  image?: string;
  imageAlt?: string;
  radiographs?: ServiceRadiograph[];
  includes: string[];
  animalsTreated: string[];
  whatToExpect: {
    step: string;
    detail: string;
  }[];
  availabilityNote?: string;
  faqs: ServicePageFaq[];
  relatedArticleSlugs: string[];
}

export interface EducationalArticle {
  slug: string;
  category: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  readTime: string;
  reviewedBy: string;
  image: string;
  imageAlt: string;
  summary: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  ctaLabel: string;
  relatedServiceSlug: string;
  bookingServiceId: string;
}

export const SERVICE_AREA_COMMUNITIES = [
  'Red Deer',
  'Blackfalds',
  'Lacombe',
  'Sylvan Lake',
  'Penhold',
  'Springbrook',
  'Innisfail',
] as const;

export const DEDICATED_SERVICE_PAGES: DedicatedServicePage[] = [
  {
    slug: 'dog-and-cat-care',
    bookingServiceId: 'vaccinations',
    navLabel: 'Dog & Cat Care',
    eyebrow: 'Pet Veterinarian · Red Deer, AB',
    h1: 'Dog and cat veterinary care in Red Deer',
    seoTitle: 'Dog & Cat Veterinarian in Red Deer, AB | Taylor Veterinary Clinic',
    seoDescription:
      'Complete dog and cat veterinary care in Red Deer, Alberta: wellness exams, puppy and kitten visits, nutrition counseling, deworming, microchipping, diagnostics, and urgent care.',
    primaryKeyword: 'pet veterinarian Red Deer',
    intro:
      'From first puppy and kitten visits to senior checkups, Taylor Veterinary Clinic provides unhurried, full-service medicine for dogs and cats across Red Deer and Central Alberta. Our clinic combines practical preventive planning with in-house diagnostics, digital X-rays, and an on-site pharmacy.',
    image: '/src/assets/images/dog_cat_care_1798004011964.jpg',
    imageAlt: 'Calm golden retriever dog and tabby cat sitting peacefully together inside a bright room',
    includes: [
      'Complete nose-to-tail health and clinical examinations with medical history review',
      'Puppy and kitten starter care, growth checks, and preventive schedules',
      'Deworming and parasite prevention for gastrointestinal and external parasites',
      'Breed-, age-, and condition-specific nutrition guidance (Dr. S. Arya holds an MSc in Animal Nutrition)',
      'Permanent microchipping and national or international travel health certificates',
      'In-house blood work, urinalysis, fecal analysis, and Raymax DR digital X-rays',
      'On-site pharmacy, nail trimming, lion shaves, and day boarding',
    ],
    animalsTreated: ['Dogs & puppies', 'Cats & kittens', 'Senior companion pets'],
    whatToExpect: [
      {
        step: 'Calm check-in and medical history',
        detail:
          'We review your pet’s diet, energy, medications, and any changes at home before beginning a gentle physical exam.',
      },
      {
        step: 'Clear findings and options',
        detail:
          'Your veterinarian explains what they see in plain language and recommends diagnostics or treatments only when genuinely useful.',
      },
      {
        step: 'Tailored preventive plan',
        detail:
          'You leave with clear vaccination timing, parasite protection, diet recommendations, and direct contact info if questions come up later.',
      },
    ],
    faqs: [
      {
        question: 'How often should my dog or cat see a veterinarian?',
        answer:
          'Healthy adult dogs and cats typically benefit from an annual wellness exam. Puppies, kittens, senior pets, and pets managing chronic conditions may need more frequent visits.',
      },
      {
        question: 'Do you accept new dog and cat patients in Red Deer?',
        answer:
          'Yes. We welcome new clients from Red Deer, Blackfalds, Lacombe, Sylvan Lake, Penhold, Springbrook, and Innisfail. Call (403) 343-0888 or request an appointment online.',
      },
      {
        question: 'Do you offer urgent sick visits for dogs and cats?',
        answer:
          'Yes. Urgent care and daytime emergency stabilization are available during regular clinic hours (Mon–Fri 8:00 AM–8:00 PM, Sat 9:00 AM–5:00 PM). Call before arriving so our team can prepare.',
      },
    ],
    relatedArticleSlugs: ['how-often-do-cats-need-vaccinations', 'when-should-i-spay-or-neuter-my-dog', 'dog-ate-something-poisonous'],
  },
  {
    slug: 'spay-and-neuter',
    bookingServiceId: 'spay-neuter',
    navLabel: 'Spay & Neuter',
    eyebrow: 'Surgical Sterilization · Red Deer, AB',
    h1: 'Spay and neuter surgery in Red Deer',
    seoTitle: 'Spay & Neuter Red Deer, AB | Taylor Veterinary Clinic',
    seoDescription:
      'Safe dog and cat spay and neuter surgery in Red Deer, Alberta with pre-anesthetic checks, pain management, supervised recovery, and clear home-care guidance.',
    primaryKeyword: 'spay and neuter Red Deer',
    intro:
      'Spaying and neutering protect your dog or cat’s long-term health while preventing unwanted litters. At Taylor Veterinary Clinic, every sterilization procedure includes attentive anesthesia monitoring, proactive pain control, and a calm, supervised recovery before same-day discharge.',
    image: '/src/assets/images/puppy_wellness_1798004014076.jpg',
    imageAlt: 'Healthy young golden retriever puppy sitting attentively on soft green grass',
    includes: [
      'Pre-anesthetic physical examination and optional pre-surgical blood work screening',
      'Individualized anesthesia protocol and proactive pain management',
      'Continuous patient monitoring throughout surgery and waking recovery',
      'Warm, quiet post-operative recovery enclosure stay',
      'Written discharge care instructions and incision-monitoring guidance',
      'Follow-up support from our Red Deer team for any healing questions',
    ],
    animalsTreated: ['Dogs & puppies', 'Cats & kittens'],
    whatToExpect: [
      {
        step: 'Timing consultation and booking',
        detail:
          'The recommended ideal age is around 6 months, though breed size and health matter. We confirm fasting instructions and arrival time when scheduling.',
      },
      {
        step: 'Morning admission and surgery',
        detail:
          'Your pet receives a morning assessment before surgery in our equipped suite. We call you as soon as they wake up comfortably in recovery.',
      },
      {
        step: 'Same-day afternoon pickup',
        detail:
          'Most dogs and cats go home the same afternoon with pain medication, activity-restriction guidance, and a clear recovery checklist.',
      },
    ],
    faqs: [
      {
        question: 'What is the ideal age to spay or neuter a dog or cat?',
        answer:
          'Our recommended baseline is 6 months of age. For certain large- or giant-breed dogs, your veterinarian can discuss the best timing during a puppy exam.',
      },
      {
        question: 'What are the main health benefits of spaying and neutering?',
        answer:
          'Spaying prevents unwanted pregnancies and uterine infections (pyometra, metritis), ovarian cysts, and lowers mammary tumor risk. Neutering prevents unwanted litters and reduces prostatitis, paraphimosis, and certain hormone-driven behaviors.',
      },
      {
        question: 'Should my pet fast the night before surgery?',
        answer:
          'For most adult dogs and cats, food is removed after midnight before morning admission. Always confirm exact food and water instructions when booking your procedure.',
      },
    ],
    relatedArticleSlugs: ['when-should-i-spay-or-neuter-my-dog'],
  },
  {
    slug: 'dental-care',
    bookingServiceId: 'dental',
    navLabel: 'Dental Care',
    eyebrow: 'Veterinary Dentistry · Red Deer, AB',
    h1: 'Pet dental cleaning and dentistry in Red Deer',
    seoTitle: 'Pet Dental Cleaning Red Deer, AB | Taylor Veterinary Clinic',
    seoDescription:
      'Professional dog and cat dental cleaning in Red Deer, Alberta. Ultrasonic scaling, polishing, oral health exams, dental X-ray room, and home hygiene guidance.',
    primaryKeyword: 'pet dental cleaning Red Deer',
    intro:
      'Healthy teeth and gums keep dogs and cats comfortable and protect against painful oral infection and avoidable tooth loss. Our dedicated dental suite in Red Deer pairs ultrasonic scaling and polishing with tooth-by-tooth assessment and practical home-care advice.',
    image: '/src/assets/images/enhanced_dental_suite_1798002035948.jpg',
    imageAlt: 'Dedicated veterinary dental suite with dental unit and wall-mounted X-ray arm',
    includes: [
      'Complete oral cavity exam and tooth-by-tooth assessment under anesthesia',
      'Ultrasonic scaling to remove plaque and hardened tartar buildup',
      'Enamel polishing to smooth tooth surfaces and slow future buildup',
      'Dedicated dental wet table and wall-mounted dental radiography arm',
      'Safe anesthesia monitoring and proactive pain control when needed',
      'Practical brushing and home dental hygiene recommendations',
    ],
    animalsTreated: ['Dogs', 'Cats'],
    whatToExpect: [
      {
        step: 'Oral exam and estimate',
        detail:
          'During a routine checkup or dental consultation, your veterinarian grades tartar buildup and gum health and reviews next steps clearly.',
      },
      {
        step: 'Morning drop-off for anesthetized cleaning',
        detail:
          'Full cleanings are performed under safe anesthesia so your pet stays stress-free while teeth and gumlines are thoroughly cleaned.',
      },
      {
        step: 'Same-day discharge and home plan',
        detail:
          'We call once your pet is awake in recovery and share tailored home brushing, dental diet, or soft-food recovery instructions at pickup.',
      },
    ],
    faqs: [
      {
        question: 'What are signs my dog or cat needs a dental cleaning?',
        answer:
          'Bad breath, yellow or brown tartar along the gumline, red or bleeding gums, pawing at the mouth, drooling, or reluctance to chew kibble are common signs to book an oral exam.',
      },
      {
        question: 'Why is anesthesia needed for pet dental cleanings?',
        answer:
          'Anesthesia allows complete, pain-free cleaning under the gumline—where dental disease begins—and lets our team safely inspect every tooth without causing stress.',
      },
      {
        question: 'How often should pets have dental cleanings?',
        answer:
          'Frequency depends on breed, age, and home dental care. Small-breed dogs and many cats may need cleanings more regularly, while annual exams help time cleanings early.',
      },
    ],
    relatedArticleSlugs: ['how-often-should-pets-have-dental-cleanings'],
  },
  {
    slug: 'vaccinations',
    bookingServiceId: 'vaccinations',
    navLabel: 'Vaccinations',
    eyebrow: 'Preventive Immunization · Red Deer, AB',
    h1: 'Dog and cat vaccinations in Red Deer',
    seoTitle: 'Pet Vaccinations Red Deer, AB | Taylor Veterinary Clinic',
    seoDescription:
      'Dog, cat, puppy, and kitten vaccinations in Red Deer, Alberta: Rabies, DA2PP, Bordetella, Leptospirosis, Lyme disease, FVRCP, and Feline Leukemia.',
    primaryKeyword: 'pet vaccinations Red Deer',
    intro:
      'Vaccinations protect pets across Central Alberta from preventable, sometimes life-threatening diseases. Every vaccine appointment begins with a full clinical exam so your veterinarian can build a schedule suited to your pet’s age, health, and outdoor lifestyle.',
    image: '/src/assets/images/enhanced_exam_room_1798002033220.jpg',
    imageAlt: 'Examination room ready for dog and cat vaccination appointments in Red Deer',
    includes: [
      'Full physical examination before any immunization is administered',
      'Canine vaccines: Rabies, DA2PP (Distemper, Parvovirus, Adenovirus/Hepatitis, Parainfluenza)',
      'Lifestyle canine vaccines: Bordetella (Kennel Cough), Leptospirosis, and Lyme disease',
      'Feline vaccines: Rabies, FVRCP (Panleukopenia, Rhinotracheitis, Calicivirus), and Feline Leukemia (FeLV)',
      'Puppy and kitten starter series and annual adult booster planning',
      'Deworming and travel vaccination certificates when needed',
    ],
    animalsTreated: ['Dogs & puppies', 'Cats & kittens'],
    whatToExpect: [
      {
        step: 'Lifestyle and exposure check',
        detail:
          'We ask about dog parks, grooming, boarding, rural trails, wildlife exposure, and indoor/outdoor habits to avoid unnecessary vaccines while covering real risks.',
      },
      {
        step: 'Gentle exam and vaccination',
        detail:
          'Your pet receives a full nose-to-tail exam first to confirm they are healthy enough for immunization, followed by quick, gentle administration.',
      },
      {
        step: 'Clear booster schedule',
        detail:
          'You leave with updated records (helpful for boarding, grooming, or travel) and clear timing for upcoming boosters.',
      },
    ],
    faqs: [
      {
        question: 'Which dog vaccines do you offer in Red Deer?',
        answer:
          'We offer Rabies, DA2PP (Distemper, Parvovirus, Adenovirus/Hepatitis, Parainfluenza), Bordetella (Kennel Cough), Leptospirosis, and Lyme disease.',
      },
      {
        question: 'Which cat vaccines do you offer?',
        answer:
          'We offer Rabies, FVRCP (Panleukopenia/feline distemper, Rhinotracheitis, Calicivirus), and Feline Leukemia (FeLV).',
      },
      {
        question: 'Do strictly indoor cats still need vaccinations?',
        answer:
          'Yes. Core vaccines like Rabies and FVRCP remain important for indoor cats because viruses can travel indoors on shoes or clothing and accidental escapes happen.',
      },
    ],
    relatedArticleSlugs: ['how-often-do-cats-need-vaccinations'],
  },
  {
    slug: 'bird-and-avian-care',
    bookingServiceId: 'bird-avian',
    navLabel: 'Bird & Avian Care',
    eyebrow: 'Avian & Exotic Medicine · Central Alberta',
    h1: 'Bird and avian veterinary care in Red Deer & Alberta',
    seoTitle: 'Bird & Avian Veterinarian Alberta | Taylor Veterinary Clinic Red Deer',
    seoDescription:
      'Bird, avian, and exotic pet health exams in Red Deer, Alberta. Call (403) 343-0888 to confirm availability with Dr. S. Nain (not board-certified; limited hours).',
    primaryKeyword: 'bird veterinarian Alberta',
    intro:
      'Birds and exotic pets hide illness instinctively, making attentive, species-aware veterinary care essential. Drawing on Dr. S. Nain’s background in avian health and exotic animal medicine, Taylor Veterinary Clinic offers clinical exams and guidance for bird and exotic-pet families across Red Deer and Central Alberta.',
    image: '/src/assets/images/editorial/bird_cockatiel.jpg',
    imageAlt: 'Healthy yellow and grey companion cockatiel portrait with crest raised',
    includes: [
      'Clinical health examinations for companion birds and exotic pets',
      'Husbandry, diet, cage environment, and preventive wellness discussions',
      'Early illness assessment for respiratory, feather, weight, or appetite changes',
      'In-house diagnostic support including lab work and digital X-rays when appropriate',
      'Curated bird and exotic supplies available through our online store (taylorvetclinic.clientvantage.ca)',
    ],
    animalsTreated: ['Companion birds', 'Exotic pets (please call ahead to confirm your specific species)'],
    whatToExpect: [
      {
        step: 'Call first to confirm species & scheduling',
        detail:
          'Because avian appointments are scheduled with limited hours, please call (403) 343-0888 so our desk can confirm availability and safe transport advice for your bird.',
      },
      {
        step: 'Low-stress arrival in a secure carrier',
        detail:
          'Transport birds in a warm, covered travel carrier to minimize drafts and visual stress, and bring photos of their cage, diet, and recent droppings if helpful.',
      },
      {
        step: 'Gentle exam and clear care plan',
        detail:
          'Your veterinarian reviews husbandry, assesses body condition and breathing, and discusses any recommended diagnostics or dietary adjustments plainly.',
      },
    ],
    availabilityNote:
      'Please note: Dr. S. Nain has extensive experience in avian health, exotic animal medicine, and toxicology, and is not a board-certified avian specialist. Hours for avian exams are limited — please call (403) 343-0888 to confirm availability for your bird or exotic species.',
    faqs: [
      {
        question: 'What are common warning signs of illness in a pet bird?',
        answer:
          'Fluffed feathers for long periods, sitting at the bottom of the cage, tail bobbing, labored breathing, discharge around eyes or nares, sudden quietness, weight loss, or changes in droppings all warrant prompt veterinary advice.',
      },
      {
        question: 'Do I need to call before bringing a bird in?',
        answer:
          'Yes. Calling (403) 343-0888 ahead lets us confirm Dr. Nain’s availability, verify we can see your specific species, and prepare a calm exam room.',
      },
      {
        question: 'Do you carry bird and exotic pet supplies?',
        answer:
          'Yes. Our official online store at taylorvetclinic.clientvantage.ca carries food, supplements, and supplies for birds, rabbits, hamsters, and reptiles for pickup or delivery.',
      },
    ],
    relatedArticleSlugs: ['signs-of-illness-in-birds'],
  },
  {
    slug: 'surgery',
    bookingServiceId: 'orthopedic',
    navLabel: 'Orthopedic & Surgery',
    eyebrow: 'Surgical Care · Red Deer, AB',
    h1: 'Orthopedic and general veterinary surgery in Red Deer',
    seoTitle: 'Veterinary Surgery Red Deer, AB | TPLO/ACL & Fracture Repair',
    seoDescription:
      'Dog and cat surgery in Red Deer, AB: TPLO/ACL procedures, fracture repair, foreign-body surgery, enterotomy, gastrotomy, and cystotomy. Call (403) 343-0888.',
    primaryKeyword: 'veterinary surgery Red Deer',
    intro:
      'Taylor Veterinary Clinic provides general soft-tissue and orthopedic surgery for dogs and cats in Red Deer, supported by Raymax DR digital radiography, pre-operative in-house blood work, dual LED surgical lighting, and oxygen-controlled ICU recovery enclosures.',
    image: '/src/assets/images/enhanced_radiology_dr_1798002035582.jpg',
    imageAlt: 'Raymax DR digital radiography room used for orthopedic and surgical evaluations',
    radiographs: TPLO_RADIOGRAPHS,
    includes: [
      'Orthopedic surgery: TPLO / ACL (cranial cruciate ligament) procedures and fracture repair',
      'General & GI surgery: foreign-body removal, enterotomy, and gastrotomy',
      'Urinary surgery: cystotomy (bladder stone removal and urinary procedures)',
      'Soft-tissue mass removals, laceration repairs, and urgent abdominal procedures',
      'In-house Raymax DR digital X-rays and pre-operative diagnostic lab screening',
      'Oxygen-controlled ICU recovery monitoring and structured post-operative follow-up',
    ],
    animalsTreated: ['Dogs', 'Cats'],
    whatToExpect: [
      {
        step: 'Consultation and digital X-rays',
        detail:
          'For orthopedic or limping concerns, we evaluate joint stability and take on-site digital X-rays to confirm diagnosis and walk through surgical options.',
      },
      {
        step: 'Pre-op lab work and attentive anesthesia',
        detail:
          'Before surgery, our team reviews blood work, fluid therapy, and individualized pain control so your pet is closely supported throughout the procedure.',
      },
      {
        step: 'Recovery updates and rehab planning',
        detail:
          'We call once your pet is awake in recovery and send you home with clear rest, incision care, medication, and recheck instructions.',
      },
    ],
    availabilityNote:
      'Dr. S. Nain brings 24 years as a DVM, MVet Science, PhD (U of S, 2008), and multiple orthopedic courses with a special interest in orthopedic surgery. Dr. Nain is not a board-certified specialist and has limited hours — call (403) 343-0888 to confirm availability.',
    faqs: [
      {
        question: 'Is TPLO/ACL surgery available in Red Deer?',
        answer:
          'Yes. TPLO/ACL procedures and fracture repair are offered at Taylor Veterinary Clinic in Red Deer. Call (403) 343-0888 to confirm Dr. Nain’s availability and schedule an assessment.',
      },
      {
        question: 'Are pre-surgical X-rays and blood work done in house?',
        answer:
          'Yes. Our Raymax DR digital X-ray suite and in-house blood chemistry/hematology analyzers help evaluate patients promptly without external delays.',
      },
      {
        question: 'What general soft-tissue surgeries do you perform?',
        answer:
          'Beyond spays and neuters, surgical experience includes foreign-body surgery, enterotomy, gastrotomy, cystotomy, and wound/mass procedures.',
      },
    ],
    relatedArticleSlugs: ['dog-ate-something-poisonous', 'when-should-i-spay-or-neuter-my-dog'],
  },
];

export const EDUCATIONAL_ARTICLES: EducationalArticle[] = [
  {
    slug: 'tplo-acl-surgery-red-deer',
    category: 'Orthopedic Surgery',
    title: 'Signs of a torn ACL (CCL) and what to expect from TPLO surgery',
    seoTitle: 'TPLO / ACL Surgery Guide for Dogs | Red Deer, AB',
    seoDescription:
      'Recognize early signs of a cranial cruciate ligament (ACL) tear in dogs, how digital X-rays confirm it, and what to expect from TPLO consultations in Red Deer.',
    readTime: '3 min read',
    reviewedBy: 'Taylor Veterinary Clinic team',
    image: '/src/assets/images/enhanced_radiology_dr_1798002035582.jpg',
    imageAlt: 'Raymax DR digital radiography room used for orthopedic and ACL evaluations in Red Deer',
    summary:
      'Sudden limping, sitting with one leg kicked out, or reluctance to climb stairs can signal a cranial cruciate ligament (ACL) tear. On-site digital X-rays help confirm the injury and guide your dog’s surgical or recovery plan.',
    keyTakeaways: [
      'Watch for sudden hind-leg limping, stiffness after rest, or toe-touching after play.',
      'In-house Raymax DR digital X-rays help diagnose ligament injuries and fractures promptly.',
      'Dr. S. Nain has limited orthopedic hours and is not board-certified—call (403) 343-0888 to confirm availability.',
    ],
    sections: [
      {
        heading: 'Common signs of a knee or bone injury',
        paragraphs: [
          'Cranial cruciate ligament (CCL/ACL) tears are among the most common orthopedic injuries in active dogs. Some happen suddenly during a turn or jump, while others develop gradually with mild limping that worsens after exercise.',
        ],
        bullets: [
          'Favoring or refusing to bear weight on one hind leg.',
          'Stiffness when rising after a nap, difficulty jumping into the car, or sitting asymmetrically.',
          'Swelling around the knee joint or clicking sensations during movement.',
        ],
      },
      {
        heading: 'How orthopedic consultations work in Red Deer',
        paragraphs: [
          'Your veterinarian performs a gentle physical and orthopedic exam followed by on-site Raymax DR digital X-rays to assess the joint, rule out fractures, and discuss surgical options such as TPLO/ACL procedures and fracture repair.',
          'Pre-operative blood work, attentive anesthesia, dual LED surgical lighting, and oxygen-controlled recovery support your pet from admission through same-day or supervised recovery updates.',
        ],
      },
      {
        heading: 'Confirming Dr. S. Nain’s availability',
        paragraphs: [
          'Dr. S. Nain brings 24 years as a DVM, MVet Science, PhD (University of Saskatchewan, 2008), and multiple orthopedic courses with a special interest in orthopedic surgery. Because Dr. Nain is not a board-certified specialist and works limited hours, please call (403) 343-0888 to confirm availability and book an assessment.',
        ],
      },
    ],
    ctaLabel: 'Book an orthopedic assessment',
    relatedServiceSlug: 'surgery',
    bookingServiceId: 'orthopedic',
  },
  {
    slug: 'when-should-i-spay-or-neuter-my-dog',
    category: 'Preventive Surgery',
    title: 'When should I spay or neuter my dog?',
    seoTitle: 'When Should I Spay or Neuter My Dog? | Taylor Veterinary Clinic',
    seoDescription:
      'Learn the recommended age to spay or neuter your dog in Red Deer, key health benefits for females and males, and what to expect on surgery day.',
    readTime: '3 min read',
    reviewedBy: 'Taylor Veterinary Clinic team',
    image: '/src/assets/images/puppy_wellness_1798004014076.jpg',
    imageAlt: 'Healthy golden retriever puppy on green grass — spay and neuter timing guide',
    summary:
      'Choosing the right timing for spaying or neutering balances preventive health benefits with your dog’s breed, size, and lifestyle. Around 6 months of age is our standard baseline, with individualized timing discussed at your puppy exam.',
    keyTakeaways: [
      'Around 6 months of age is the recommended baseline for most dogs and cats.',
      'Spaying prevents unwanted pregnancies, pyometra/metritis, ovarian cysts, and lowers mammary tumor risk.',
      'Neutering reduces prostatitis, paraphimosis, roaming, and certain hormone-driven behaviors.',
    ],
    sections: [
      {
        heading: 'Why 6 months is the common benchmark',
        paragraphs: [
          'For most companion dogs and cats, spaying or neutering around 6 months of age allows healthy early development while stepping in before first heat cycles or roaming behaviors become established.',
          'Because larger breeds finish growing later than small breeds, your veterinarian may occasionally recommend adjusting timing during a puppy wellness visit.',
        ],
      },
      {
        heading: 'Health benefits you prevent early',
        paragraphs: [
          'Beyond preventing unexpected litters, sterilization eliminates or lowers the risk of several serious medical problems later in life:',
        ],
        bullets: [
          'Females (spay): prevents life-threatening uterine infections (pyometra and metritis), ovarian cysts, and reduces mammary gland tumor risk.',
          'Males (neuter): prevents unwanted litters and lowers the risk of prostatitis, paraphimosis, and hormone-driven marking or roaming.',
        ],
      },
      {
        heading: 'How to prepare for surgery day',
        paragraphs: [
          'Confirm overnight fasting instructions when booking, keep your dog calm the morning of admission, and set up a quiet, stair-free recovery corner at home. Most dogs go home the same afternoon with written pain-control and incision-care instructions.',
        ],
      },
    ],
    ctaLabel: 'Book a spay or neuter consultation',
    relatedServiceSlug: 'spay-and-neuter',
    bookingServiceId: 'spay-neuter',
  },
  {
    slug: 'how-often-do-cats-need-vaccinations',
    category: 'Preventive Care',
    title: 'How often do cats need vaccinations?',
    seoTitle: 'How Often Do Cats Need Vaccinations? | Taylor Veterinary Clinic',
    seoDescription:
      'A practical guide to kitten vaccine schedules, annual cat boosters, FVRCP, Rabies, and Feline Leukemia protection for indoor and outdoor cats in Alberta.',
    readTime: '3 min read',
    reviewedBy: 'Taylor Veterinary Clinic team',
    image: '/src/assets/images/editorial/cat_tabby.jpg',
    imageAlt: 'Calm tuxedo cat with bright green eyes against a soft sage wall',
    summary:
      'Kittens need a short series of starter boosters to build lasting immunity, followed by tailored annual or scheduled boosters as adults. Both indoor and outdoor cats benefit from core protection.',
    keyTakeaways: [
      'Core feline vaccines offered at our clinic include Rabies and FVRCP.',
      'Feline Leukemia (FeLV) is recommended for kittens, outdoor cats, or cats exposed to unfamiliar felines.',
      'Annual wellness exams let your veterinarian tailor boosters to your cat’s actual lifestyle and risk.',
    ],
    sections: [
      {
        heading: 'Kitten series vs. adult boosters',
        paragraphs: [
          'Young kittens receive a series of vaccinations spaced a few weeks apart because temporary maternal antibodies fade gradually. Once the starter series finishes, your cat transitions to adult maintenance boosters reviewed during yearly checkups.',
        ],
      },
      {
        heading: 'Vaccines for indoor and outdoor cats',
        paragraphs: [
          'Even strictly indoor cats benefit from core vaccines because hardy viruses can travel inside on shoes or clothing, and accidental door-dashes happen quickly.',
        ],
        bullets: [
          'FVRCP: protects against Panleukopenia (feline distemper), Rhinotracheitis, and Calicivirus.',
          'Rabies: essential protection for both indoor and outdoor cats.',
          'Feline Leukemia (FeLV): recommended for kittens, outdoor explorers, and multi-cat households with outside exposure.',
        ],
      },
    ],
    ctaLabel: 'Schedule your cat’s vaccine visit',
    relatedServiceSlug: 'vaccinations',
    bookingServiceId: 'vaccinations',
  },
  {
    slug: 'dog-ate-something-poisonous',
    category: 'Urgent & Toxicology',
    title: 'What should I do if my dog eats something poisonous?',
    seoTitle: 'Dog Ate Something Poisonous? Urgent Steps | Red Deer Vet',
    seoDescription:
      'Immediate steps if your dog ingests chocolate, medications, plants, or household toxins. Call Taylor Veterinary Clinic at (403) 343-0888 during open hours.',
    readTime: '3 min read',
    reviewedBy: 'Taylor Veterinary Clinic team',
    image: '/src/assets/images/editorial/dog_smiling.jpg',
    imageAlt: 'Alert friendly beagle looking at camera outdoors',
    summary:
      'Quick, calm action makes a major difference after a suspected toxin exposure. Call a veterinarian right away before attempting home remedies, and keep packaging or plant samples to help guide treatment.',
    keyTakeaways: [
      'Call (403) 343-0888 immediately during clinic hours (Mon–Fri 8 AM–8 PM, Sat 9 AM–5 PM).',
      'Do NOT induce vomiting at home unless a veterinarian specifically instructs you to do so.',
      'Bring packaging, medication bottles, or a photo/sample of the substance to the clinic.',
    ],
    sections: [
      {
        heading: 'First 5 minutes: stay calm and gather details',
        paragraphs: [
          'Remove any remaining substance from your dog’s reach, then note what was eaten, roughly how much, your dog’s weight, and what time it happened. Never give salt, milk, or hydrogen peroxide without direct veterinary instruction—some toxins cause worse injury if vomited back up.',
        ],
      },
      {
        heading: 'Common household hazards to watch for',
        paragraphs: [
          'Many everyday items in Alberta homes and yards can be dangerous for dogs and cats:',
        ],
        bullets: [
          'Chocolate, xylitol (sugar-free gum and some peanut butters), grapes, raisins, and onions/garlic.',
          'Human pain relievers, prescription medications, cannabis edibles, and caffeine.',
          'Antifreeze, rodenticides, household cleaners, and toxic plants (including lilies, which are severely toxic to cats).',
        ],
      },
      {
        heading: 'When we are open vs. after hours',
        paragraphs: [
          'During regular hours (Monday–Friday 8:00 AM–8:00 PM, Saturday 9:00 AM–5:00 PM), call (403) 343-0888 while heading in so our team—including Dr. S. Nain, who has extensive toxicology and emergency medicine experience—can prepare for arrival. Outside regular hours or on Sundays, go directly to the nearest 24-hour veterinary emergency hospital.',
        ],
      },
    ],
    ctaLabel: 'See urgent & surgical care details',
    relatedServiceSlug: 'surgery',
    bookingServiceId: 'emergency-care',
  },
  {
    slug: 'signs-of-illness-in-birds',
    category: 'Avian & Exotic Care',
    title: 'What are the signs of illness in birds?',
    seoTitle: 'Signs of Illness in Pet Birds | Avian Care Red Deer, AB',
    seoDescription:
      'Learn subtle early signs of illness in pet birds—from fluffed feathers and tail bobbing to appetite changes—and when to call a veterinarian in Red Deer.',
    readTime: '3 min read',
    reviewedBy: 'Taylor Veterinary Clinic team',
    image: '/src/assets/images/editorial/bird_cockatiel.jpg',
    imageAlt: 'Bright-eyed companion cockatiel portrait for avian health guide',
    summary:
      'Because birds instinctively mask weakness to avoid appearing vulnerable, even small changes in posture, voice, appetite, or droppings matter. Early veterinary checks lead to far better outcomes.',
    keyTakeaways: [
      'Birds often hide illness until it is advanced—subtle daily changes deserve attention.',
      'Tail bobbing, labored breathing, or sitting on the cage floor are urgent warning signs.',
      'Call (403) 343-0888 ahead to confirm availability for avian exams (limited hours).',
    ],
    sections: [
      {
        heading: 'Physical and breathing changes',
        paragraphs: [
          'Watch your bird’s posture and breathing closely each day while they rest quietly:',
        ],
        bullets: [
          'Sitting fluffed up for long stretches or resting on the bottom of the cage.',
          'Tail bobbing with each breath, open-mouth breathing, wheezing, or sneezing.',
          'Discharge or crusting around the eyes or nostrils, swollen eyes, or sudden feather plucking.',
        ],
      },
      {
        heading: 'Behavior, appetite, and droppings',
        paragraphs: [
          'A sudden change in vocalization—becoming unusually quiet or sleeping far more than usual—is often the first clue. Monitor seed hulls vs. actual food eaten, check water intake, and glance at cage-liner droppings daily for watery changes, unusual colour, or undigested food.',
        ],
      },
      {
        heading: 'Preparing for an avian vet visit',
        paragraphs: [
          'Call (403) 343-0888 first to confirm appointment availability (Dr. S. Nain is not a board-certified avian specialist and works limited hours). Keep your bird warm and draft-free in a covered carrier during transport, and bring notes on their diet and cage setup.',
        ],
      },
    ],
    ctaLabel: 'Explore bird & avian care',
    relatedServiceSlug: 'bird-and-avian-care',
    bookingServiceId: 'bird-avian',
  },
  {
    slug: 'how-often-should-pets-have-dental-cleanings',
    category: 'Dental Health',
    title: 'How often should pets have dental cleanings?',
    seoTitle: 'How Often Should Pets Have Dental Cleanings? | Red Deer Vet',
    seoDescription:
      'Find out how often dogs and cats need veterinary dental cleanings, signs of gum disease to watch for, and simple home dental care habits.',
    readTime: '3 min read',
    reviewedBy: 'Taylor Veterinary Clinic team',
    image: '/src/assets/images/pet_dental_smile_1798004015291.jpg',
    imageAlt: 'Happy golden Labrador dog smiling with clean healthy white teeth',
    summary:
      'Most dogs and cats benefit from an oral exam every year, while professional dental cleanings depend on breed, age, and tartar buildup. Consistent home care can extend the time between cleanings and keep gums comfortable.',
    keyTakeaways: [
      'Have your pet’s teeth and gums checked at least once a year during their wellness exam.',
      'Bad breath, brown tartar, red gums, and chewing on one side indicate it is time for a cleaning.',
      'Regular brushing with pet-safe toothpaste helps slow plaque buildup between clinic visits.',
    ],
    sections: [
      {
        heading: 'Why timing varies from pet to pet',
        paragraphs: [
          'Small-breed dogs, flat-faced breeds, and many cats tend to accumulate plaque faster because teeth sit closer together. Some pets need professional cleanings every 12 months, while larger dogs with diligent brushing may go longer between procedures.',
        ],
      },
      {
        heading: 'Signs not to wait for the next annual visit',
        paragraphs: [
          'Book an oral exam sooner if you notice persistent bad breath, yellowing or brown crust near the gumline, bright red or bleeding gums, drooling, dropping kibble, or favoring one side while chewing.',
        ],
      },
      {
        heading: 'Keeping teeth cleaner at home',
        paragraphs: [
          'Daily or several-times-weekly brushing with a veterinary pet toothpaste (never human toothpaste) is the gold standard. VOHC-accepted dental chews and targeted dental diets can also help slow tartar between professional cleanings.',
        ],
      },
    ],
    ctaLabel: 'Book a pet dental assessment',
    relatedServiceSlug: 'dental-care',
    bookingServiceId: 'dental',
  },
];
