/* ============================================================================
 *  JEDYNY PLIK, KTORY MUSISZ EDYTOWAC, ZEBY ZMIENIC TRESC STRONY.
 *  Teksty widoczne na stronie sa po ANGIELSKU - komentarze zostaja po polsku.
 *
 *  Gry, itemy UGC, liczby odwiedzin i miniatury pochodza z publicznych API
 *  Roblox - pobiera je `node scripts/fetch-roblox.mjs`. Odpal ten skrypt,
 *  gdy chcesz odswiezyc dane, i przepisz tu nowe liczby.
 *
 *  Sciezki do mediow sa wzgledem folderu `public/`, wiec:
 *     public/media/games/tap-breakers/cover.jpg  ->  "/media/games/tap-breakers/cover.jpg"
 *  Nie dopisuj tu `base` z vite.config - robi to za Ciebie helper `asset()`.
 * ========================================================================== */

export type Game = {
  slug: string;
  title: string;
  role: string;
  /** grupa/studio, pod ktorym gra jest opublikowana */
  studio?: string;
  visits: string;
  tags: string[];
  link: string;
  cover: string;
  /** opcjonalne wideo odtwarzane po najechaniu na karte */
  video?: string;
  gallery?: string[];
  description?: string;
};

export type UgcItem = {
  slug: string;
  title: string;
  type: string;
  /** cena w Robuxach */
  price?: number;
  link: string;
  cover: string;
  gallery?: string[];
};

/* ---------------------------------------------------------------- PROFIL -- */

export const profile = {
  // wielki napis w hero + logo w navbarze i stopce
  name: 'Lopim Official',
  tagline: 'Roblox Game Developer & UGC Creator',
  heroLine: 'I build Roblox games and design UGC items people actually want to wear.',
  location: 'Poland',
  available: true,
};

/* ------------------------------------------------------------ STATYSTYKI -- */

/* WAZNE: to sa liczby z CALEJ kariery, a nie suma gier z sekcji "Games".
   W portfolio pokazujesz tylko wybrane tytuly, wiec te dwie rzeczy sie nie
   zgadzaja i tak ma byc. Nie podmieniaj ich na dane z fetch-roblox.mjs. */
export const stats = [
  {
    // count-up leci od 0 do `value`, potem doklejany jest `suffix`
    value: 20,
    suffix: 'M+',
    label: 'Visits',
    caption: 'Combined visits across the games I worked on',
    icon: '/icons/stats.png',
    iconAlt: 'Stats icon',
  },
  {
    value: 700,
    suffix: 'K+',
    label: 'Group Members',
    caption: 'Community in my Roblox group',
    icon: '/icons/friends.png',
    iconAlt: 'Community icon',
  },
  {
    value: 0,
    suffix: '',
    display: 'UGC',
    label: 'Creator',
    caption: 'Publishing my own UGC items',
    icon: '/icons/shirt.png',
    iconAlt: 'UGC shirt icon',
  },
] as const;

/* ------------------------------------------------------------------ GRY -- */

/* `role` i `tags` sa moje - wpisz swoja realna role i popraw gatunki.
   Mozesz tez dopisac `description` (pokaze sie w lightboxie) i `video`. */
export const games: Game[] = [
  {
    slug: "tap-breakers",
    title: "Tap Breakers",
    role: 'Developer',
    studio: "Cursor Works",
    visits: "88K",
    tags: ["Simulator","Clicker","Progression"],
    link: "https://www.roblox.com/games/78300346546581",
    cover: "/media/games/tap-breakers/cover.jpg",
    gallery: [
      "/media/games/tap-breakers/gallery/1.jpg",
    ],
  },
  {
    slug: "penguin-chaos",
    title: "Penguin Chaos",
    role: 'Developer',
    studio: "Meme Machine Studios",
    visits: "43K",
    tags: ["Obby","Multiplayer","Chaos"],
    link: "https://www.roblox.com/games/96252844893484",
    cover: "/media/games/penguin-chaos/cover.jpg",
    gallery: [
      "/media/games/penguin-chaos/gallery/1.jpg",
      "/media/games/penguin-chaos/gallery/2.jpg",
      "/media/games/penguin-chaos/gallery/3.jpg",
      "/media/games/penguin-chaos/gallery/4.jpg",
      "/media/games/penguin-chaos/gallery/5.jpg",
    ],
  },
  {
    slug: "would-you-rather",
    title: "Would You Rather: Boys & Girls Outfit ASMR Tower",
    role: 'Developer',
    studio: "Front Page Games Only",
    visits: "39K",
    tags: ["Would You Rather","Tower","ASMR"],
    link: "https://www.roblox.com/games/103650144079057",
    cover: "/media/games/would-you-rather/cover.jpg",
    gallery: [
      "/media/games/would-you-rather/gallery/1.jpg",
      "/media/games/would-you-rather/gallery/2.jpg",
    ],
  },
  {
    slug: "defend-a-baby-penguin",
    title: "Defend a Baby Penguin",
    role: 'Developer',
    studio: "Baby Penguin games",
    visits: "169K",
    tags: ["Tower Defense","Co-op","Survival"],
    link: "https://www.roblox.com/games/76394629357174",
    cover: "/media/games/defend-a-baby-penguin/cover.jpg",
    gallery: [
      "/media/games/defend-a-baby-penguin/gallery/1.jpg",
      "/media/games/defend-a-baby-penguin/gallery/2.jpg",
    ],
  },
  {
    slug: "merge-ur-nuke",
    title: "Merge ur Nuke",
    role: 'Developer',
    studio: "Front Page Games Only",
    visits: "6K",
    tags: ["Merge","Idle","Simulator"],
    link: "https://www.roblox.com/games/123886295162700",
    cover: "/media/games/merge-ur-nuke/cover.jpg",
    gallery: [
      "/media/games/merge-ur-nuke/gallery/1.jpg",
    ],
  },
];

