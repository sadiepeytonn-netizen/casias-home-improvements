export const SITE_URL = 'https://casias-home-improvements.vercel.app';

export const business = {
  name: 'Casias Home Improvements',
  owner: 'Gabriel Casias',
  phone: '(806) 448-9670',
  phoneHref: 'tel:+18064489670',
  smsHref: 'sms:+18064489670',
  city: 'Amarillo',
  region: 'TX',
  street: '5502 Everett Ave',
  zip: '79106',
  hours: 'Mon–Fri, 8:00 AM – 5:00 PM',
  hoursSpec: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00' },
  rating: { value: '5.0', count: 2, source: 'Google' },
  geo: { lat: 35.2236, lng: -101.8857 },
};

export const services = [
  {
    slug: 'bathroom-remodeling',
    name: 'Bathroom Remodeling',
    short: 'Complete bathroom remodels, from bare studs to the last towel bar.',
    title: 'Bathroom Remodeling in Amarillo, TX',
    intro:
      'A full bathroom remodel is where Casias Home Improvements does its best work. Gabriel handles the drywall, texture, paint, shower, vanity, lighting and mirror, so one crew carries the job from demo to the final walkthrough.',
    includes: [
      'Demolition and haul-off of the old bathroom',
      'Drywall, texture and paint',
      'Shower and tub replacement',
      'Vanity, mirror and lighting installation',
      'Tile floors and wall tile',
      'Trim, hardware and finishing details',
    ],
    steps: [
      ['Walkthrough', 'We look at the space together and talk about what you want it to become.'],
      ['Estimate', 'You get a clear, free estimate with the work spelled out.'],
      ['Build', 'Demo, rough-in, drywall, tile, fixtures, in that order, with the site kept tidy.'],
      ['Walkthrough again', 'We go over every detail with you before the job is called done.'],
    ],
  },
  {
    slug: 'shower-remodels',
    name: 'Shower & Tub Replacement',
    short: 'Walk-in showers, tub-to-shower conversions and tile surrounds.',
    title: 'Shower Remodels & Tub Replacement in Amarillo, TX',
    intro:
      'Tired of a dated fiberglass insert or a tub nobody uses? Casias Home Improvements replaces showers and tubs and builds tiled surrounds, including pebble-stone shower floors with brushed-nickel trim and hardware.',
    includes: [
      'Tub-to-shower conversions',
      'Tiled shower surrounds and niches',
      'Pebble-stone and mosaic shower floors',
      'Tub replacement',
      'Trim, valves and hardware finishes',
    ],
    steps: [
      ['Measure', 'We measure the space and talk through tile, layout and fixtures.'],
      ['Tear-out', 'The old shower or tub comes out and the walls are checked.'],
      ['Waterproof & tile', 'The surround is prepped and tiled with clean, even grout lines.'],
      ['Finish', 'Trim, glass and hardware go in, and the area is cleaned up.'],
    ],
  },
  {
    slug: 'tile-backsplash',
    name: 'Tile & Backsplash',
    short: 'Floor tile, wall tile and kitchen backsplash and counter upgrades.',
    title: 'Tile Installation & Backsplash in Amarillo, TX',
    intro:
      'Tile is a specialty here. Whether it is a new kitchen backsplash, a tiled bathroom floor or a full wall, the layout is planned first so cuts land where you will not notice them.',
    includes: [
      'Kitchen backsplash installation',
      'Backsplash and counter upgrades',
      'Bathroom floor and wall tile',
      'Shower tile',
      'Grout and trim work',
    ],
    steps: [
      ['Choose', 'Pick your tile and pattern; we help with layout and quantities.'],
      ['Prep', 'Surfaces are leveled and prepped so tile sits flat.'],
      ['Set', 'Tile is set on a planned layout, then grouted.'],
      ['Seal & trim', 'Edges are trimmed out and the job is cleaned up.'],
    ],
  },
  {
    slug: 'flooring-installation',
    name: 'Flooring Installation',
    short: 'Luxury vinyl plank, tile and whole-home flooring with base trim.',
    title: 'Flooring Installation in Amarillo, TX',
    intro:
      'From a single room to the entire house, Casias Home Improvements installs luxury vinyl flooring and tile, then finishes the job with new base trim so the floor looks complete.',
    includes: [
      'Luxury vinyl plank (LVP) flooring',
      'Tile flooring',
      'Whole-home flooring',
      'Base trim and transitions',
      'Removal of old flooring',
    ],
    steps: [
      ['Measure', 'We measure every room and talk through flooring options.'],
      ['Prep', 'Old flooring comes up and the subfloor is checked.'],
      ['Install', 'New flooring goes down room by room.'],
      ['Trim', 'Base trim and transitions finish the edges.'],
    ],
  },
  {
    slug: 'epoxy-floors-countertops',
    name: 'Epoxy Floors & Countertops',
    short: 'Flake, solid and metallic epoxy for floors, offices and countertops.',
    title: 'Epoxy Flooring & Epoxy Countertops in Amarillo, TX',
    intro:
      'Epoxy gives a seamless, glossy surface that is easy to clean. Casias Home Improvements has applied flake epoxy floors, metallic epoxy in bathrooms, epoxy coating in halls and office areas, and epoxy countertops.',
    includes: [
      'Flake epoxy flooring',
      'Metallic epoxy coatings',
      'Epoxy for halls, offices and commercial spaces',
      'Epoxy countertops',
      'Surface prep and repair before coating',
    ],
    steps: [
      ['Pick a finish', 'Flake, solid or metallic: we show you options.'],
      ['Prep', 'The surface is cleaned, repaired and prepped for bonding.'],
      ['Pour & coat', 'Base coat, color or flake, then a clear top coat.'],
      ['Cure', 'We tell you when it is ready for foot traffic and use.'],
    ],
  },
  {
    slug: 'drywall-painting',
    name: 'Drywall, Texture & Painting',
    short: 'Drywall repair and hanging, framing, texture and interior paint.',
    title: 'Drywall Repair, Texture & Painting in Amarillo, TX',
    intro:
      'Holes, cracks, new walls or a whole barndominium interior: Casias Home Improvements frames, hangs drywall, matches texture and paints so the repair disappears into the wall.',
    includes: [
      'Drywall repair and patching',
      'New drywall and framing',
      'Texture matching',
      'Interior painting',
      'Barndominium interiors',
    ],
    steps: [
      ['Assess', 'We look at the damage or the plan for new walls.'],
      ['Frame & hang', 'Framing and drywall go up, or the damaged section is cut out.'],
      ['Tape & texture', 'Seams are taped, mudded and textured to match.'],
      ['Paint', 'Primer and paint finish the wall.'],
    ],
  },
  {
    slug: 'kitchen-remodeling',
    name: 'Kitchen Updates',
    short: 'Backsplash, counters, cabinetry and flooring for the kitchen.',
    title: 'Kitchen Remodeling & Updates in Amarillo, TX',
    intro:
      'You do not always need a full gut job to get a kitchen you love. Casias Home Improvements updates kitchens with new backsplash, counters, cabinetry, flooring and paint, one piece at a time or all at once.',
    includes: [
      'Backsplash installation',
      'Counter upgrades, including epoxy countertops',
      'Cabinetry installation',
      'Kitchen flooring',
      'Paint and trim',
    ],
    steps: [
      ['Plan', 'We talk about what bugs you about the kitchen today.'],
      ['Estimate', 'You get a free estimate, piece by piece.'],
      ['Build', 'Work is scheduled to keep your kitchen usable as long as possible.'],
      ['Finish', 'Final details, clean-up and a walkthrough.'],
    ],
  },
  {
    slug: 'doors-windows-trim',
    name: 'Doors, Windows & Trim',
    short: 'Interior doors, window installation, trim and finish carpentry.',
    title: 'Door, Window & Trim Installation in Amarillo, TX',
    intro:
      'The finishing pieces make a room feel done. Casias Home Improvements installs doors and windows and handles trim and molding, the details that tie a remodel together.',
    includes: [
      'Interior door installation',
      'Window installation',
      'Baseboards and casing',
      'Trim and molding',
      'General home improvement repairs',
    ],
    steps: [
      ['Measure', 'Openings are measured so new units fit right.'],
      ['Remove', 'Old doors, windows or trim come out carefully.'],
      ['Install', 'New pieces are set level, plumb and sealed.'],
      ['Finish', 'Trim is caulked and painted to match.'],
    ],
  },
];

