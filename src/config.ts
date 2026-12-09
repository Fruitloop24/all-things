/**
 * ============================================================================
 * SITE CONFIG: Edit this file to customize everything
 * ============================================================================
 *
 * One file. Change it here, it changes everywhere.
 * All pages and components import from this file.
 */

const R2 = 'https://social.cerul.org/all-thing/site-images'
const WORK = `${R2}/work`

// ─── TYPES ───
/** A real job photo on R2. w/h are the file's pixel size (keeps layout stable). */
export interface Photo {
  src: string
  alt: string
  w: number
  h: number
}

export interface PriceRange {
  low: number
  high: number
}

// ─── STYLES PAGE (/styles) ───
/** Manufacturer / supplier photos, used on /styles only (the one page that is not real job photos). */
const STYLE_PHOTOS = '/style-photos'
const cab = (file: string, alt: string, w: number, h: number): Photo => ({ src: `${STYLE_PHOTOS}/cabinets/${file}.webp`, alt, w, h })
const floor = (file: string, alt: string, w: number, h: number): Photo => ({ src: `${STYLE_PHOTOS}/floors/${file}.webp`, alt, w, h })

/** One cabinet line from the supplier catalog: a door style in one color or wood. */
export interface CabinetLine {
  key: string
  /** Color / wood name as the catalog prints it. */
  name: string
  /** Key of the door style it belongs to (styles.cabinets.doorStyles). */
  door: string
  wood: string
  /** Straight-on sample door photo (drawer front on top, door below). */
  doorPhoto: Photo
  kitchens: Photo[]
}
export interface FloorTile {
  key: string
  name: string
  photo: Photo
}

/**
 * Cabinet pricing for the Cabinet Planner ballpark.
 * If CONFIG.cabinets.pricing is null the planner shows NO dollar figures.
 */
export interface CabinetPricing {
  /** Installed cabinet cost per linear foot of wall, one entry per grade (keys match planner.grades). */
  grades: { key: string; label: string; perLinearFoot: PriceRange }[]
  /** Installed countertop cost per square foot, keyed by planner countertop key. */
  countertopPerSqFt: Partial<Record<'butcher' | 'stone' | 'laminate', PriceRange>>
  /** Square feet of countertop assumed per linear foot of wall. */
  countertopSqFtPerLinearFoot: number
  /** One short disclaimer line, shown once per calculator. */
  disclaimer: string
}

/**
 * Tile shower pricing for the Shower Planner ballpark (/showers).
 * Each style = a starting price (tear-out of the old shower, valve, pan, drain, waterproofing)
 * plus a rate per square foot of shower floor. Tile adds per square foot; glass and extras are flat.
 */
export interface ShowerPricing {
  styles: { key: string; label: string; base: PriceRange; perSqFt: PriceRange }[]
  /** Added per square foot of shower floor, keyed by planner tile key. No entry = included. */
  tilePerSqFt: Record<string, PriceRange | undefined>
  /** Flat adds, keyed by planner glass key. No entry = nothing added. */
  glass: Record<string, PriceRange | undefined>
  /** Flat adds, keyed by planner extras key. */
  extras: Record<string, PriceRange | undefined>
  /** The ballpark never shows below this (owner rule: no shower job under the floor). */
  floor: PriceRange
  roundTo: number
  disclaimer: string
}

/** General ranges for the Build and Custom planners. unit: sqft / lf (linear ft) / flat / none (no number). */
export interface RangeItem {
  key: string
  label: string
  unit: 'sqft' | 'lf' | 'flat' | 'none'
  range?: PriceRange
  /** Slider for sqft / lf items: where it starts and how far it goes. */
  size?: { start: number; min: number; max: number; step: number }
}
export interface RangePricing {
  items: RangeItem[]
  /** Ballparks round to this many dollars. */
  roundTo: number
  disclaimer: string
}

/** Build / Custom planner: pick an item, set a rough size if it is priced by size, see a ballpark. */
export interface SimplePlannerConfig {
  eyebrow: string
  headline: string
  subheadline: string
  summaryTitle: string
  /** Question above the item chips, and its label in the summary sent to /book. */
  itemLabel: string
  itemShort: string
  /** Item selected on load, so a number shows right away. */
  defaultItem: string
  pricing: RangePricing
}

const photo = (name: string, alt: string, w: number, h: number): Photo => ({ src: `${WORK}/${name}.webp`, alt, w, h })

// Every photo below is a real job (or shop) photo, except barndoExample (owner-approved example image).
export const PHOTOS = {
  boy: { src: `${R2}/hero.jpg`, alt: 'A little boy standing between two displays of floor sample boards', w: 526, h: 701 },
  whiteKitchen: photo('cabinets-white-kitchen-wood-island', 'White kitchen cabinets with a stained wood island and pendant lights', 1600, 1200),
  whiteKitchenTall: photo('cabinets-white-kitchen-wood-island-tall', 'White kitchen with a stained wood island, stone tops and pendant lights', 1200, 1600),
  blueIsland: photo('cabinets-kitchen-blue-island', 'Open kitchen with white cabinets and a blue island with a butcher block top', 1600, 1060),
  rangeWall: photo('cabinets-range-wall-tile-mural', 'White cabinets around a gas range with a blue and white tile mural and wood hood', 1600, 1060),
  pantry: photo('cabinets-pantry', 'Pantry with white base cabinets, a butcher block top and open shelves', 1600, 1060),
  laundry: photo('cabinets-laundry-room', 'Laundry room with white upper and lower cabinets and a butcher block counter', 1600, 1060),
  laundry2: photo('cabinets-laundry-room-2', 'White laundry room cabinets above and beside the washer and dryer', 1600, 1060),
  bathVanity: photo('cabinets-bath-vanity', 'Bathroom with white vanity cabinets and black hardware', 1600, 1060),
  closet: photo('cabinets-closet-built-ins', 'Walk-in closet with white built-in shelves and hanging rods', 1600, 1060),
  closet2: photo('cabinets-closet-built-ins-2', 'Walk-in closet lined with white built-in shelving', 1600, 1060),
  porchBar: photo('cabinets-porch-wet-bar', 'Covered porch with a stained wood wet bar cabinet against a brick wall', 1600, 1060),
  fireplace: photo('cabinets-fireplace-built-ins', 'Brick fireplace with a wood mantel and white built-in cabinets and shelves on each side', 1200, 1600),
  greenKitchen: photo('cabinets-green-kitchen', 'Kitchen with green cabinets and butcher block countertops', 1600, 1200),
  greenKitchen2: photo('cabinets-green-kitchen-2', 'Green kitchen cabinets with butcher block tops under a window', 1600, 1200),
  stairs: photo('remodel-stairs-finished', 'Finished staircase with stained wood treads, white risers and a wood newel post', 1200, 1600),
  hallStairs: photo('remodel-hall-stairs-mudroom', 'Hallway with new floors, a staircase and a built-in mudroom bench', 1600, 1060),
  masterBath: photo('remodel-master-bath', 'Remodeled master bath with a clawfoot tub, white vanity and wood-look floor', 1600, 1060),
  bonusRoom: photo('remodel-bonus-room-floor', 'Bonus room with new wood-look flooring', 1600, 1060),
  clawfootTub: photo('remodel-clawfoot-tub', 'Clawfoot tub under a window next to a tiled shower', 1600, 1060),
  showerSubway: photo('tile-shower-subway', 'Shower with white subway tile, a niche and a pebble tile floor', 1600, 1060),
  showerBench: photo('tile-shower-marble-bench', 'Marble-look tile shower with a bench and mosaic floor', 900, 1600),
  showerNiche: photo('tile-shower-marble-niche', 'Marble-look tile shower with a mosaic niche and a bench', 1600, 1200),
  showerWalkIn: photo('tile-shower-walk-in', 'Walk-in tile shower with a pebble floor', 1600, 1060),
  barrelTable: photo('custom-barrel-table', 'Whiskey barrel table with a cabinet door in the side and a poured epoxy top', 880, 1640),
  barrelTableShop: photo('custom-barrel-table-shop', 'The whiskey barrel table standing in the shop', 880, 1640),
  epoxyTop: photo('custom-epoxy-top', 'Round poured epoxy table top with wood and antlers set in it', 880, 1640),
  epoxyTopAntlers: photo('custom-epoxy-top-antlers', 'Close-up of the epoxy top with antlers and wood set in it', 720, 1280),
  // Owner-approved EXAMPLE image (not one of their jobs); alt text says "Example". Swap for a real barndominium photo when Ron sends one.
  barndoExample: { src: `${WORK}/build-barndominium-example.webp`, alt: 'Example barndominium interior with exposed beams, a wood floor and a stone fireplace', w: 1072, h: 1072 },
  farmhouse: photo('build-farmhouse-exterior', 'Finished white farmhouse new build with a covered porch and a dark shingle roof', 1584, 993),
} satisfies Record<string, Photo>

