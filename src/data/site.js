// Business details used across the site. Update these with the real ones.
export const site = {
  name: 'Aman Engineers and Contractors',
  short: 'Aman Engineers',
  tagline: 'Iron and steel, built to your size',
  phone: '+91 87006 47072',
  email: 'khan61129@gmail.com',
  address: 'Near J K Dharam Kanta, Surajpur, Greater Noida, Gautam Buddha Nagar, Uttar Pradesh 201306',
  owner: 'Mohd Asif Nawab',
};

// Sale: MRP = selling price + markup, shown crossed out with a "Sale" tag and % off.
// The MRP must be the one the client declares on the label and invoice.
// After `ends`, pages show the MRP as plain text with no tag or discount. From 1 January 2027 a price cut
// may only be shown against the lowest price of the last 30 days (E-Commerce Rules 2020, rule 4(13)).
export const sale = { on: true, markup: 0.4, ends: '2027-01-01T00:00:00+05:30' };

// Razorpay: switch on after RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET are set in Netlify.
// Only products marked `payOnline: true` can be paid for online.
export const payments = { online: false };

// The two halves of the site. Same design; only the words and products change.
export const sections = {
  retail: {
    name: 'Retail',
    href: '/retail/',
    drawing: 'bed',
    choice: 'Beds, racks, shelves and tables for your home.',
    choiceCta: 'Shop furniture',
    title: 'Iron furniture, made to your size',
    lead: 'Beds, shoe racks, bookshelves and tables, welded and powder-coated in our own workshop.',
    listTitle: 'All furniture',
    whyTitle: 'Engineered, not just assembled',
    values: [
      ['Heavy-gauge steel', 'We use thicker pipes and welded joints, so our furniture stays rigid and quiet for years.'],
      ['Powder-coated finish', 'Rust-resistant powder coating in matte black as standard, with other colours on request.'],
      ['Custom sizes', 'Need a different size or design? We fabricate to your measurements in our own workshop.'],
    ],
    bandTitle: 'Have a design in mind?',
    bandText: 'Custom pieces and bulk orders for homes, hostels, hotels and offices.',
    quoteName: 'Custom / bulk furniture order',
    quoteImage: '/images/products/bookshelf-1.svg',
    categories: [
      { slug: 'beds', name: 'Beds', blurb: 'Single, double, king & bunk' },
      { slug: 'storage', name: 'Storage', blurb: 'Shoe racks, bookshelves, wall shelves' },
      { slug: 'tables', name: 'Tables', blurb: 'Centre & dining tables' },
      { slug: 'seating', name: 'Seating', blurb: 'Chairs & benches' },
      { slug: 'decor', name: 'Decor', blurb: 'Plant stands & more' },
    ],
  },
  // TODO: industrial categories and text are placeholders until the client confirms them.
  industrial: {
    name: 'Industrial',
    href: '/industrial/',
    drawing: 'shed',
    choice: 'Sheds, staircases, gates and platforms for your site.',
    choiceCta: 'See industrial work',
    title: 'Steel work, built to your drawing',
    lead: 'Sheds, staircases, gates and platforms for factories, builders and contractors.',
    listTitle: 'What we build',
    whyTitle: 'One workshop, start to finish',
    values: [
      ['Built to your drawing', 'Send a drawing, or just the measurements, and we quote from that.'],
      ['Our own workshop', 'Cutting, welding and finishing are done by our own team.'],
      ['One point of contact', 'Speak to us directly from the first quote to the finished work.'],
    ],
    bandTitle: 'Have a project to price?',
    bandText: 'Send your details and we will call you to discuss the drawing, site and schedule.',
    quoteName: 'Industrial project enquiry',
    quoteImage: '/images/products/shed-1.svg',
    categories: [
      { slug: 'structures', name: 'Structures', blurb: 'Sheds & platforms' },
      { slug: 'access', name: 'Stairs', blurb: 'Staircases & railings' },
      { slug: 'gates', name: 'Gates', blurb: 'Gates & grills' },
    ],
  },
};

export const formatPrice = (n) => '₹' + n.toLocaleString('en-IN');

// Products without a price are sold by quote.
export const priceText = (product) => (product.price ? formatPrice(product.price) : 'Price on quote');
export const savePercent = (product) =>
  product.price && product.mrp > product.price ? Math.round((1 - product.price / product.mrp) * 100) : 0;

// 600px copy of a photo, for cards, thumbnails and the order form.
export const smallImage = (src) => src.replace(/\.webp$/, '-600.webp');
