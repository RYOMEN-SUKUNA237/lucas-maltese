export interface Guide {
  id: string;
  slug: string;
  title: string;
  summary: string;
  readingTimeMin: number;
  publishedDate: string;
  sections: Array<{ heading?: string; body: string }>;
}

export const guides: Guide[] = [
  {
    id: "1",
    slug: "grooming-the-maltese-coat",
    title: "Grooming the Maltese coat",
    summary:
      "A practical guide to keeping the silk coat tangle-free, clean, and correctly conditioned between professional appointments.",
    readingTimeMin: 8,
    publishedDate: "2024-07-10",
    sections: [
      {
        body: "The Maltese coat is a single layer of fine, silky hair — not fur — which means it grows continuously rather than shedding seasonally. This is one of the breed's great advantages for allergy-sensitive households, but it does mean that without regular attention the coat will mat rapidly, especially at friction points: behind the ears, under the collar, at the armpits, and between the hind legs.",
      },
      {
        heading: "Daily brushing",
        body: "A five-minute daily brush is far more effective than a long weekly session. Use a pin brush without balls on the tips, and work section by section from the skin outward — never drag from the top of the coat downward through tangles. If you hit resistance, hold the coat above the mat with your fingers to protect the skin and work through it gently with a wide-tooth metal comb.",
      },
      {
        heading: "Bathing frequency",
        body: "Bath your Maltese every seven to ten days. Use a shampoo formulated for white or silver coats — these contain optical brighteners that counteract the faint yellowing that builds around the mouth and paws. Rinse thoroughly: residue left in the coat attracts dirt and dulls the silk. Apply a lightweight leave-in conditioner while the coat is still damp and comb through before drying.",
      },
      {
        heading: "Professional grooming",
        body: "Plan a professional appointment every six weeks at a minimum. A skilled groomer will trim the pads, nails, and facial hair; clean the ears; and scissor the coat back to a manageable length if you keep a shorter trim. Budget accordingly — Maltese grooming at a quality salon runs considerably more than a standard small-dog cut, because the coat requires time and expertise.",
      },
      {
        heading: "The topknot",
        body: "If you keep your Maltese in a traditional long coat, the topknot — the gathered hair above the eyes — is both functional and characteristic. Use a small latex-free band; metal or rubber bands break hair. Retie it daily to prevent the hair from folding under constant tension in the same place. Remove the topknot before bed and gently comb out any creasing.",
      },
    ],
  },
  {
    id: "2",
    slug: "managing-tear-stains",
    title: "Managing tear stains",
    summary:
      "Why Maltese dogs develop rust-brown staining below the eyes, what causes it, and the straightforward steps that genuinely help.",
    readingTimeMin: 6,
    publishedDate: "2024-07-24",
    sections: [
      {
        body: "Tear staining — the rust-brown discolouration that appears below the inner corner of the eye and tracks down the muzzle — is one of the most common concerns for Maltese owners. On a white coat, it is especially visible. Understanding the cause is the first step to managing it well.",
      },
      {
        heading: "What causes it",
        body: "The staining is caused by a pigment called porphyrin, which is present in tears, saliva, and urine. When tear fluid overflows onto the face — as it does when the tear ducts are blocked or when the dog produces tears faster than they drain — the porphyrin oxidises on the coat and leaves that characteristic reddish-brown mark. The staining itself is harmless. The overflow may not be.",
      },
      {
        heading: "Rule out medical causes first",
        body: "Before treating staining cosmetically, ask your vet to check for: blocked or narrow tear ducts (a common structural issue in the breed), eyelid abnormalities such as entropion, irritation from dust or allergens, and dental disease, which can compress the drainage pathway. If there is an underlying cause, addressing it will reduce staining more reliably than any topical product.",
      },
      {
        heading: "Daily maintenance",
        body: "Wipe the face gently with a damp cotton pad each morning to remove accumulated discharge before it dries and sets. Some breeders and groomers recommend a dilute boric acid solution, which has mild astringent and brightening properties. Dry the area thoroughly afterwards — persistent moisture encourages yeast, which adds a darker, musty-smelling layer to the staining.",
      },
      {
        heading: "What does not help",
        body: "Avoid oral additives that promise to eliminate staining through the bloodstream. Many contain low-dose antibiotics, which have no place as cosmetic supplements. Bleaching products applied directly to the face carry risk of eye irritation. A consistent cleaning routine and good diet will achieve more over time than any shortcut.",
      },
    ],
  },
  {
    id: "3",
    slug: "the-first-thirty-days",
    title: "The first 30 days",
    summary:
      "A week-by-week framework for settling a Maltese puppy into a new home with the least possible stress for both parties.",
    readingTimeMin: 10,
    publishedDate: "2024-08-05",
    sections: [
      {
        body: "The first month after a puppy arrives is the period that shapes the next fifteen years. Not because early experience is irreversible — dogs are remarkably adaptable — but because good habits are significantly easier to establish than to fix. What follows is a framework, not a schedule. Every puppy is different, and you should follow the puppy rather than the calendar.",
      },
      {
        heading: "Days 1–3: containment and calm",
        body: "Resist the impulse to introduce the puppy to everyone at once. Limit the environment to two or three rooms; gate off the rest. Let the puppy explore at its own pace. Provide a crate lined with a worn piece of your clothing, placed where the family congregates — not in a separate room. The crate is not a penalty box; the puppy should associate it with warmth and proximity.",
      },
      {
        heading: "Week 1: establishing routine",
        body: "Meals at the same times each day (three per day until twelve weeks, then twice daily). Toilet trips immediately after waking, after eating, and after play — which in a small puppy means every forty-five minutes to an hour. Note where accidents happen and why: often the puppy was not taken out frequently enough, not that the puppy is resistant to training.",
      },
      {
        heading: "Week 2: gentle exposure",
        body: "Introduce new sounds, surfaces, and experiences at low intensity: the dishwasher running, the vacuum at a distance, walking on tile, sitting in the car without it moving. The goal is to show the puppy that novelty is neutral, not threatening. Reward calm investigation with quiet praise, not excited fuss, which raises arousal rather than building confidence.",
      },
      {
        heading: "Week 3: the first vet visit",
        body: "Book a general health check at your vet this week if you have not already. Bring the health documentation we have provided. This visit familiarises the puppy with the clinic smell and handling before any unpleasant procedures are necessary. Ask your vet about socialisation classes; many run puppy sessions specifically designed for this window.",
      },
      {
        heading: "Week 4: what a settled puppy looks like",
        body: "By four weeks in, a well-adjusted puppy will sleep through the night, eat consistently, and explore with confidence. If yours is still anxious, vocalising excessively, or not eating well, contact us — we would always rather hear from you early than have you manage something alone. This is not a judgment; it is part of what our lifetime return policy means in practice.",
      },
    ],
  },
  {
    id: "4",
    slug: "vaccination-schedule",
    title: "Vaccination schedule",
    summary:
      "The vaccination protocol we follow, what each component protects against, and when your vet should continue the programme after your puppy arrives.",
    readingTimeMin: 5,
    publishedDate: "2024-08-12",
    sections: [
      {
        body: "Every puppy leaves us with a veterinary health record documenting the vaccinations and dewormings administered during their time with us. What follows explains the protocol and what happens next.",
      },
      {
        heading: "What we administer before eight weeks",
        body: "We worm each puppy with Milbemax at two weeks, four weeks, and six weeks of age. These early rounds address intestinal parasites that can pass from the mother. The puppy's first veterinary consultation takes place at eight weeks, at which point the DHPPi combination vaccine is given.",
      },
      {
        heading: "DHPPi — the core vaccine",
        body: "DHPPi covers Distemper, Hepatitis (Adenovirus type 2), Parvovirus, and Parainfluenza. Distemper and Parvovirus are the two most serious threats to unvaccinated puppies; both are vaccine-preventable and both remain present in the environment. The first dose primes the immune system; full protection is not established until the series is complete.",
      },
      {
        heading: "The second and third doses",
        body: "The second DHPPi dose is due at twelve weeks and the third at sixteen weeks. Your vet will advise on the exact timing based on the puppy's individual record. Until the series is complete, avoid contact with unvaccinated dogs and areas of high dog traffic such as parks. This is not paranoia; it is the appropriate precaution for a puppy whose immunity is still being built.",
      },
      {
        heading: "Rabies",
        body: "Rabies vaccination requirements vary by country. In many regions it is compulsory by law; it is also required for any international travel documentation. Your vet will advise on the correct timing, which in most protocols falls at sixteen weeks or after.",
      },
      {
        heading: "Annual boosters",
        body: "After the initial series, your vet will recommend a booster programme. Some components require annual dosing; others have longer intervals. Follow your vet's advice and keep the vaccination record updated. The record is yours to keep — it will be asked for at every veterinary visit and if the dog ever travels internationally.",
      },
    ],
  },
];