export const CONFIG = {
  // ─── BRAND ───
  appName: 'All Things Flooring & Tile',
  tagline: 'Cabinets, Flooring & Tile in Eastman, GA',
  yearStarted: 2009,

  // ─── SEO (default meta description, JSON-LD, PWA) ───
  seo: {
    description: 'Cabinets, flooring, tile showers, remodels and new builds in Eastman, GA and Dodge County. Set up a free estimate online or call (478) 298-6012.',
    services: ['Cabinets', 'Kitchen cabinets', 'Built-ins', 'Flooring', 'Flooring installation', 'Tile', 'Tile showers', 'Remodeling', 'Bathroom remodeling', 'New home construction', 'Barndominium kits', 'Additions and covered porches', 'Custom work'],
  },

  // ─── IMAGES (R2 CDN) ───
  images: {
    logo: `${R2}/logo-full.png`,
    logoTransparent: `${R2}/logo_transparent.png`,
    logoSmall: `${R2}/logo.jpg`,
    hero: `${R2}/hero.jpg`,
    floorSamples: `${R2}/floor-samples.jpg`,
    team: {
      ron: `${R2}/ron.jpg`,
      jamie: `${R2}/jamie-hat.png`,
      landin: `${R2}/landin.png`,
      gavin: `${R2}/gavin.png`,
    },
  },

  // ─── CONTACT ───
  phone: {
    raw: '4782986012',
    display: '(478) 298-6012',
    href: 'tel:4782986012',
  },
  address: {
    street: '1245 College St',
    city: 'Eastman',
    state: 'GA',
    zip: '31023',
    full: '1245 College St, Eastman, GA 31023',
    region: 'Eastman & Dodge County',
  },
  // No store hours: the showroom closed 8/31/2026. Phone and the site are the only ways in.

  // ─── CTA ───
  booking: '/book',
  bookingApi: {
    base: 'https://hetzner.cerul.org',
    sourceSite: 'allthingsflooringntile.com',
    hoursLabel: 'Mon – Fri · 8 AM – 4 PM',
    requestPath: '/public/book/request',
    confirmPath: '/public/book/confirm',
  },
  cta: {
    // Wording rule: /book is a quick-connect, not a booking. CTAs say "Set up an estimate", never "Book".
    primary: {
      text: 'Set up an estimate',
      href: '/book',
    },
    secondary: {
      text: 'See our cabinets',
      href: '/cabinets',
    },
    quote: {
      text: 'Set up an estimate',
      href: '/book',
    },
    call: {
      text: 'Call (478) 298-6012',
      href: 'tel:4782986012',
    },
    email: {
      text: 'Email Us',
      href: 'mailto:kc@cerul.org',
    },
    mobileCta: {
      text: 'Set up an estimate',
      href: '/book',
    },
  },

  // ─── HIRING FLASH (set active: false to take the banner down) ───
  hiring: {
    active: false,
    label: 'NOW HIRING',
    text: 'Experienced floor installer',
    cta: 'Call or text Ron',
    phone: {
      display: '(478) 231-7935',
      href: 'tel:4782317935',
    },
  },

  // ─── SALE (band under the header on every page + the phone strip) ───
  // Ron, by text 2026-11-30: up to 20% off kitchen cabinets, up to 20% off flooring orders of
  // $1,500 or more, for December (he may extend). To end it: active: false. The band and the
  // strip also hide themselves after `until`.
  sale: {
    active: true,
    until: '2026-12-31',
    label: 'December sale',
    headline: 'Up to 20% off cabinets and flooring.',
    terms: 'Kitchen cabinets, and flooring orders of $1,500 or more. Through December 31.',
    /** Short line for the phone strip at the very top (phones show only this and the number). */
    strip: 'Up to 20% off in December',
  },

  // ─── NAVIGATION ───
  nav: [
    { to: '/', label: 'Home' },
    { to: '/cabinets', label: 'Cabinets' },
    { to: '/showers', label: 'Tile Showers', short: 'Showers' },
    { to: '/build', label: 'Build & Remodel', short: 'Build' },
    { to: '/custom', label: 'Custom Work', short: 'Custom' },
    { to: '/studio', label: 'Flooring & Design', short: 'Flooring' },
    { to: '/styles', label: 'Styles & Samples', short: 'Styles' },
    { to: '/about', label: 'About Us', short: 'About' },
  ] as { to: string; label: string; short?: string }[],
  mobileNav: [
    { to: '/', label: 'Home', icon: 'home' },
    { to: '/studio', label: 'Flooring', icon: 'flooring' },
    { to: '/cabinets', label: 'Cabinets', icon: 'cabinets' },
    { to: '/showers', label: 'Showers', icon: 'showers' },
    { to: '/styles', label: 'Samples', icon: 'samples' },
    { to: '/book', label: 'Estimate', icon: 'estimate' },
  ] as { to: string; label: string; icon: 'home' | 'flooring' | 'cabinets' | 'showers' | 'samples' | 'estimate' | 'call' }[],

  // ─── HERO (landing rotating gallery) ───
  hero: {
    badge: 'Serving Eastman & Dodge County Since 2009',
    headline: 'Let us help with your next',
    subheadline: 'Cabinets, floors, tile showers, remodels and new builds from a family crew in Eastman. Tell us what you need and we will set up a free estimate.',
    // Each panel carries its own headline word; the word changes with the panel.
    panels: [
      { label: 'Floors for the whole family', word: 'floor', photos: [PHOTOS.boy] },
      { label: 'We handle cabinets', word: 'kitchen', photos: [PHOTOS.whiteKitchen, PHOTOS.blueIsland, PHOTOS.laundry, PHOTOS.fireplace] },
      { label: 'Tile showers', word: 'bathroom', photos: [PHOTOS.showerSubway, PHOTOS.showerBench, PHOTOS.showerNiche, PHOTOS.showerWalkIn] },
      // layout 'lead': first photo is the large top tile, the rest sit in a row under it.
      { label: 'Build or remodel', sub: 'From whole homes and barndominiums to a set of stairs. No job too big.', word: 'build', layout: 'lead', photos: [PHOTOS.farmhouse, PHOTOS.stairs, PHOTOS.masterBath, PHOTOS.hallStairs] },
    ],
  },

  // ─── PICK WHERE TO START (landing section cards: full photo, name, one line) ───
  services: {
    eyebrow: 'What We Do',
    headline: 'Pick Where to Start',
    subheadline: 'One crew and one phone number, from the slab to the cabinets, floors and tile.',
    items: [
      { title: 'Cabinets', desc: 'Kitchens, baths, laundry rooms, pantries, closets and built-ins. Get a ballpark online.', photo: PHOTOS.whiteKitchen, position: 'center 50%', href: '/cabinets' },
      { title: 'Tile Showers', desc: 'Standard, walk-in and curbless tile showers. Size yours and get a ballpark online.', photo: PHOTOS.showerWalkIn, position: 'center 50%', href: '/showers' },
      { title: 'Build & Remodel', desc: 'New houses and barndominium kits built start to finish, plus additions, porches and remodels.', photo: PHOTOS.farmhouse, position: 'center 60%', href: '/build' },
      { title: 'Custom Work', desc: 'Tables, bars, built-ins and one-off pieces. If you can picture it, we can build it.', photo: PHOTOS.barrelTableShop, position: 'center 62%', href: '/custom' },
      { title: 'Flooring & Design', desc: 'Hardwood, vinyl plank, tile and carpet. See a new floor in a photo of your room.', photo: PHOTOS.bonusRoom, position: 'center 70%', href: '/studio' },
    ],
  },

  // ─── REVIEWS (real Google reviews, verbatim. Do not edit the text.) ───
  // Amanda Harrison's is the first paragraph of a three-paragraph review (the full one made the card too tall).
  reviewsSummary: '17 five-star reviews on Google',
  testimonials: [
    { name: 'Amanda Harrison', source: 'Google review', rating: 5, project: 'Google review', text: 'I cannot recommend All Things Flooring and Tile highly enough! Ron, the owner, is hands down one of the most trustworthy and highly skilled contractors I have ever worked with. His integrity, professionalism, communication, fair pricing, and exceptional craftsmanship truly set him apart.' },
    { name: 'Mike Reaves', source: 'Google review', rating: 5, project: 'Flooring', text: 'All Things Flooring did an excellent job on our flooring. Ron and his team did an amazing job, did exactly what they said they would, when they said they would do it with outstanding quality. Gavin, Landon and Logan are hard working very professional installers that are very skilled and pay attention to detail. They made you feel like your job was very important to them and went out of their way to make sure you were happy with the job they were doing! I am glad to have such high quality service available right here in Eastman!' },
    { name: 'Scott Spitler', source: 'Google review', rating: 5, project: 'Remodels, countertops and tile', text: 'Can’t say enough good things about Ron and his crew. They show up for work when they say they are going to and do an excellent job. We’ve had them work on everything from bathroom, remodels,roofing, countertops, plumbing, painting and lots of tile work. We have been very pleased with everything.' },
    { name: 'Kimberly Peacock', source: 'Google review', rating: 5, project: 'Tile, countertops, stairs and closets', text: 'My tile, backsplash, and counter tops turned out better than I hoped! My staircase is beautiful! They did an amazing job! Love my floors! I get the most compliments on my master closet! Super friendly and helpful!' },
    { name: 'Michalla Williams', source: 'Google review', rating: 5, project: 'Kitchen update', text: 'Ron and his crew did a fantastic job of updating our kitchen. Everything was handled with care. Great communication throughout the process from both Ron and his workers.' },
    { name: 'Jacob Ferguson', source: 'Google review', rating: 5, project: 'Google review', text: 'Ron and his team are absolutely exceptional. Highly skilled and dedicated to their craft. I can’t recommend them enough. Thanks Ron!' },
    { name: 'Stephanie Griffis', source: 'Google review', rating: 5, project: 'Covered porch build', text: 'Great new addition to my house is a covered porch that I contacted All Things Flooring and Tile to build for me. Such a pleasant experience from start to finish. Great work and great folks to deal with! Five Stars!!! Thanks guys!' },
    { name: 'Wendy Selph', source: 'Google review', rating: 5, project: 'Bathroom remodel', text: 'Ron from All Things Flooring and Tile did a great job helping me out with everything I needed for my bathroom remodel. Ron’s crew did an awesome job on demolition, installing shower, drywall, plumbing, flooring, painting, and clean-up.' },
    { name: 'Lee Cannon', source: 'Google review', rating: 5, project: 'Repeat customer', text: 'Always responds immediately when I need them. Have done several jobs for me with no problems. Excellent work.' },
    { name: 'Gary DeLoach', source: 'Google review', rating: 5, project: 'Google review', text: 'They did a great job for a fair price!!!' },
    { name: 'Whitney Rogers', source: 'Google review', rating: 5, project: 'Google review', text: 'Awesome work!!! Great guys to work with. THANK YOU!!!' },
  ],

  // ─── CABINETS PAGE + PLANNER ───
  cabinets: {
    title: 'Cabinets in Eastman, GA',
    description: 'Kitchen, bath, laundry, pantry, closet and built-in cabinets in Eastman, GA and Dodge County. See real jobs and plan yours with the Cabinet Planner.',
    eyebrow: 'Cabinets',
    headline: 'Cabinets in Eastman, GA',
    intro: 'Cabinets are a big part of what we do. Kitchens, baths, laundry rooms, pantries, closets and built-ins, plus the countertops, tile and floors that go with them. Start with the planner for a ballpark, then scroll down for some of our jobs.',
    banner: { photo: PHOTOS.blueIsland, position: 'center 55%' },
    galleryHeadline: 'Some of our cabinet jobs',
    groups: [
      { title: 'Kitchens', photos: [PHOTOS.whiteKitchen, PHOTOS.blueIsland, PHOTOS.rangeWall, PHOTOS.greenKitchen, PHOTOS.greenKitchen2] },
      { title: 'Laundry, pantry and closets', photos: [PHOTOS.laundry, PHOTOS.laundry2, PHOTOS.pantry, PHOTOS.closet, PHOTOS.closet2] },
      { title: 'Baths', photos: [PHOTOS.bathVanity] },
      { title: 'Built-ins and outdoor', photos: [PHOTOS.fireplace, PHOTOS.porchBar] },
    ],
    planner: {
      eyebrow: 'Cabinet Planner',
      headline: 'Plan your cabinets',
      subheadline: 'Slide it to fit your room and see a ballpark. Then send it over or call.',
      feetHint: 'A small kitchen is about 10 feet. A big one is closer to 25.',
      defaults: { room: 'kitchen', feet: 12, grade: 'semi', countertop: 'none' },
      grades: [
        { key: 'stock', label: 'Ready-made' },
        { key: 'semi', label: 'Semi-custom' },
        { key: 'custom', label: 'Custom built' },
      ],
      rooms: [
        { key: 'kitchen', label: 'Kitchen' },
        { key: 'bath', label: 'Bath' },
        { key: 'laundry', label: 'Laundry' },
        { key: 'pantry', label: 'Pantry' },
        { key: 'closet', label: 'Closet' },
        { key: 'builtin', label: 'Built-in' },
        { key: 'other', label: 'Other' },
      ],
      countertops: [
        { key: 'none', label: 'No' },
        { key: 'laminate', label: 'Laminate' },
        { key: 'butcher', label: 'Butcher block' },
        { key: 'stone', label: 'Stone or quartz' },
      ],
    },
    faqs: [
      {
        q: 'How much do new cabinets cost?',
        a: 'Most kitchens we do land between $4,000 and $9,000 for the cabinets, installed. Ballpark per foot of wall: ready-made about $175 to $250, semi-custom about $300 to $425, and custom built about $600 to $850. Use the planner above for a number on your room.',
      },
      {
        q: 'What rooms do you do cabinets for?',
        a: 'Kitchens, baths, laundry rooms, pantries, closets, built-ins around fireplaces, and wet bars, including one on a covered porch.',
      },
      {
        q: 'Can you do the countertops, backsplash and floors too?',
        a: 'Yes. One crew handles the cabinets, countertops, backsplash, tile and flooring, so the whole room comes together.',
      },
      {
        q: 'What areas do you serve?',
        a: 'Eastman, Dodge County, McRae-Helena, Cochran, Telfair County, and surrounding Middle Georgia communities. Call us at (478) 298-6012 if you are not sure.',
      },
    ],
    // GENERAL typical installed ranges, NOT Ron's own price list. Replace with Ron's numbers when he sends them.
    // Set to null to hide every dollar figure in the planner.
    pricing: {
      grades: [
        { key: 'stock', label: 'Ready-made / stock', perLinearFoot: { low: 175, high: 250 } },
        { key: 'semi', label: 'Semi-custom', perLinearFoot: { low: 300, high: 425 } },
        { key: 'custom', label: 'Custom built', perLinearFoot: { low: 600, high: 850 } },
      ],
      countertopPerSqFt: {
        laminate: { low: 30, high: 45 },
        butcher: { low: 50, high: 75 },
        stone: { low: 75, high: 110 },
      },
      countertopSqFtPerLinearFoot: 2,
      disclaimer: 'A ballpark, not a quote. The free estimate gets you the real number.',
    } as CabinetPricing | null,
  },

  // ─── TILE SHOWERS PAGE + PLANNER ───
  showers: {
    title: 'Tile Showers in Eastman, GA',
    description: 'Custom tile showers in Eastman, GA and Dodge County: standard, walk-in and curbless. See real jobs and get a ballpark with the Shower Planner.',
    eyebrow: 'Tile Showers',
    headline: 'Tile Showers in Eastman, GA',
    intro: 'We tear out the old shower or tub and build a new tile shower in its place: pan, waterproofing, tile, glass and fixtures, all one crew. Start with the planner for a ballpark, then scroll down for some of our jobs.',
    banner: { photo: PHOTOS.showerNiche, position: 'center 45%' },
    galleryHeadline: 'Some of our showers',
    photos: [PHOTOS.showerWalkIn, PHOTOS.showerSubway, PHOTOS.showerNiche, PHOTOS.showerBench, PHOTOS.clawfootTub],
    planner: {
      eyebrow: 'Shower Planner',
      headline: 'Plan your shower',
      subheadline: 'Pick a style, slide it to size and see a ballpark. Then send it over or call.',
      sizeHint: 'Shower floor, length times width. 3 x 3 is 9. A tub space is about 15. 4 x 6 is 24.',
      size: { min: 9, max: 48, step: 1 },
      defaults: { style: 'standard', sqft: 15, tile: 'porcelain', glass: 'none' },
      styles: [
        { key: 'standard', label: 'Standard', desc: 'Tile walls and floor with a curb you step over.' },
        { key: 'walkin', label: 'Walk-in', desc: 'A low curb, a wide opening and a custom pan.' },
        { key: 'curbless', label: 'Curbless', desc: 'No curb at all. The floor slopes to the drain.' },
      ],
      tiles: [
        { key: 'porcelain', label: 'Ceramic or porcelain' },
        { key: 'large', label: 'Large or marble-look' },
        { key: 'stone', label: 'Natural stone' },
      ],
      glass: [
        { key: 'none', label: 'No glass' },
        { key: 'framed', label: 'Framed door' },
        { key: 'frameless', label: 'Frameless' },
      ],
      extras: [
        { key: 'niche', label: 'Niche' },
        { key: 'bench', label: 'Bench' },
        { key: 'grab', label: 'Grab bar' },
        { key: 'rain', label: 'Rain head' },
        { key: 'tub', label: 'Take out a tub' },
      ],
    },
    faqs: [
      {
        q: 'How much does a tile shower cost?',
        a: 'Most tile showers we build land between $6,000 and $14,000, with the old shower torn out. Ballpark for a tub-sized shower: standard about $6,200 to $8,500, walk-in about $7,800 to $10,900, and curbless about $10,100 to $14,000. Use the planner above for a number on yours.',
      },
      {
        q: 'Is tearing out the old shower included?',
        a: 'Yes. Every ballpark includes taking out the old shower, a new pan, waterproofing and the tile. Taking out a bathtub is a little more, and the planner has a button for it.',
      },
      {
        q: 'What is the difference between walk-in and curbless?',
        a: 'A walk-in has a low curb and a wide opening. A curbless shower has no curb at all, so the floor is sloped to the drain and you can walk or roll straight in. Curbless takes more floor work, so it costs more.',
      },
      {
        q: 'Can you do the rest of the bathroom too?',
        a: 'Yes. One crew handles the shower, vanity, floors, drywall and paint, so the whole bathroom comes together.',
      },
      {
        q: 'What areas do you serve?',
        a: 'Eastman, Dodge County, McRae-Helena, Cochran, Telfair County, and surrounding Middle Georgia communities. Call us at (478) 298-6012 if you are not sure.',
      },
    ],
    // GENERAL installed ranges built from published 2026 national figures, NOT Ron's own price list
    // (no shower supplier on file). Replace with Ron's numbers when he gives them.
    // Starting prices include tearing out the old shower. The FAQ above quotes these: change both together.
    pricing: {
      styles: [
        { key: 'standard', label: 'Standard tile shower', base: { low: 3600, high: 5000 }, perSqFt: { low: 170, high: 235 } },
        { key: 'walkin', label: 'Walk-in tile shower', base: { low: 4800, high: 6700 }, perSqFt: { low: 200, high: 280 } },
        { key: 'curbless', label: 'Curbless tile shower', base: { low: 6600, high: 9200 }, perSqFt: { low: 230, high: 320 } },
      ],
      tilePerSqFt: {
        large: { low: 40, high: 55 },
        stone: { low: 120, high: 165 },
      },
      glass: {
        framed: { low: 1000, high: 1400 },
        frameless: { low: 1800, high: 2500 },
      },
      extras: {
        niche: { low: 350, high: 500 },
        bench: { low: 600, high: 850 },
        grab: { low: 150, high: 225 },
        rain: { low: 400, high: 550 },
        tub: { low: 400, high: 550 },
      },
      floor: { low: 4000, high: 5600 },
      roundTo: 100,
      disclaimer: 'A ballpark, not a quote. The free estimate gets you the real number.',
    } as ShowerPricing,
  },

  // ─── CUSTOM WORK PAGE ───
  custom: {
    title: 'Custom Work',
    description: 'One-off custom pieces, stairs and built-ins from All Things Flooring & Tile in Eastman, GA. Tell us what you have in mind.',
    eyebrow: 'Custom Work',
    headline: 'Custom Work',
    intro: 'Some jobs are not on any list. If you can picture it, we can build it. Tell us what you have in mind.',
    banner: { photo: PHOTOS.epoxyTopAntlers, position: 'center 50%' },
    planner: {
      eyebrow: 'Custom Planner',
      headline: 'Tell us what you want built',
      subheadline: 'Pick the piece and see a ballpark. Then send it over or call.',
      summaryTitle: 'Custom piece',
      itemLabel: 'What do you want built?',
      itemShort: 'Piece',
      defaultItem: 'barrel',
      // GENERAL typical ranges, NOT Ron's own price list. Replace with Ron's numbers when he sends them.
      pricing: {
        items: [
          { key: 'barrel', label: 'Barrel table', unit: 'flat', range: { low: 1200, high: 1800 } },
          { key: 'epoxy', label: 'Epoxy or live-edge table', unit: 'flat', range: { low: 2500, high: 4000 } },
          { key: 'bar', label: 'Bar', unit: 'flat', range: { low: 3500, high: 6000 } },
          { key: 'builtin', label: 'Built-ins', unit: 'lf', range: { low: 450, high: 700 }, size: { start: 8, min: 3, max: 30, step: 1 } },
          { key: 'shelving', label: 'Shelving', unit: 'lf', range: { low: 80, high: 130 }, size: { start: 8, min: 3, max: 40, step: 1 } },
          { key: 'countertop', label: 'Countertop', unit: 'sqft', range: { low: 50, high: 85 }, size: { start: 30, min: 10, max: 100, step: 5 } },
          { key: 'other', label: 'Something else', unit: 'none' },
        ],
        roundTo: 100,
        disclaimer: 'A ballpark, not a quote. The free estimate gets you the real number.',
      },
    } satisfies SimplePlannerConfig,
    faqs: [
      {
        q: 'What kind of custom pieces do you build?',
        a: 'Tables, including barrel tables and epoxy or live-edge tops, bars, built-ins, shelving and countertops. If you can picture it, we can build it. Tell us what you have in mind.',
      },
      {
        q: 'How much does a custom table cost?',
        a: 'Ballpark: a barrel table runs about $1,200 to $1,800, and an epoxy or live-edge table about $2,500 to $4,000, depending on size, wood and finish.',
      },
      {
        q: 'How much do built-ins, shelving or a bar cost?',
        a: 'Ballpark: built-ins run about $450 to $700 per foot, shelving about $80 to $130 per foot, and a bar about $3,500 to $6,000.',
      },
      {
        q: 'What areas do you serve?',
        a: 'Eastman, Dodge County, McRae-Helena, Cochran, Telfair County, and surrounding Middle Georgia communities. Call us at (478) 298-6012 if you are not sure.',
      },
    ],
    feature: {
      title: 'Whiskey barrel table',
      desc: 'A whiskey barrel turned into a table, with a cabinet door set into the side and a poured epoxy top with wood and antlers set in it.',
      photos: [PHOTOS.barrelTable, PHOTOS.barrelTableShop, PHOTOS.epoxyTop, PHOTOS.epoxyTopAntlers],
    },
    other: {
      title: 'Other one-off work',
      desc: 'Stairs, built-ins and the pieces that make a house yours.',
      photos: [PHOTOS.stairs, PHOTOS.fireplace, PHOTOS.closet, PHOTOS.hallStairs],
    },
    cta: {
      headline: 'Tell us what you have in mind',
      text: 'Send us a few lines about the idea and a good time to talk. We will call or text to go over it.',
    },
  },

  // ─── BUILD AND REMODEL PAGE ───
  build: {
    title: 'Build and Remodel',
    description: 'New house builds, barndominium kits, additions, covered porches and remodels in Eastman, GA and Dodge County. Tell us what you are planning.',
    eyebrow: 'Build & Remodel',
    headline: 'Build and Remodel',
    intro: 'From whole homes and barndominiums to a set of stairs. No job too big. A barndominium arrives as a kit, a house starts as a set of plans, and the same crew builds it from the slab to the cabinets, floors and tile. One crew, one phone number.',
    banner: { photo: PHOTOS.farmhouse, position: 'center 60%' },
    planner: {
      eyebrow: 'Build Planner',
      headline: 'Tell us what you are planning',
      subheadline: 'Pick the job and see a ballpark. Then send it over or call.',
      summaryTitle: 'Build or remodel',
      itemLabel: 'What are you planning?',
      itemShort: 'Project',
      defaultItem: 'house',
      // GENERAL typical ranges (per sq ft finished unless flat), NOT Ron's own price list. Replace with Ron's numbers.
      pricing: {
        items: [
          { key: 'house', label: 'New house', unit: 'sqft', range: { low: 165, high: 210 }, size: { start: 1800, min: 800, max: 4000, step: 100 } },
          { key: 'barndo', label: 'Barndominium kit', unit: 'sqft', range: { low: 110, high: 140 }, size: { start: 1600, min: 800, max: 4000, step: 100 } },
          { key: 'addition', label: 'Addition', unit: 'sqft', range: { low: 150, high: 200 }, size: { start: 400, min: 100, max: 1500, step: 50 } },
          { key: 'porch', label: 'Covered porch', unit: 'sqft', range: { low: 50, high: 80 }, size: { start: 250, min: 60, max: 800, step: 10 } },
          { key: 'bath', label: 'Bathroom remodel', unit: 'flat', range: { low: 12000, high: 18000 } },
          { key: 'kitchen', label: 'Kitchen remodel', unit: 'flat', range: { low: 25000, high: 40000 } },
          { key: 'stairs', label: 'Stairs', unit: 'flat', range: { low: 3000, high: 5500 } },
          { key: 'remodel', label: 'Other remodel', unit: 'none' },
        ],
        roundTo: 500,
        disclaimer: 'A ballpark, not a quote. The free estimate gets you the real number.',
      },
    } satisfies SimplePlannerConfig,
    faqs: [
      {
        q: 'Do you build barndominiums?',
        a: 'Yes. The barndominium arrives as a kit and our crew builds it start to finish, from the slab to the cabinets, floors and tile. One crew, one phone number.',
      },
      {
        q: 'What does a new house or barndominium cost?',
        a: 'Ballpark, finished: a new house runs about $165 to $210 per square foot, and a barndominium kit built out about $110 to $140 per square foot. Use the planner above for a number on your size.',
      },
      {
        q: 'Do you do additions and covered porches?',
        a: 'Yes. Additions run about $150 to $200 per square foot and covered porches about $50 to $80 per square foot, ballpark.',
      },
      {
        q: 'What does a bathroom or kitchen remodel cost?',
        a: 'Ballpark: most bathroom remodels run about $12,000 to $18,000, a kitchen remodel about $25,000 to $40,000, and a staircase about $3,000 to $5,500.',
      },
      {
        q: 'What areas do you serve?',
        a: 'Eastman, Dodge County, McRae-Helena, Cochran, Telfair County, and surrounding Middle Georgia communities. Call us at (478) 298-6012 if you are not sure.',
      },
    ],
    sections: {
      newBuilds: {
        title: 'New builds',
        desc: 'A finished farmhouse new build, outside and in.',
        photos: [PHOTOS.farmhouse, PHOTOS.blueIsland, PHOTOS.masterBath, PHOTOS.hallStairs, PHOTOS.bonusRoom],
      },
      barndo: {
        title: 'Barndominium kits',
        desc: 'The kit comes in and our crew builds it start to finish, from the slab to the cabinets, floors and tile, so you have one crew and one phone number the whole way. Tell us about the kit you are looking at, or the land you have, and we will talk it through.',
        photo: PHOTOS.barndoExample,
      },
      remodels: {
        title: 'Remodels and additions',
        desc: 'Bathrooms, stairs, covered porches and whole rooms.',
        photos: [PHOTOS.stairs, PHOTOS.masterBath, PHOTOS.clawfootTub, PHOTOS.showerSubway],
      },
    },
    review: 'Stephanie Griffis',
    cta: {
      headline: 'Tell us what you are planning',
      text: 'Send us the basics and a good time to talk. We will call or text to go over it.',
    },
  },

  // ─── BOOK PAGE (quick-connect, not a booking) ───
  book: {
    title: 'Set up an estimate',
    description: 'Set up a free estimate for cabinets, flooring, tile or a remodel in Eastman, GA. Tell us what you need and a time that suits you, and we will call or text to settle it.',
    eyebrow: 'Free · No-Obligation',
    headline: 'Set up an estimate',
  },

  // ─── CLOSING CTA (landing) ───
  closing: {
    headline: 'Set up an estimate',
    text: 'Tell us what you need and a day and time that would suit you. We will call or text to settle the time. Free and no pressure.',
  },

  // ─── SUPPLIERS ───
  suppliers: [
    { name: 'Shaw Floors', logo: `${R2}/Shaw-Floors-Logo-Vector.svg-.webp` },
    { name: 'Mohawk Industries', logo: `${R2}/mohawk.webp` },
    { name: 'Armstrong Flooring', logo: `${R2}/armstrong-logo.webp` },
    { name: 'Daltile', logo: `${R2}/daltile-logo-png_seeklogo-377089.webp` },
    { name: 'COREtec', logo: `${R2}/COREtec-FLOORS_logo_Q.webp` },
  ],

  // ─── SOCIAL LINKS ───
  // Set href to a real URL to enable. Anything left as '#' is hidden everywhere.
  // facebookGroup is the join-our-community link (separate from main page).
  socials: [
    {
      name: 'Facebook',
      handle: 'All Things Flooring & Tile',
      href: 'https://www.facebook.com/profile.php?id=61556405672441',
      brandColor: '#1877F2',
      icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z',
    },
    {
      name: 'Instagram',
      handle: '@all_things_flooring_tile',
      href: 'https://www.instagram.com/all_things_flooring_tile/',
      brandColor: '#E1306C',
      icon: 'M16 4H8a4 4 0 00-4 4v8a4 4 0 004 4h8a4 4 0 004-4V8a4 4 0 00-4-4zm-4 11a3 3 0 110-6 3 3 0 010 6zm4.5-7.5a1 1 0 110-2 1 1 0 010 2z',
    },
    {
      name: 'TikTok',
      handle: '@all_things_flooring_tile',
      href: 'https://www.tiktok.com/@all_things_flooring_tile',
      brandColor: '#010101',
      icon: 'M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005.8 20.1a6.34 6.34 0 0010.86-4.43V8.55a8.16 8.16 0 004.77 1.52V6.69h-1.84z',
    },
  ],
  // ─── TEAM ───
  team: {
    management: [
      {
        name: 'Ron Whittington',
        role: 'Sales & Estimates',
        initials: 'RW',
        photo: 'ron',
        bio: "Born and raised right here in Eastman. Ron's been in the flooring business for decades and knows every product we carry inside and out. When he's not helping customers find the perfect floor, you'll find him at church, coaching up the next generation, or spending time with his daughter. A lifelong Georgia Bulldogs fan, and he won't let you forget it.",
        funFact: 'Go Dawgs!',
      },
      {
        name: 'Jayme Fordham',
        role: 'Sales & Installation',
        initials: 'JF',
        photo: 'jamie',
        bio: "Another Eastman original. Jayme grew up playing baseball for the Dodge County Indians and never left. Why would you? He knows flooring like he knows a fastball: get it right, get it done, and make it look good. Family man, ballgame regular, and the guy who'll give you the honest answer even if it's not the expensive one. Fair warning: he pulls for Alabama. Nobody's perfect.",
        funFact: 'Roll Tide (sorry)',
      },
    ],
    crew: [
      {
        name: 'Landin Fordham',
        role: 'Installation',
        initials: 'LF',
        photo: 'landin',
        bio: "Jayme's oldest. Landin grew up on job sites and played baseball at DCHS just like his dad. He brings precision to every install: tile, hardwood, LVP, you name it. Quiet worker, loud results. And yes, by some unfortunate twist of fate, he also pulls for Alabama.",
        funFact: 'DCHS Baseball alum',
      },
      {
        name: 'Gavin Fordham',
        role: 'Installation',
        initials: 'GF',
        photo: 'gavin',
        bio: "The youngest Fordham on the crew but don't let that fool you. Gavin's been helping his dad install floors since before he could drive. Another DCHS ballplayer with a serious work ethic and an eye for the details that matter. The Alabama thing? Blame Jayme.",
        funFact: 'Blame his dad',
      },
    ],
  },

  // ─── FAQ (homepage + JSON-LD schema) ───
  faqs: [
    {
      q: 'Do you offer free estimates?',
      a: "Yes. Every estimate is free and no-obligation. Set one up online or give us a call, and we'll come measure, answer your questions, and give you a straight-up price with no pressure.",
    },
    {
      q: 'Do you do cabinets?',
      a: 'Yes, cabinets are a big part of what we do: kitchens, baths, laundry rooms, pantries, closets and built-ins. See some of our jobs on the Cabinets page, or use the Cabinet Planner there to send us the basics.',
    },
    {
      q: 'How much do new cabinets cost?',
      a: 'Ballpark, installed: about $150 to $300 per foot of wall for ready-made, $250 to $650 for semi-custom, and $500 to $1,200 for custom built, plus the countertop. The Cabinet Planner on our Cabinets page puts a number on your room.',
    },
    {
      q: 'Can you do the countertops, tile and floors too?',
      a: 'Yes. We can handle the countertops, backsplash, tile and flooring along with the cabinets, so one crew covers the whole room.',
    },
    {
      q: 'Do you do remodels and builds?',
      a: 'Yes. We build new houses and barndominium kits start to finish: the kit or the plans come in, and the same crew takes it from the slab to the cabinets, floors and tile. One crew, one phone number. We also do additions, covered porches, bathroom remodels, tile showers and stairs. See the Build and Remodel page.',
    },
    {
      q: 'Do you build custom pieces?',
      a: 'Yes. Barrel tables, epoxy and live-edge tables, bars, built-ins, shelving and countertops. If you can picture it, we can build it. See the Custom Work page for a ballpark.',
    },
    {
      q: 'What areas do you serve?',
      a: 'We serve Eastman, Dodge County, McRae-Helena, Cochran, Telfair County, and surrounding Middle Georgia communities. Not sure whether we cover your area? Just call us at (478) 298-6012.',
    },
    {
      q: 'What types of flooring do you install?',
      a: 'Hardwood, luxury vinyl plank (LVP), tile and stone, carpet, laminate, and commercial VCT. Whole-home or single-room, residential or commercial, we handle it.',
    },
    {
      q: 'Can I see what new floors will look like in my room before I buy?',
      a: 'Yes. Our free Room Visualizer lets you upload a photo of your room, pick a floor, and see the floor in your room. Try it on our Flooring & Design page.',
    },
    {
      q: 'How long does flooring installation usually take?',
      a: "Most single-room jobs are done in 1-2 days. Whole-house installs typically run 3-7 days depending on size, material, and subfloor prep. We'll give you an exact timeline with your written estimate.",
    },
    {
      q: 'Do you remove old flooring and handle subfloor prep?',
      a: 'Absolutely. We handle demo, haul-off, leveling, and any subfloor prep needed before the new floor goes down. Everything is itemized on your estimate. No hidden fees, no surprises.',
    },
    {
      q: 'What flooring brands do you carry?',
      a: 'We carry Shaw Floors, Mohawk, Armstrong, Daltile, COREtec, and more top-tier brands. Call and we will help you narrow it down.',
    },
  ],

  // ─── STUDIO PAGE FAQ ───
  studioFaqs: [
    {
      q: 'Is the Room Visualizer really free?',
      a: 'Yes. Completely free, no signup, no email required. Upload a photo, pick a floor, and see your room with the new floor in about 15-30 seconds.',
    },
    {
      q: 'How close is the room preview to the real thing?',
      a: "Close, but it's a preview, not a final spec. It shows you what the floor type, color, and pattern will look like in your space. The real floors will match the look, but exact wood grain, tile veining, and lighting will vary slightly.",
    },
    {
      q: 'How accurate is the cost calculator?',
      a: "Our calculator uses real local pricing for materials and labor in Middle Georgia. Most projects come in at or below the low end of the estimate. For a final, exact quote we'll come measure your space. Set up an estimate and we'll lock it in.",
    },
    {
      q: 'What kind of room photo gives the best result?',
      a: 'A well-lit photo taken from about head height showing as much floor space as possible. Avoid heavy shadows or cluttered floors. Phone cameras work great, no fancy gear needed.',
    },
    {
      q: 'Can I save or share my visualizer result?',
      a: 'Yes. After generating, hit Save Image to download the result, or Share to send it to friends, your contractor, or post it. Share it on Facebook or Instagram and tag us!',
    },
    {
      q: 'Do I have to buy from you to use this?',
      a: "Nope. The tool is free for anyone. We built it because we want folks in Eastman and Dodge County to feel confident about their flooring decisions. That said, if you like what you see, give us a call. We'd love to install it for you.",
    },
  ],

  // ─── FOOTER ───
  footer: {
    tagline: 'Cabinets, floors, tile and remodels for Eastman and Dodge County. Call, text, or set up an estimate online.',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Cabinets', to: '/cabinets' },
      { label: 'Build & Remodel', to: '/build' },
      { label: 'Custom Work', to: '/custom' },
      { label: 'Flooring & Design', to: '/studio' },
      { label: 'Styles & Samples', to: '/styles' },
      { label: 'About Us', to: '/about' },
      { label: 'Set up an estimate', to: '/book' },
    ],
  },

  // ─── STYLES PAGE (/styles) ───
  // Cabinet lines, photos and features come from the supplier catalog (Suncrest Supply, Nuvelle
  // Cabinets e-book 10.2.26). Flooring collections come from Southern Wholesale Flooring.
  // No prices on this page. To drop a line or a floor, delete its row.
  styles: {
    title: 'Cabinet & Floor Styles',
    description: 'Pick a cabinet door style, a color and hardware, or browse flooring. Then set up a time to see samples with All Things Flooring & Tile in Eastman, GA.',
    eyebrow: 'Styles and samples',
    headline: 'Pick a style. See it before you choose.',
    intro: 'Pick a door, a color and the hardware to get a feel for what you like. Then set up a visit to see and touch the real samples at our shop.',
    tabs: [
      { key: 'cabinets', label: 'Cabinets' },
      { key: 'floors', label: 'Flooring' },
    ],
    photoNote: 'Manufacturer photos. Colors on a screen are close, not exact. Real samples settle it.',
    bar: {
      ballpark: 'Get a ballpark',
      samples: 'See samples in store',
      cabinetsBallparkHref: '/cabinets#planner',
      floorsBallparkHref: '/studio',
    },
    /** First line of the message the sample button sends to /book. Ron sees it on the request. */
    sampleTag: 'In-store sample visit request',
    cabinets: {
      steps: { door: '1. Door style', color: '2. Color or wood', hardware: '3. Hardware' },
      doorStyles: [
        { key: 'shaker', label: 'Shaker', desc: 'Flat center panel, clean square frame.' },
        { key: 'raised', label: 'Raised panel', desc: 'Traditional, with a shaped center panel.' },
        { key: 'frame', label: 'Frame', desc: 'A slimmer frame with a stepped inside edge.' },
        { key: 'flat', label: 'Flat panel, detailed edge', desc: 'Flat panel with a decorative edge.' },
      ],
      lines: [
        { key: 'white-shaker', name: 'White Shaker', door: 'shaker', wood: 'Solid maple and birch, painted', doorPhoto: cab('white-shaker-door', 'White Shaker sample cabinet door', 500, 987), kitchens: [cab('white-shaker-1', 'Kitchen with White Shaker cabinets', 1241, 519), cab('white-shaker-2', 'White Shaker kitchen with an island', 788, 467), cab('white-shaker-3', 'White Shaker base cabinets with doors open', 500, 346)] },
        { key: 'classic-cream', name: 'Classic Cream', door: 'shaker', wood: 'Solid maple and birch, painted', doorPhoto: cab('classic-cream-door', 'Classic Cream sample cabinet door', 314, 564), kitchens: [cab('classic-cream-1', 'Kitchen with Classic Cream cabinets', 1400, 717)] },
        { key: 'fresh-sage', name: 'Fresh Sage', door: 'shaker', wood: 'Solid maple and birch, painted', doorPhoto: cab('fresh-sage-door', 'Fresh Sage sample cabinet door', 375, 712), kitchens: [cab('fresh-sage-1', 'Kitchen with Fresh Sage cabinets', 788, 477), cab('fresh-sage-2', 'Fresh Sage cabinets with a wine rack', 407, 366)] },
        { key: 'platinum-shaker', name: 'Platinum Shaker', door: 'shaker', wood: 'Solid maple and birch, painted', doorPhoto: cab('platinum-shaker-door', 'Platinum Shaker sample cabinet door', 499, 987), kitchens: [cab('platinum-shaker-1', 'Kitchen with Platinum Shaker cabinets', 788, 450), cab('platinum-shaker-2', 'Platinum Shaker kitchen with glass doors', 486, 365)] },
        { key: 'midnight-black', name: 'Midnight Black Shaker', door: 'shaker', wood: 'Solid maple and birch, painted', doorPhoto: cab('midnight-black-door', 'Midnight Black Shaker sample cabinet door', 356, 680), kitchens: [cab('midnight-black-1', 'Kitchen with Midnight Black Shaker cabinets', 788, 437), cab('midnight-black-2', 'Midnight Black Shaker drawer bases', 486, 370)] },
        { key: 'carmel-shaker', name: 'Carmel Shaker', door: 'shaker', wood: 'Solid maple and birch, stained', doorPhoto: cab('carmel-shaker-door', 'Carmel Shaker sample cabinet door', 372, 706), kitchens: [cab('carmel-shaker-1', 'Kitchen with Carmel Shaker cabinets', 788, 470), cab('carmel-shaker-2', 'Carmel Shaker island', 500, 349)] },
        { key: 'hickory-shaker', name: 'Hickory Shaker', door: 'shaker', wood: 'American hickory', doorPhoto: cab('hickory-shaker-door', 'Hickory Shaker sample cabinet door', 498, 987), kitchens: [cab('hickory-shaker-1', 'Kitchen with Hickory Shaker cabinets', 791, 772)] },
        { key: 'rustic-hickory', name: 'Rustic Hickory', door: 'shaker', wood: 'American hickory, dark stain', doorPhoto: cab('rustic-hickory-door', 'Rustic Hickory sample cabinet door', 375, 687), kitchens: [cab('rustic-hickory-1', 'Kitchen with Rustic Hickory cabinets', 768, 514)] },
        { key: 'aspen-white', name: 'Aspen White', door: 'raised', wood: 'Solid maple and birch, painted', doorPhoto: cab('aspen-white-door', 'Aspen White sample cabinet door', 496, 986), kitchens: [cab('aspen-white-1', 'Kitchen with Aspen White cabinets', 787, 369), cab('aspen-white-2', 'Aspen White kitchen, second view', 787, 449)] },
        { key: 'greek-villa', name: 'Greek Villa', door: 'frame', wood: 'Solid maple and birch, painted', doorPhoto: cab('greek-villa-door', 'Greek Villa sample cabinet door', 420, 750), kitchens: [cab('greek-villa-1', 'Kitchen with Greek Villa cabinets', 1243, 729)] },
        { key: 'designer-natural', name: 'Designer Natural', door: 'frame', wood: 'Solid maple and birch, natural finish', doorPhoto: cab('designer-natural-door', 'Designer Natural sample cabinet door', 424, 756), kitchens: [cab('designer-natural-1', 'Kitchen with Designer Natural cabinets', 1242, 789)] },
        { key: 'winchester-grey', name: 'Winchester Grey', door: 'flat', wood: 'Solid maple and birch, stained', doorPhoto: cab('winchester-grey-door', 'Winchester Grey sample cabinet door', 362, 717), kitchens: [cab('winchester-grey-1', 'Kitchen with Winchester Grey cabinets', 788, 450), cab('winchester-grey-2', 'Winchester Grey drawer bases', 486, 365)] },
        { key: 'west-point-grey', name: 'West Point Grey', door: 'flat', wood: 'Solid maple and birch, stained', doorPhoto: cab('west-point-grey-door', 'West Point Grey sample cabinet door', 360, 715), kitchens: [cab('west-point-grey-1', 'Kitchen with West Point Grey cabinets', 788, 448), cab('west-point-grey-2', 'West Point Grey kitchen, second view', 788, 367)] },
      ] as CabinetLine[],
      hardware: {
        note: 'Hardware is here to give you an idea. We can order just about any knob or pull you like.',
        shapes: [
          { key: 'bar', label: 'Bar pull' },
          { key: 'knob', label: 'Round knob' },
          { key: 'cup', label: 'Cup pull' },
          { key: 'none', label: 'None' },
        ],
        finishes: [
          { key: 'black', label: 'Matte black', color: '#1f1d1b' },
          { key: 'nickel', label: 'Brushed nickel', color: '#b4b7bb' },
          { key: 'brass', label: 'Brass', color: '#b8944f' },
          { key: 'bronze', label: 'Oil-rubbed bronze', color: '#4b3628' },
        ],
      },
      galleryHeadline: 'See it in a kitchen',
      insideHeadline: 'What comes standard',
      inside: [
        'Solid hardwood door frames and face frames',
        'Half-inch plywood boxes: sides, tops and bottoms',
        'Three-quarter-inch plywood shelves',
        'Soft-close doors and drawers',
        'Dovetail hardwood drawer boxes',
        'Full-extension drawer glides',
      ],
    },
    floors: {
      intro: 'A few of the floors we can get. Tap any you like, then set up a visit to see the samples.',
      groups: [
        {
          key: 'waterproof',
          title: 'Waterproof plank',
          desc: 'Vinyl plank with a rigid core. Good for kitchens, baths and busy houses.',
          tiles: [
            { key: 'diamond-floor', name: 'Diamond Floor', photo: floor('diamond-floor', 'Room with Diamond Floor waterproof plank', 1100, 851) },
            { key: 'diamond-bevel', name: 'Diamond Bevel', photo: floor('diamond-bevel', 'Room with Diamond Bevel waterproof plank', 990, 900) },
            { key: 'sapphire', name: 'Sapphire Rigid', photo: floor('sapphire', 'Room with Sapphire Rigid waterproof plank', 1012, 900) },
            { key: 'rocko-spc', name: 'Rocko SPC', photo: floor('rocko-spc', 'Room with Rocko SPC waterproof plank', 800, 600) },
            { key: 'core-floor', name: 'Core Floor', photo: floor('core-floor', 'Room with Core Floor waterproof plank', 788, 900) },
            { key: 'core-floor-ultimate', name: 'Core Floor Ultimate', photo: floor('core-floor-ultimate', 'Room with Core Floor Ultimate waterproof plank', 1097, 900) },
            { key: 'plantation-plank', name: 'Plantation Plank', photo: floor('plantation-plank', 'Room with Plantation Plank waterproof flooring', 1100, 825) },
          ],
        },
        {
          key: 'solid',
          title: 'Solid hardwood',
          desc: 'Real wood all the way through. Can be sanded and refinished.',
          tiles: [
            { key: 'kennesaw-plank', name: 'Kennesaw Oak', photo: floor('kennesaw-plank', 'Room with Kennesaw Oak solid hardwood', 608, 710) },
            { key: 'american-hickory', name: 'American Hickory', photo: floor('american-hickory', 'Room with American Hickory solid hardwood', 1024, 795) },
            { key: 'montana-plank', name: 'Montana Acacia', photo: floor('montana-plank', 'Room with Montana Acacia solid hardwood', 1100, 810) },
            { key: 'autumnridge', name: 'Autumnridge', photo: floor('autumnridge', 'Room with Autumnridge solid hardwood', 680, 900) },
          ],
        },
        {
          key: 'engineered',
          title: 'Engineered hardwood',
          desc: 'A real wood top layer on a stable core.',
          tiles: [
            { key: 'chesapeake-oak', name: 'Chesapeake', photo: floor('chesapeake-oak', 'Room with Chesapeake engineered hardwood', 913, 900) },
            { key: 'highland-hickory', name: 'Highland Hickory', photo: floor('highland-hickory', 'Room with Highland Hickory engineered hardwood', 990, 900) },
            { key: 'santa-fe', name: 'Santa Fe', photo: floor('santa-fe', 'Room with Santa Fe engineered hardwood', 747, 900) },
            { key: 'eldorado-plank', name: 'Eldorado Plank', photo: floor('eldorado-plank', 'Room with Eldorado Plank engineered hardwood', 1037, 900) },
            { key: 'valinge-woodura', name: 'Valinge Viken', photo: floor('valinge-woodura', 'Room with Valinge Viken engineered hardwood', 720, 900) },
            { key: 'augusta-plank', name: 'Augusta', photo: floor('augusta-plank', 'Room with Augusta engineered hardwood', 1100, 725) },
          ],
        },
        {
          key: 'laminate',
          title: 'Laminate',
          desc: 'Waterproof laminate in ten patterns.',
          tiles: [{ key: 'aquapro-xpt', name: 'AquaPro XPT', photo: floor('lam-1', 'Room with AquaPro XPT waterproof laminate', 1100, 618) }],
        },
      ] as { key: string; title: string; desc: string; tiles: FloorTile[] }[],
    },
  },

  // ─── DESIGN STUDIO ───
  studio: {
    workerUrl: 'https://room-studio-worker.k-c-sheffield012376.workers.dev',
    suggestions: [
      'Warm honey oak hardwood',
      'Light gray vinyl plank',
      'Dark walnut wide plank',
      'White marble tile',
      'Soft cream carpet',
      'Rustic hickory',
      'Herringbone oak',
      'Slate gray tile',
    ],
  },

  // ─── CALCULATOR PRICING ───
  pricing: {
    margin: 0.30,
    taxRate: 0.08,
    taxName: 'GA Sales Tax',
    minJobCharge: 500,
    floorTypes: {
      hardwood: { label: 'Hardwood', icon: '🌳', waste: 0.10, material: 4.50, labor: 3.00, perSqft: { underlayment: 0.50, finish: 1.50 } },
      tile: { label: 'Tile', icon: '🔲', waste: 0.12, material: 3.00, labor: 4.00, perSqft: { thinset: 0.35, backerboard: 0.75, grout: 0.30 }, patternUpcharge: 0.20 },
      laminate: { label: 'Laminate', icon: '📋', waste: 0.08, material: 2.50, labor: 1.75, perSqft: { underlayment: 0.35 } },
      lvp: { label: 'LVP', icon: '🪵', waste: 0.08, material: 3.25, labor: 2.00, perSqft: { underlayment: 0.30 } },
      carpet: { label: 'Carpet', icon: '🧶', waste: 0.10, material: 2.75, labor: 1.50, perSqft: { pad: 0.65 } },
    },
    prep: { demo: 1.25, haulOff: 150, leveling: 1.75, furnitureMove: 50 },
    extras: {
      doorwayTransition: 25, baseboard: { material: 1.10, labor: 1.50 },
      quarterRound: { material: 0.55, labor: 0.75 }, toiletPull: 75,
    },
  },

  // ─── ROOM PRESETS (calculator) ───
  roomPresets: [
    { name: 'Living Room', emoji: '🛋️', w: 15, l: 20 },
    { name: 'Kitchen', emoji: '🍳', w: 12, l: 14 },
    { name: 'Bathroom', emoji: '🚿', w: 8, l: 10 },
    { name: 'Bedroom', emoji: '🛏️', w: 14, l: 16 },
  ],
}
