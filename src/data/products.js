// Product catalogue. To add a product, copy one entry and change the fields.
// Images live in /public/images/products/. Prices and specs are placeholders.

import { sale } from './site.js';

const img = (type) => [
  `/images/products/${type}-1.svg`,
  `/images/products/${type}-2.svg`,
];

// Real photos: name-1.webp, name-2.webp… (1200px), each with a 600px copy named name-1-600.webp.
const photos = (name, count) => Array.from({ length: count }, (_, i) => `/images/products/${name}-${i + 1}.webp`);

const commonSpecs = {
  Material: 'MS (mild steel) square & round pipe',
  Finish: 'Matte black powder coat (other colours on request)',
  Assembly: 'Bolt-together, done by our team on delivery',
};

const retail = [
  {
    slug: 'shoe-rack-with-seat',
    name: 'Shoe Rack with Cushioned Seat',
    category: 'storage',
    price: 5990,
    payOnline: true,
    badge: 'Made to order',
    images: photos('seat-shoe-rack', 5),
    imageNote: 'Pictures show the design. Your piece is made to order, so small details can differ.',
    description:
      'A shoe rack, a seat and a side table in one iron frame. Sit down to put on your shoes, and keep your keys on the marble-look top.',
    highlights: ['Cushioned seat and backrest', 'Two small shelves and a full-width lower rack', 'Marble-look top for keys and bags'],
    specs: { Size: 'Made to your space', Frame: 'Iron rods, black finish', Top: 'Black marble look', Cushions: 'White (other colours on request)' },
  },
  {
    slug: 'pebble-pattern-iron-bed',
    name: 'Pebble Pattern Iron Bed',
    category: 'beds',
    price: 13980,
    payOnline: true,
    badge: 'Made to order',
    images: photos('pebble-bed', 5),
    imageNote: 'Pictures show the design. Your piece is made to order, so small details can differ.',
    description:
      'An iron bed with a cut-out pebble pattern in the headboard and footboard, set in a strong square frame.',
    highlights: ['Pebble pattern at both ends', 'Solid side rails and square legs', 'Plain black finish that suits any bedroom'],
    specs: {
      Size: 'Confirmed with you on call',
      Frame: 'Iron, black finish',
      Included: 'Bed frame only (mattress and bedding not included)',
    },
  },
  {
    slug: 'classic-iron-double-bed',
    name: 'Classic Iron Double Bed',
    category: 'beds',
    price: 18499,
    mrp: 22999,
    badge: 'Bestseller',
    images: img('bed'),
    description:
      'A sturdy double bed with a grille headboard and a reinforced base frame. Heavy-gauge steel that does not creak or wobble.',
    highlights: ['Heavy-gauge steel frame', 'Rust-resistant powder coat', 'Fits a standard 6 × 5 ft mattress'],
    specs: { Size: '78 × 60 in (6 × 5 ft)', 'Weight capacity': '300 kg', ...commonSpecs },
  },
  {
    slug: 'king-size-iron-bed',
    name: 'King Size Iron Bed',
    category: 'beds',
    price: 24999,
    mrp: 29999,
    badge: 'Made to order',
    images: img('bed'),
    description:
      'Spacious king size bed with a tall headboard and centre support legs for extra strength.',
    highlights: ['Centre support legs', 'Tall grille headboard', 'Fits a 6.5 × 6 ft mattress'],
    specs: { Size: '78 × 72 in (6.5 × 6 ft)', 'Weight capacity': '350 kg', ...commonSpecs },
  },
  {
    slug: 'single-iron-bed',
    name: 'Single Iron Bed',
    category: 'beds',
    price: 9999,
    mrp: 12499,
    badge: null,
    images: img('bed'),
    description: 'Compact single bed for kids rooms, hostels and guest rooms.',
    highlights: ['Space saving', 'Ideal for hostels & PGs', 'Bulk orders welcome'],
    specs: { Size: '78 × 36 in (6.5 × 3 ft)', 'Weight capacity': '150 kg', ...commonSpecs },
  },
  {
    slug: 'iron-bunk-bed',
    name: 'Iron Bunk Bed',
    category: 'beds',
    price: 21999,
    mrp: 26999,
    badge: 'New',
    images: img('bunkbed'),
    description: 'Two-tier bunk bed with a fixed ladder and full safety rail on the top bunk.',
    highlights: ['Safety rail on top bunk', 'Fixed ladder', 'Popular for hostels'],
    specs: { Size: '78 × 36 in, 66 in tall', 'Weight capacity': '150 kg per bunk', ...commonSpecs },
  },
  {
    slug: 'four-tier-shoe-rack',
    name: '4-Tier Shoe Rack',
    category: 'storage',
    price: 3499,
    mrp: 4499,
    badge: 'Bestseller',
    images: img('shoerack'),
    description: 'Open four-shelf shoe rack that holds 12–16 pairs. Slim enough for any entryway.',
    highlights: ['Holds 12–16 pairs', 'Airy open shelves', 'Slim footprint'],
    specs: { Size: '30 × 12 × 32 in', 'Weight capacity': '20 kg per shelf', ...commonSpecs },
  },
  {
    slug: 'five-shelf-bookshelf',
    name: '5-Shelf Iron Bookshelf',
    category: 'storage',
    price: 7999,
    mrp: 9999,
    badge: null,
    images: img('bookshelf'),
    description: 'Tall open bookshelf with five shelves for books, plants and display pieces.',
    highlights: ['Five sturdy shelves', 'X-brace back for stability', 'Wood or metal shelf tops'],
    specs: { Size: '32 × 12 × 72 in', 'Weight capacity': '25 kg per shelf', ...commonSpecs },
  },
  {
    slug: 'wall-mounted-shelf',
    name: 'Wall-Mounted Iron Shelf',
    category: 'storage',
    price: 1999,
    mrp: 2699,
    badge: null,
    images: img('wallshelf'),
    description: 'Minimal two-tier wall shelf. Comes with wall plugs and screws.',
    highlights: ['Two tiers', 'Wall fittings included', 'Kitchen, bath or living room'],
    specs: { Size: '24 × 8 × 18 in', 'Weight capacity': '10 kg per tier', ...commonSpecs },
  },
  {
    slug: 'iron-centre-table',
    name: 'Iron Centre Table',
    category: 'tables',
    price: 6499,
    mrp: 7999,
    badge: null,
    images: img('table'),
    description: 'Low centre table with a lower shelf for magazines and remotes.',
    highlights: ['Lower storage shelf', 'Wood or glass top options', 'Stable four-leg frame'],
    specs: { Size: '36 × 20 × 18 in', 'Weight capacity': '40 kg', ...commonSpecs },
  },
  {
    slug: 'four-seater-dining-table',
    name: '4-Seater Dining Table',
    category: 'tables',
    price: 16999,
    mrp: 19999,
    badge: 'Made to order',
    images: img('table'),
    description: 'Iron frame dining table for four. Top available in wood or stone finish.',
    highlights: ['Seats four', 'Choice of top', 'Custom sizes possible'],
    specs: { Size: '48 × 30 × 30 in', 'Weight capacity': '80 kg', ...commonSpecs },
  },
  {
    slug: 'iron-chair-set-of-two',
    name: 'Iron Chair (Set of 2)',
    category: 'seating',
    price: 5499,
    mrp: 6999,
    badge: null,
    images: img('chair'),
    description: 'Simple, strong chairs that pair with our dining and study tables.',
    highlights: ['Set of two', 'Stackable design', 'Cushion add-on available'],
    specs: { Size: '17 × 18 × 33 in', 'Weight capacity': '120 kg each', ...commonSpecs },
  },
  {
    slug: 'three-tier-plant-stand',
    name: '3-Tier Plant Stand',
    category: 'decor',
    price: 2499,
    mrp: 3199,
    badge: 'New',
    images: img('plantstand'),
    description: 'Step-style plant stand for balconies and living rooms. Holds 6 medium pots.',
    highlights: ['Holds 6 medium pots', 'Indoor & balcony use', 'Weather-resistant coat'],
    specs: { Size: '30 × 12 × 30 in', 'Weight capacity': '15 kg per tier', ...commonSpecs },
  },
];