// Placeholder list: confirm with the owner (README).
export const areas = [
  { name: 'Amarillo', note: 'Home base. Every part of town, from the Medical District to southwest Amarillo.' },
  { name: 'Canyon', note: 'About 20 minutes south on I-27.' },
  { name: 'Bushland', note: 'West of Amarillo on I-40.' },
  { name: 'Panhandle', note: 'Northeast on US-60.' },
  { name: 'Hereford', note: 'Southwest on US-385 / US-60.' },
  { name: 'Claude', note: 'East on US-287.' },
];

export const faqs = [
  ['Do you give free estimates?', 'Yes. Call or text (806) 448-9670 to set up a time for Gabriel to look at your project and give you a free estimate.'],
  ['What kind of work do you do?', 'Bathroom remodels, shower and tub replacement, tile and backsplash, flooring, epoxy floors and countertops, drywall, texture and paint, kitchen updates, doors, windows and trim. If it is a home improvement project, ask.'],
  ['Can I text instead of calling?', 'Yes. Texting (806) 448-9670 with a short description and a few photos of the space is a great way to get started.'],
  ['What are your hours?', 'Monday through Friday, 8:00 AM to 5:00 PM.'],
  ['Do you take small jobs?', 'Yes. Drywall patches, a single room of flooring or a backsplash are all welcome, along with full remodels.'],
  ['Do you do commercial work?', 'Yes. Past jobs include epoxy coating in hall and office areas. Call to talk through your space.'],
  ['What areas do you serve?', 'Amarillo and the surrounding Texas Panhandle. If you are not sure whether you are in range, call or text.'],
];

