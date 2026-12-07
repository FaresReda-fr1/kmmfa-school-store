// data.js - the catalogue for the static KMMFA store.
// Same 12 products, prices, discounts and images as the PHP + MySQL version.
// Everything here is plain data so the reviewer can read it at a glance.

const CATEGORIES = [
  { id: 1, name: 'Notebooks' },
  { id: 2, name: 'Pens & Pencils' },
  { id: 3, name: 'Bags' },
  { id: 4, name: 'Clothes' },
  { id: 5, name: 'Art & Craft' },
  { id: 6, name: 'Lunch & Drink' },
  { id: 7, name: 'Tech & Calculators' }
];

// The categories shown in the top navigation, in order.
const NAV_CATEGORY_NAMES = ['Notebooks', 'Pens & Pencils', 'Bags', 'Clothes', 'Art & Craft'];

const SEED_PRODUCTS = [
  {
    id: 1,
    categoryId: 1,
    name: 'Aero Notebook A5',
    tagline: 'Thin. Light. Every page.',
    description: 'A5 hardcover notebook with 160 pages of 90gsm paper that does not bleed through. Lies flat when open, so it is comfortable to write in for a whole lesson.',
    price: 249,
    discount: 0,
    stock: 40,
    image: 'assets/images/p-notebook.jpg',
    featured: true
  },
  {
    id: 2,
    categoryId: 2,
    name: 'Gel Pen Set (6)',
    tagline: 'Six colours. One smooth line.',
    description: 'Six gel pens in navy, sage, sand, blush, graphite and cream. 0.5mm tip, quick-dry ink, and a clip that survives a school bag.',
    price: 189,
    discount: 15,
    stock: 60,
    image: 'assets/images/p-pens.jpg',
    featured: true
  },
  {
    id: 3,
    categoryId: 2,
    name: 'Graphite Pencil Set (12)',
    tagline: 'Sharp. Dark. Steady.',
    description: 'Twelve graphite pencils from 2H to 8B in a metal case. Cedar wood sharpens cleanly, so the tip holds through a full page.',
    price: 129,
    discount: 0,
    stock: 80,
    image: 'assets/images/p-pencils.jpg',
    featured: false
  },
  {
    id: 4,
    categoryId: 2,
    name: 'Canvas Pencil Case',
    tagline: 'Everything in its place.',
    description: 'Sage canvas pencil case with a metal zip and a flat base so it stands up on the desk. Holds around 30 pens and a sharpener.',
    price: 199,
    discount: 10,
    stock: 35,
    image: 'assets/images/p-pencilcase.jpg',
    featured: false
  },
  {
    id: 5,
    categoryId: 3,
    name: 'Everyday Backpack 22L',
    tagline: 'Carries everything. Weighs next to nothing.',
    description: '22-litre school backpack in water-resistant navy canvas. Padded laptop sleeve, two side pockets and a reinforced base for the books that weigh the most.',
    price: 1299,
    discount: 15,
    stock: 18,
    image: 'assets/images/p-backpack.jpg',
    featured: true
  },
  {
    id: 6,
    categoryId: 4,
    name: 'School Polo Shirt',
    tagline: 'Soft cotton. All year.',
    description: 'White cotton polo with a navy collar and a two-button placket. Pre-shrunk, so it keeps its shape wash after wash.',
    price: 449,
    discount: 0,
    stock: 50,
    image: 'assets/images/p-polo.jpg',
    featured: false
  },
  {
    id: 7,
    categoryId: 4,
    name: 'School Crewneck Sweater',
    tagline: 'Warm without the weight.',
    description: 'Navy crewneck sweater in a cotton blend that does not itch. Ribbed cuffs and hem, cut to sit over a polo shirt.',
    price: 599,
    discount: 10,
    stock: 30,
    image: 'assets/images/p-sweater.jpg',
    featured: false
  },
  {
    id: 8,
    categoryId: 5,
    name: 'Colour Tin 24',
    tagline: 'Every colour you need.',
    description: 'Twenty-four coloured pencils in a metal tin, arranged in order so you can find the shade you want without hunting. Soft core, strong pigment.',
    price: 349,
    discount: 20,
    stock: 22,
    image: 'assets/images/p-artset.jpg',
    featured: true
  },
  {
    id: 9,
    categoryId: 7,
    name: 'Scientific Calculator',
    tagline: 'Every function. One screen.',
    description: 'Scientific calculator with a two-line display, 240 functions and a slide-on cover. Runs on solar and battery, so it never dies mid-exam.',
    price: 549,
    discount: 0,
    stock: 26,
    image: 'assets/images/p-calculator.jpg',
    featured: false
  },
  {
    id: 10,
    categoryId: 6,
    name: 'Insulated Bottle 600 ml',
    tagline: 'Cold water, all day.',
    description: 'Double-wall stainless steel bottle that keeps water cold for 24 hours. Matte finish, leak-proof cap, fits a side pocket.',
    price: 279,
    discount: 0,
    stock: 45,
    image: 'assets/images/p-bottle.jpg',
    featured: false
  },
  {
    id: 11,
    categoryId: 6,
    name: 'Insulated Lunch Box',
    tagline: 'Lunch, still warm at noon.',
    description: 'Sand-beige insulated lunch box with a soft handle and a removable divider. Wipe-clean lining, fits a sandwich box and a flask.',
    price: 329,
    discount: 10,
    stock: 20,
    image: 'assets/images/p-lunchbox.jpg',
    featured: false
  },
  {
    id: 12,
    categoryId: 5,
    name: 'Geometry Set',
    tagline: 'Draw it exactly.',
    description: 'Metal compass, protractor, two set squares and a 30cm ruler in one case. The compass holds its radius, so circles close properly.',
    price: 149,
    discount: 0,
    stock: 55,
    image: 'assets/images/p-geometry.jpg',
    featured: false
  }
];

// No accounts are shipped, so nothing starts with a known password. The first
// account registered in a browser becomes the admin (see Shop.register).
const SEED_USERS = [];
