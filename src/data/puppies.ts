export type PuppyStatus = "available" | "pending" | "placed";

export interface HealthTest {
  test: string;
  result: string;
}

export interface Vaccination {
  name: string;
  date: string;
  due?: string;
  done: boolean;
}

export interface Deworming {
  product: string;
  date: string;
}

export interface Parent {
  name: string;
  healthTests: HealthTest[];
}

export interface Puppy {
  id: string;
  slug: string;
  name: string;
  ageWeeks: number;
  sex: "male" | "female";
  dateOfBirth: string;
  temperamentTags: string[];
  status: PuppyStatus;
  photos: string[];
  temperamentNotes: string;
  vaccinations: Vaccination[];
  dewormings: Deworming[];
  parents: {
    sire: Parent;
    dam: Parent;
  };
}

// ---------------------------------------------------------------------
// Dates are relative, never hardcoded.
//
// The original export pinned every date to 2024, so within two years each
// "puppy" was rendering as 114 weeks old. Deriving from today keeps the
// sample content honest however long it sits unused, and `npm run seed`
// regenerates seed.sql against the day it is run.
// ---------------------------------------------------------------------

const DAY = 24 * 60 * 60 * 1000;

const iso = (date: Date) => date.toISOString().slice(0, 10);

/** ISO date `n` days before today. */
function daysAgo(n: number): string {
  return iso(new Date(Date.now() - n * DAY));
}

/** ISO date `n` weeks before today. */
function weeksAgo(n: number): string {
  return daysAgo(n * 7);
}

/** ISO date `n` days from today — used for a vaccination still due. */
function daysAhead(n: number): string {
  return iso(new Date(Date.now() + n * DAY));
}

/**
 * The standard schedule this breeder follows, expressed against the
 * puppy's age so every record lines up with its birth date.
 *
 *   8 weeks  — DHPPi first + intranasal kennel cough
 *   12 weeks — DHPPi second
 *   16 weeks — rabies (only for puppies old enough to travel)
 */
function standardVaccinations(ageWeeks: number): Vaccination[] {
  const records: Vaccination[] = [];
  const ageInDays = ageWeeks * 7;

  if (ageWeeks >= 8) {
    records.push(
      { name: "DHPPi — first (8 weeks)", date: daysAgo(ageInDays - 56), done: true },
      { name: "Kennel Cough — intranasal", date: daysAgo(ageInDays - 56), done: true }
    );
  }

  if (ageWeeks >= 12) {
    records.push({ name: "DHPPi — second (12 weeks)", date: daysAgo(ageInDays - 84), done: true });
  } else if (ageWeeks >= 8) {
    // Not yet given: show the date it falls due.
    records.push({
      name: "DHPPi — second (12 weeks)",
      date: daysAhead(84 - ageInDays),
      due: daysAhead(84 - ageInDays),
      done: false,
    });
  }

  if (ageWeeks >= 16) {
    records.push({ name: "Rabies", date: daysAgo(ageInDays - 112), done: true });
  }

  return records;
}

/** Worming at three, six and nine weeks, as far as the puppy's age allows. */
function standardDewormings(ageWeeks: number): Deworming[] {
  const ageInDays = ageWeeks * 7;
  return [21, 42, 63]
    .filter((dayOfLife) => dayOfLife <= ageInDays)
    .map((dayOfLife) => ({
      product: "Milbemax 0.5/12.5 mg",
      date: daysAgo(ageInDays - dayOfLife),
    }));
}

// ---------------------------------------------------------------------
// Parents
// ---------------------------------------------------------------------

const HEALTH_TESTS = (year: number, patellaYear = year): HealthTest[] => [
  { test: "Cardiac evaluation", result: `Normal — CAAB ${year}` },
  { test: "Patella evaluation", result: `Normal — OFA ${patellaYear}` },
  { test: "Progressive retinal atrophy (PRCD)", result: "Clear — DNA tested" },
  { test: "Primary lens luxation (PLL)", result: "Clear — DNA tested" },
];

const THIS_YEAR = new Date().getFullYear();

const SIRE_SILVER_ARROW: Parent = {
  name: "Ch. Moonfield Silver Arrow",
  healthTests: HEALTH_TESTS(THIS_YEAR - 1),
};