export const pages = [
  { path: '/', title: 'Casias Home Improvements | Bathroom Remodeling, Tile & Flooring in Amarillo, TX', description: 'Bathroom remodels, showers, tile, backsplash, flooring, epoxy and drywall in Amarillo, TX. Call or text Gabriel Casias at (806) 448-9670 for a free estimate.' },
  { path: '/services', title: 'Home Improvement Services in Amarillo, TX | Casias Home Improvements', description: 'Bathroom remodeling, shower replacement, tile, flooring, epoxy, drywall, kitchen updates, doors, windows and trim in Amarillo, TX.' },
  ...services.map((s) => ({ path: `/services/${s.slug}`, title: `${s.title} | Casias Home Improvements`, description: `${s.short} Free estimates in Amarillo and the Texas Panhandle. Call or text (806) 448-9670.` })),
  { path: '/about', title: 'About Gabriel Casias | Casias Home Improvements, Amarillo TX', description: 'Casias Home Improvements is Gabriel Casias, a hands-on remodeler in Amarillo, TX specializing in bathrooms, tile and flooring.' },
  { path: '/service-areas', title: 'Service Areas | Casias Home Improvements, Amarillo TX', description: 'Casias Home Improvements serves Amarillo and the surrounding Texas Panhandle, including Canyon, Bushland and nearby towns.' },
  { path: '/faq', title: 'FAQ | Casias Home Improvements, Amarillo TX', description: 'Answers about free estimates, hours, service area and the home improvement work Casias Home Improvements does in Amarillo, TX.' },
  { path: '/contact', title: 'Contact & Free Estimate | Casias Home Improvements, Amarillo TX', description: 'Call or text (806) 448-9670 for a free estimate. Open Monday–Friday, 8 AM–5 PM in Amarillo, TX.' },
];
