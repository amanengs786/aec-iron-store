// Business details used across the site. Update these with the real ones.
export const site = {
  name: 'Aman Engineers and Contractors',
  short: 'AEC',
  tagline: 'Iron furniture, built to last',
  phone: '+91 87006 47072',
  email: 'khan61129@gmail.com',
  address: 'Workshop address, City, State',
};

export const categories = [
  { slug: 'beds', name: 'Beds', blurb: 'Single, double, king & bunk' },
  { slug: 'storage', name: 'Storage', blurb: 'Shoe racks, bookshelves, wall shelves' },
  { slug: 'tables', name: 'Tables', blurb: 'Centre & dining tables' },
  { slug: 'seating', name: 'Seating', blurb: 'Chairs & benches' },
  { slug: 'decor', name: 'Decor', blurb: 'Plant stands & more' },
];

export const formatPrice = (n) => '₹' + n.toLocaleString('en-IN');