/* ------------------------------------------------------------------ UGC -- */

/** Sklep grupy - link "View full store" pod siatka itemow */
export const ugcStore = 'https://www.roblox.com/communities/667436398/Lopim-UGC#!/store';

export const ugc: UgcItem[] = [
  {
    slug: "fantasy-purple-waist-sword",
    title: "Fantasy Purple Waist Sword",
    type: "Waist",
    price: 65,
    link: "https://www.roblox.com/catalog/95724285419708",
    cover: "/media/ugc/fantasy-purple-waist-sword/cover.png",
  },
  {
    slug: "pixel-purple-kraken-shoulder",
    title: "Pixel Purple Kraken Shoulder",
    type: "Shoulder",
    price: 55,
    link: "https://www.roblox.com/catalog/94504278854047",
    cover: "/media/ugc/pixel-purple-kraken-shoulder/cover.png",
  },
  {
    slug: "horns-with-david-star",
    title: "Horns With David Star",
    type: "Hat",
    price: 95,
    link: "https://www.roblox.com/catalog/88122160003736",
    cover: "/media/ugc/horns-with-david-star/cover.png",
  },
  {
    slug: "bongo-cat-shoulder",
    title: "Bongo Cat Shoulder",
    type: "Shoulder",
    price: 55,
    link: "https://www.roblox.com/catalog/114405199298608",
    cover: "/media/ugc/bongo-cat-shoulder/cover.png",
  },
  {
    slug: "shark-hood-cute",
    title: "Shark Hood Cute",
    type: "Hat",
    price: 95,
    link: "https://www.roblox.com/catalog/123757790283625",
    cover: "/media/ugc/shark-hood-cute/cover.png",
  },
  {
    slug: "burger-hat",
    title: "Burger Hat",
    type: "Hat",
    price: 95,
    link: "https://www.roblox.com/catalog/114503517452972",
    cover: "/media/ugc/burger-hat/cover.png",
  },
  {
    slug: "pink-cute-furry-cape",
    title: "Pink Cute Furry Cape",
    type: "Back",
    price: 140,
    link: "https://www.roblox.com/catalog/75035516555605",
    cover: "/media/ugc/pink-cute-furry-cape/cover.png",
  },
  {
    slug: "orange-cute-furry-cape",
    title: "Orange Cute Furry Cape",
    type: "Back",
    price: 140,
    link: "https://www.roblox.com/catalog/93757413998999",
    cover: "/media/ugc/orange-cute-furry-cape/cover.png",
  },
  {
    slug: "floating-aura-idle",
    title: "Floating Aura Idle",
    type: "Animation",
    price: 55,
    link: "https://www.roblox.com/catalog/126191830154510",
    cover: "/media/ugc/floating-aura-idle/cover.png",
  },
  {
    slug: "blue-hair-8-bit-crown-clockwork-horns",
    title: "BLUE Hair + 8-Bit Crown + Clockwork + Horns",
    type: "Hat",
    price: 95,
    link: "https://www.roblox.com/catalog/130818432215669",
    cover: "/media/ugc/blue-hair-8-bit-crown-clockwork-horns/cover.png",
  },
  {
    slug: "black-traffic-cone-w-antlers-hat",
    title: "Black Traffic Cone W/ Antlers Hat",
    type: "Hat",
    price: 95,
    link: "https://www.roblox.com/catalog/91021547696802",
    cover: "/media/ugc/black-traffic-cone-w-antlers-hat/cover.png",
  },
  {
    slug: "emo-goth-y2k-shirt",
    title: "Emo Goth Y2k Shirt",
    type: "Shirt",
    price: 5,
    link: "https://www.roblox.com/catalog/135986489030396",
    cover: "/media/ugc/emo-goth-y2k-shirt/cover.png",
  },
  {
    slug: "anime-goth-shirt",
    title: "Anime Goth Shirt",
    type: "Shirt",
    price: 5,
    link: "https://www.roblox.com/catalog/124783438494427",
    cover: "/media/ugc/anime-goth-shirt/cover.png",
  },
  {
    slug: "skull-emo-goth-shirt",
    title: "Skull Emo Goth Shirt",
    type: "Shirt",
    price: 5,
    link: "https://www.roblox.com/catalog/100918918654248",
    cover: "/media/ugc/skull-emo-goth-shirt/cover.png",
  },
  {
    slug: "gray-goth-shirt",
    title: "Gray Goth Shirt",
    type: "Shirt",
    price: 5,
    link: "https://www.roblox.com/catalog/104136700977393",
    cover: "/media/ugc/gray-goth-shirt/cover.png",
  },
  {
    slug: "goth-gray-pants",
    title: "Goth Gray Pants",
    type: "Pants",
    price: 5,
    link: "https://www.roblox.com/catalog/115545542311995",
    cover: "/media/ugc/goth-gray-pants/cover.png",
  },
  {
    slug: "anime-goth-black-shirt",
    title: "Anime Goth Black Shirt",
    type: "Shirt",
    price: 5,
    link: "https://www.roblox.com/catalog/82281877473628",
    cover: "/media/ugc/anime-goth-black-shirt/cover.png",
  },
  {
    slug: "emo-goth-skull-shirt",
    title: "Emo Goth Skull Shirt",
    type: "Shirt",
    price: 5,
    link: "https://www.roblox.com/catalog/114253685879394",
    cover: "/media/ugc/emo-goth-skull-shirt/cover.png",
  },
  {
    slug: "kitty-goth-shirt",
    title: "Kitty Goth Shirt",
    type: "Shirt",
    price: 5,
    link: "https://www.roblox.com/catalog/120866997886546",
    cover: "/media/ugc/kitty-goth-shirt/cover.png",
  },
];