// TODO: placeholder list until the client confirms the real industrial services.
// No price here means the site shows "Price on quote" and "Get a quote".
const industrial = [
  {
    slug: 'sheds-and-structures',
    name: 'Sheds and Structures',
    category: 'structures',
    images: ['/images/products/shed-1.svg'],
    description: 'Steel sheds and frames for factories, storage and parking.',
    highlights: ['Built to your drawing or measurements', 'Size and layout to suit your site'],
    specs: { Size: 'To your site', Material: 'Steel, chosen for the job', Price: 'Quoted per project' },
  },
  {
    slug: 'platforms-and-mezzanines',
    name: 'Platforms and Mezzanines',
    category: 'structures',
    images: ['/images/products/platform-1.svg'],
    description: 'Raised steel platforms that add storage or working space.',
    highlights: ['Built to your drawing or measurements', 'Railings and stairs can be added'],
    specs: { Size: 'To your site', Material: 'Steel, chosen for the job', Price: 'Quoted per project' },
  },
  {
    slug: 'staircases-and-railings',
    name: 'Staircases and Railings',
    category: 'access',
    images: ['/images/products/stair-1.svg'],
    description: 'Straight or turning steel staircases, with matching railings.',
    highlights: ['Built to your floor height', 'For indoor or outdoor use'],
    specs: { Size: 'To your floor height', Material: 'Steel, chosen for the job', Price: 'Quoted per project' },
  },
  {
    slug: 'gates-and-grills',
    name: 'Gates and Grills',
    category: 'gates',
    images: ['/images/products/gate-1.svg'],
    description: 'Main gates, window grills and safety grills in steel.',
    highlights: ['Made to your opening size', 'Choice of patterns'],
    specs: { Size: 'To your opening', Material: 'Steel, chosen for the job', Price: 'Quoted per project' },
  },
];

// Adds the crossed-out regular price and "Sale" tag while the sale is on (see `sale` in site.js).
const saleFields = (p) =>
  sale.on && p.price ? { mrp: Math.round((p.price * (1 + sale.markup)) / 10) * 10, badge: 'Sale' } : {};

export const products = [
  ...retail.map((p) => ({ ...p, ...saleFields(p), section: 'retail' })),
  ...industrial.map((p) => ({ ...p, section: 'industrial' })),
];

export const getProduct = (slug) => products.find((p) => p.slug === slug);
