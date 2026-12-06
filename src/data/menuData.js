/**
 * CLUB O7 CAFE — Editable Demo Menu Data
 * --------------------------------------------------------------------------
 * IMPORTANT NOTICE FOR DEMO & OWNER REVIEW:
 * Actual menu items and prices were not supplied in the brief.
 * Every dish name, description, and price below is a DEMO PLACEHOLDER
 * created strictly to demonstrate layout and functionality.
 * The café owner can edit, replace, add, or remove items directly in the
 * Owner Edit Mode on the website (persisted in localStorage) or in this file.
 */

export const MENU_CATEGORIES = [
  { id: 'all', label: 'All Categories' },
  { id: 'Coffee & Beverages', label: 'Coffee & Beverages' },
  { id: 'Mocktails & Refreshers', label: 'Mocktails & Refreshers' },
  { id: 'Burgers & Sandwiches', label: 'Burgers & Sandwiches' },
  { id: 'Street Food & Chaat', label: 'Street Food & Chaat' },
  { id: 'Snacks & Starters', label: 'Snacks & Starters' },
  { id: 'Main Course', label: 'Main Course' },
  { id: 'Desserts', label: 'Desserts' },
]

export const DEFAULT_DEMO_MENU = [
  // 1. Coffee & Beverages
  {
    id: 'demo-coffee-1',
    category: 'Coffee & Beverages',
    name: 'Signature Hazelnut Cold Coffee',
    description: 'Chilled espresso blended with creamy milk, roasted hazelnut syrup, and cocoa dust.',
    price: 120,
    image: '/images/menu/coffee-beverages.png',
    isPopular: true,
    isVeg: true,
  },
  {
    id: 'demo-coffee-2',
    category: 'Coffee & Beverages',
    name: 'Classic Café Frappe',
    description: 'Thick ice-blended coffee topped with whipped cream and chocolate drizzle.',
    price: 110,
    image: '/images/menu/coffee-beverages.png',
    isPopular: false,
    isVeg: true,
  },
  {
    id: 'demo-coffee-3',
    category: 'Coffee & Beverages',
    name: 'Hot Caramel Cappuccino',
    description: 'Velvety steamed milk, rich espresso shot, and toasted caramel swirl.',
    price: 95,
    image: '/images/menu/coffee-beverages.png',
    isPopular: false,
    isVeg: true,
  },

  // 2. Mocktails & Refreshers
  {
    id: 'demo-mocktail-1',
    category: 'Mocktails & Refreshers',
    name: 'Powai Naka Mint Berry Cooler',
    description: 'Crushed berries, fresh garden mint, zesty lime, and sparkling fizz over crushed ice.',
    price: 130,
    image: '/images/menu/mocktails-refreshers.png',
    isPopular: true,
    isVeg: true,
  },
  {
    id: 'demo-mocktail-2',
    category: 'Mocktails & Refreshers',
    name: 'Burnt-Orange Citrus Sparkler',
    description: 'Tangy blood-orange reduction shaken with spiced citrus and soda.',
    price: 125,
    image: '/images/menu/mocktails-refreshers.png',
    isPopular: false,
    isVeg: true,
  },
  {
    id: 'demo-mocktail-3',
    category: 'Mocktails & Refreshers',
    name: 'Classic Virgin Mojito',
    description: 'Muddled fresh mint leaves, lime wedges, sugar syrup, and chilled soda.',
    price: 99,
    image: '/images/menu/mocktails-refreshers.png',
    isPopular: false,
    isVeg: true,
  },

  // 3. Burgers & Sandwiches
  {
    id: 'demo-burger-1',
    category: 'Burgers & Sandwiches',
    name: 'Crispy Herb Paneer Burger',
    description: 'Golden spiced paneer patty, melted cheddar, crisp lettuce, and house garlic mayo.',
    price: 149,
    image: '/images/menu/burgers-sandwiches.png',
    isPopular: true,
    isVeg: true,
  },
  {
    id: 'demo-burger-2',
    category: 'Burgers & Sandwiches',
    name: 'Bombay Masala Club Sandwich',
    description: 'Triple-layered toasted sandwich packed with spiced potato, veggies, chutney, and cheese.',
    price: 135,
    image: '/images/menu/burgers-sandwiches.png',
    isPopular: false,
    isVeg: true,
  },
  {
    id: 'demo-burger-3',
    category: 'Burgers & Sandwiches',
    name: 'Smoky Peri-Peri Crunch Burger',
    description: 'Crunchy veg patty tossed in house peri-peri glaze with slaw on a toasted bun.',
    price: 139,
    image: '/images/menu/burgers-sandwiches.png',
    isPopular: false,
    isVeg: true,
  },

  // 4. Street Food & Chaat
  {
    id: 'demo-chaat-1',
    category: 'Street Food & Chaat',
    name: 'Rajpath Street-Style Sev Puri',
    description: 'Crisp papdi loaded with spiced potatoes, tangy tamarind-mint chutneys, and fine sev.',
    price: 85,
    image: '/images/menu/street-food-chaat.png',
    isPopular: true,
    isVeg: true,
  },
  {
    id: 'demo-chaat-2',
    category: 'Street Food & Chaat',
    name: 'Cheesy Chutney Chaat Toast',
    description: 'Street-favourite buttered toast layered with green chutney, chaat masala, and melted cheese.',
    price: 95,
    image: '/images/menu/street-food-chaat.png',
    isPopular: false,
    isVeg: true,
  },

  // 5. Snacks & Starters
  {
    id: 'demo-snack-1',
    category: 'Snacks & Starters',
    name: 'Loaded Peri-Peri Fries',
    description: 'Crisp golden fries dusted with fiery peri-peri seasoning and served with garlic dip.',
    price: 110,
    image: '/images/menu/snacks-starters.png',
    isPopular: true,
    isVeg: true,
  },
  {
    id: 'demo-snack-2',
    category: 'Snacks & Starters',
    name: 'Cheesy Pull-Apart Garlic Bread',
    description: 'Herb-buttered artisan slices baked golden with mozzarella and oregano.',
    price: 120,
    image: '/images/menu/snacks-starters.png',
    isPopular: false,
    isVeg: true,
  },

  // 6. Main Course
  {
    id: 'demo-main-1',
    category: 'Main Course',
    name: 'Creamy Pink-Sauce Penne',
    description: 'Al dente penne tossed in a rich tomato-cream basil sauce with olives and garlic toast.',
    price: 199,
    image: '/images/menu/main-course.png',
    isPopular: true,
    isVeg: true,
  },
  {
    id: 'demo-main-2',
    category: 'Main Course',
    name: 'Herb Butter Rice & Paneer Bowl',
    description: 'Fragrant herbed rice paired with smoky tandoori-spiced paneer and creamy pepper sauce.',
    price: 215,
    image: '/images/menu/main-course.png',
    isPopular: false,
    isVeg: true,
  },

  // 7. Desserts
  {
    id: 'demo-dessert-1',
    category: 'Desserts',
    name: 'Warm Fudge Brownie & Vanilla Scoop',
    description: 'Gooey dark-chocolate brownie served warm with chilled vanilla ice cream and fudge drizzle.',
    price: 145,
    image: '/images/menu/desserts.png',
    isPopular: true,
    isVeg: true,
  },
  {
    id: 'demo-dessert-2',
    category: 'Desserts',
    name: 'Choco-Hazelnut Waffle Bite',
    description: 'Crisp warm waffle quarters finished with hazelnut spread and roasted nuts.',
    price: 135,
    image: '/images/menu/desserts.png',
    isPopular: false,
    isVeg: true,
  },
]