/* -------------------------------------------------------------- SHOWREEL -- */

export const showreel = {
  // TODO: podmien na swoje wideo (albo ustaw na null, zeby wylaczyc tlo w hero)
  src: '/media/showreel/showreel.mp4' as string | null,
  poster: '/media/showreel/poster.jpg',
};

/* ----------------------------------------------------------------- ABOUT -- */

export const about = {
  paragraphs: [
    'I have been building Roblox games for years. Not prototypes - live games that keep players coming back and actually make money.',
    'I work with studios on gameplay, systems and UI, and on the side I model, texture and publish my own items through the Lopim UGC store.',
  ],
  skills: [
    'Luau',
    'Roblox Studio',
    'Game Design',
    'UGC / Blender',
    'Monetization',
    'UI / UX',
    'Systems Architecture',
    'LiveOps',
  ],
};

/* --------------------------------------------------------------- KONTAKT -- */

export type ContactLink = {
  key: string;
  label: string;
  value: string;
  /** brak `href` = pokazujemy tylko przycisk kopiowania (np. handle Discorda) */
  href?: string;
  icon: string;
  iconAlt: string;
  copyable?: boolean;
};

export const contact: ContactLink[] = [
  {
    key: 'roblox',
    label: 'Roblox',
    value: 'LopimDev',
    // ID profilu pobrane z API grupy - link dziala bez przekierowania
    href: 'https://www.roblox.com/users/1036232070/profile',
    icon: '/icons/robux.png',
    iconAlt: 'Roblox icon',
    copyable: true,
  },
  {
    key: 'group',
    label: 'UGC Store',
    value: 'Lopim UGC',
    href: ugcStore,
    icon: '/icons/shirt.png',
    iconAlt: 'UGC shirt icon',
  },
  {
    key: 'discord',
    label: 'Discord',
    // Discord nie ma publicznego adresu po samym nicku - dlatego tylko kopiowanie.
    value: 'Enzu5g',
    icon: '/icons/discord.png',
    iconAlt: 'Discord icon',
    copyable: true,
  },
  {
    key: 'x',
    label: 'X / Twitter',
    value: '@Lopim_Official',
    href: 'https://x.com/Lopim_Official',
    icon: '/icons/x.png',
    iconAlt: 'X (Twitter) icon',
  },
];

/* ------------------------------------------------------------- NAWIGACJA -- */

export const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'stats', label: 'Stats' },
  { id: 'games', label: 'Games' },
  { id: 'ugc', label: 'UGC' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];