const SIRE_CLOUD_NINE: Parent = {
  name: "Gr. Ch. Belvoir Cloud Nine",
  healthTests: HEALTH_TESTS(THIS_YEAR),
};

const SIRE_NORTH_STAR: Parent = {
  name: "Ch. Halliwell North Star",
  healthTests: HEALTH_TESTS(THIS_YEAR, THIS_YEAR - 1),
};

const DAM_WHITE_SWAN: Parent = {
  name: "Ch. Arabesque White Swan",
  healthTests: HEALTH_TESTS(THIS_YEAR - 1, THIS_YEAR - 2),
};

const DAM_IVORY_GRACE: Parent = {
  name: "Ch. Winterbloom Ivory Grace",
  healthTests: HEALTH_TESTS(THIS_YEAR - 2),
};

const DAM_SNOWLIGHT: Parent = {
  name: "Ch. Pemberley Snowlight",
  healthTests: HEALTH_TESTS(THIS_YEAR, THIS_YEAR - 1),
};

// ---------------------------------------------------------------------
// Photography
//
// Placeholder imagery from Unsplash. Replace these through the dashboard
// (Puppies → Edit → Upload) with real photographs before going live.
// ---------------------------------------------------------------------

const PHOTOS = {
  a: "https://images.unsplash.com/photo-1727284897185-0fe51b096b60?w=900&h=1100&fit=crop&auto=format",
  b: "https://images.unsplash.com/photo-1727284897803-2fa63e062518?w=900&h=1100&fit=crop&auto=format",
  c: "https://images.unsplash.com/photo-1727284898905-d394461a882c?w=900&h=1100&fit=crop&auto=format",
  d: "https://images.unsplash.com/photo-1716158690308-25a97fc47261?w=900&h=1100&fit=crop&auto=format",
  e: "https://images.unsplash.com/photo-1727284898906-74626a8d8694?w=900&h=1100&fit=crop&auto=format",
  f: "https://images.unsplash.com/photo-1759165127235-66e582bbb295?w=900&h=1100&fit=crop&auto=format",
  g: "https://images.unsplash.com/photo-1665932665085-f29b8b9113f0?w=900&h=1100&fit=crop&auto=format",
  h: "https://images.unsplash.com/photo-1627813274558-7d0872d783ed?w=900&h=1100&fit=crop&auto=format",
} as const;

// ---------------------------------------------------------------------
// Puppies
// ---------------------------------------------------------------------

interface PuppySeed {
  slug: string;
  name: string;
  ageWeeks: number;
  sex: "male" | "female";
  tags: string[];
  status: PuppyStatus;
  photos: string[];
  notes: string;
  sire: Parent;
  dam: Parent;
}

const SEEDS: PuppySeed[] = [
  {
    slug: "biscuit",
    name: "Biscuit",
    ageWeeks: 9,
    sex: "male",
    tags: ["gentle", "observant", "calm"],
    status: "available",
    photos: [PHOTOS.a, PHOTOS.b, PHOTOS.c],
    notes:
      "Biscuit watches the room before he joins it — he will settle into a blanket pile near the action, observe for twenty minutes, then pad over to introduce himself. Exceptionally gentle with young children. He adapts quickly once he has decided a person is trustworthy, and once that trust is given it is absolute. He sleeps pressed against a shoulder.",
    sire: SIRE_SILVER_ARROW,
    dam: DAM_WHITE_SWAN,
  },
  {
    slug: "pearl",
    name: "Pearl",
    ageWeeks: 9,
    sex: "female",
    tags: ["bold", "playful", "affectionate"],
    status: "available",
    photos: [PHOTOS.d, PHOTOS.e],
    notes:
      "Pearl is the first at the food bowl and the last to stop playing. She is assertive about seeking attention but not demanding — she will fetch a toy to your feet and then sit primly, waiting. Pearl will suit a family that wants an active, engaged companion. She is equally happy on a lap or chasing a crinkle ball.",
    sire: SIRE_SILVER_ARROW,
    dam: DAM_WHITE_SWAN,
  },
  {
    slug: "miso",
    name: "Miso",
    ageWeeks: 11,
    sex: "female",
    tags: ["sensitive", "loyal", "quiet"],
    status: "pending",
    photos: [PHOTOS.f],
    notes:
      "Miso is reserved with strangers but forms deep bonds quickly. She is happiest when she can see her person at all times. A calm household — one or two adults, perhaps older children — suits her best. She does not enjoy chaos but she is not anxious; there is a difference, and Miso has the composure that tells you which it is.",
    sire: SIRE_CLOUD_NINE,
    dam: DAM_WHITE_SWAN,
  },
  {
    slug: "juniper",
    name: "Juniper",
    ageWeeks: 8,
    sex: "female",
    tags: ["curious", "bright", "busy"],
    status: "available",
    photos: [PHOTOS.d, PHOTOS.a],
    notes:
      "Juniper investigates everything. She was the first of her litter to climb out of the whelping box, the first to find the cat, and the first to work out that the fridge makes a sound before it opens. She needs a household that will keep her mind occupied — puzzle feeders, short training games, somewhere to be busy. Bored, she will invent a project of her own, and you may not like it.",
    sire: SIRE_NORTH_STAR,
    dam: DAM_SNOWLIGHT,
  },
  {
    slug: "atlas",
    name: "Atlas",
    ageWeeks: 10,
    sex: "male",
    tags: ["steady", "watchful", "affectionate"],
    status: "available",
    photos: [PHOTOS.b, PHOTOS.g],
    notes:
      "Atlas is the quiet centre of his litter. When the others tumble he sits slightly apart, watching, and then joins at exactly the moment the game needs him. He is unbothered by the vacuum, the doorbell, or a dropped saucepan. If you want a small dog with an unusually level temperament — one who will settle under a desk for a working day — Atlas is that dog.",
    sire: SIRE_SILVER_ARROW,
    dam: DAM_SNOWLIGHT,
  },
  {
    slug: "clementine",
    name: "Clementine",
    ageWeeks: 7,
    sex: "female",
    tags: ["sweet", "chatty", "sociable"],
    status: "available",
    photos: [PHOTOS.e, PHOTOS.c],
    notes:
      "Clementine talks. Not barking — a running commentary of small sounds when she is pleased, which is most of the time. She greets every visitor as a personal friend and has never met a lap she did not consider hers. She is still very young and will not be ready to leave for another few weeks, but she is already the most openly affectionate puppy we have raised this year.",
    sire: SIRE_NORTH_STAR,
    dam: DAM_WHITE_SWAN,
  },
  {
    slug: "sorrel",
    name: "Sorrel",
    ageWeeks: 12,
    sex: "male",
    tags: ["clever", "independent", "gentle"],
    status: "available",
    photos: [PHOTOS.c, PHOTOS.f],
    notes:
      "Sorrel is the thinker. He learned to sit in four repetitions and then spent a week deciding whether he agreed with the idea. He is affectionate on his own terms and genuinely gentle with children, but he is not a dog who will follow you room to room. Owners who enjoy a dog with opinions will get a great deal from him. Owners who want constant devotion should look at Wren.",
    sire: SIRE_CLOUD_NINE,
    dam: DAM_IVORY_GRACE,
  },
  {
    slug: "wren",
    name: "Wren",
    ageWeeks: 9,
    sex: "female",
    tags: ["devoted", "brave", "tiny"],
    status: "available",
    photos: [PHOTOS.a, PHOTOS.d],
    notes:
      "Wren is the smallest of her litter and appears to have no idea. She will take on a labrador at the park and win on sheer conviction. With her own people she is pure velcro — she wants contact, constantly, and she will be miserable in a home where she is left alone for long stretches. For someone at home most of the day, she will be the most devoted dog they ever own.",
    sire: SIRE_SILVER_ARROW,
    dam: DAM_SNOWLIGHT,
  },
  {
    slug: "rufus",
    name: "Rufus",
    ageWeeks: 14,
    sex: "male",
    tags: ["boisterous", "comic", "loyal"],
    status: "pending",
    photos: [PHOTOS.g, PHOTOS.b],
    notes:
      "Rufus is a clown and he knows it. He has a repertoire of ridiculous behaviours — the sideways gallop, the sudden dramatic collapse — and he deploys them whenever he senses an audience. Underneath the performance he is deeply loyal and surprisingly biddable. He needs a family with energy and a sense of humour, and firm, kind boundaries so the comedy does not become the whole personality.",
    sire: SIRE_NORTH_STAR,
    dam: DAM_IVORY_GRACE,
  },
  {
    slug: "olive",
    name: "Olive",
    ageWeeks: 11,
    sex: "female",
    tags: ["thoughtful", "tidy", "affectionate"],
    status: "pending",
    photos: [PHOTOS.f, PHOTOS.e],
    notes:
      "Olive is fastidious. She was the easiest puppy to house-train we have had in years, she carries her toys back to one particular corner, and she dislikes wet grass with real conviction. She is warm and affectionate without being needy. She would suit a calm, orderly household — she seems to find routine genuinely reassuring rather than merely tolerable.",
    sire: SIRE_CLOUD_NINE,
    dam: DAM_SNOWLIGHT,
  },
  {
    slug: "cassius",
    name: "Cassius",
    ageWeeks: 16,
    sex: "male",
    tags: ["regal", "patient", "composed"],
    status: "available",
    photos: [PHOTOS.b, PHOTOS.h],
    notes:
      "Cassius carries himself like a much older dog. He is patient with handling, unruffled by grooming, and has the stillness that show homes look for — though he would be equally content as somebody's quiet companion. He is a little older than most of our available puppies because we held him back to see how he developed. He has developed beautifully.",
    sire: SIRE_SILVER_ARROW,
    dam: DAM_IVORY_GRACE,
  },
  {
    slug: "poppy",
    name: "Poppy",
    ageWeeks: 6,
    sex: "female",
    tags: ["snuggly", "curious", "new"],
    status: "available",
    photos: [PHOTOS.e, PHOTOS.a],
    notes:
      "Poppy is our youngest and is not yet ready to leave — she will be with her mother for several more weeks. We list her now because families who want a very young puppy usually need time to prepare. What we can say already: she seeks out warmth and company, she is curious without being reckless, and she has an unusually soft mouth.",
    sire: SIRE_NORTH_STAR,
    dam: DAM_WHITE_SWAN,
  },
  {
    slug: "bramble",
    name: "Bramble",
    ageWeeks: 30,
    sex: "male",
    tags: ["spirited", "affectionate", "settled"],
    status: "placed",
    photos: [PHOTOS.g],
    notes:
      "Bramble went to a family in Lisbon earlier this year, joining a household with two teenagers and a great deal of garden. His people send photographs. He appears to have taken complete ownership of an armchair that was not intended for him.",
    sire: SIRE_CLOUD_NINE,
    dam: DAM_IVORY_GRACE,
  },
  {
    slug: "frost",
    name: "Frost",
    ageWeeks: 34,
    sex: "male",
    tags: ["confident", "sociable", "energetic"],
    status: "placed",
    photos: [PHOTOS.g],
    notes:
      "Frost settled into his new home in Dubai and we wish him and his family many happy years together.",
    sire: SIRE_SILVER_ARROW,
    dam: DAM_IVORY_GRACE,
  },
  {
    slug: "aria",
    name: "Aria",
    ageWeeks: 40,
    sex: "female",
    tags: ["gentle", "intelligent", "adaptable"],
    status: "placed",
    photos: [PHOTOS.h],
    notes:
      "Aria found her family in Singapore. She joins a household with two young children and a resident cat, and by all accounts she has settled in magnificently.",
    sire: SIRE_CLOUD_NINE,
    dam: DAM_WHITE_SWAN,
  },
];

export const puppies: Puppy[] = SEEDS.map((seed, index) => ({
  id: String(index + 1),
  slug: seed.slug,
  name: seed.name,
  ageWeeks: seed.ageWeeks,
  sex: seed.sex,
  dateOfBirth: weeksAgo(seed.ageWeeks),
  temperamentTags: seed.tags,
  status: seed.status,
  photos: seed.photos,
  temperamentNotes: seed.notes,
  vaccinations: standardVaccinations(seed.ageWeeks),
  dewormings: standardDewormings(seed.ageWeeks),
  parents: { sire: seed.sire, dam: seed.dam },
}));
