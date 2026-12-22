// Homepage content, checked against the live site (https://www.urbantadkahk.com/) on 2026-12-22.
// See HOMEPAGE_CONTENT_INVENTORY.md for sources. Do not add copy here that the restaurant hasn't published.
import { MENU_CATEGORIES } from './menuData';

export const HERO = {
  eyebrow: 'Enjoy an unforgettable experience',
  positioning: 'Authentic Indian Restaurant in Hong Kong',
  mainImage: { src: '/assets/dishes/about-thali-feast.jpg', alt: 'Overhead view of an Indian thali with curries, rice, breads and chutneys' },
  secondImage: {
    src: '/assets/gallery/gallery-dining-guests.jpg',
    alt: 'Guests dining at Urban Tadka beneath the illuminated Urban Tadka sign',
  },
  // Restaurant film, encoded from assets/video/restaurant-montage.mov by scripts/encode-hero-video.sh.
  // The first matching source wins. The dining-room photograph shows until the film is playing.
  video: {
    poster: '/assets/interior/dining-room-hero.jpg',
    sources: [
      { src: '/assets/video/hero-portrait-720.mp4', media: '(max-width: 767px) and (orientation: portrait)' },
      { src: '/assets/video/hero-1920.mp4', media: '(min-width: 1400px)' },
      { src: '/assets/video/hero-1280.mp4' },
    ],
  },
};

export const INTRO = {
  eyebrow: 'Made with love',
  title: 'Taste the Difference',
  body:
    'Discover delicious Indian food at URBAN TADKA | 城市塔德卡, an authentic Indian restaurant in Hong Kong. Enjoy flavorful lunch, dinner, desserts, and more in a vibrant dining experience.',
  pullQuote: 'Authentic traditional recipes enhanced with modern elegance.',
  images: {
    team: { src: '/assets/interior/team-chefs.jpg', alt: 'The Urban Tadka chefs in front of the restaurant logo wall' },
    spread: { src: '/assets/food/foodgp1.jpg', alt: 'A table of Urban Tadka dishes: naan, palak paneer, curries and kebabs' },
  },
};

export const PROMISES = [
  {
    title: 'Fresh Ingredients',
    description: "Sourced daily from Hongkong's market & local organic farms.",
    icon: '/assets/icons/leaves.png',
    image: { src: '/assets/gallery/gallery-chilli-paneer.jpg', alt: 'Chilli Paneer with fresh peppers and spring onion' },
  },
  {
    title: 'Master Chefs',
    description: 'Crafted by culinary masters with over two decades of experience.',
    icon: '/assets/icons/master-chefs.png',
    image: { src: '/assets/interior/team-chefs.jpg', alt: 'Urban Tadka chefs' },
  },
  {
    title: 'Delicious Taste',
    description: 'Authentic traditional recipes enhanced with modern elegance.',
    icon: '/assets/icons/star.png',
    image: { src: '/assets/food/masala_45.jpg', alt: 'Murg Makhanwala finished with a cream swirl' },
  },
  {
    title: 'Good Hospitality',
    description: 'Delivered fresh in eco-friendly temperature sealed boxes.',
    icon: '/assets/icons/heart.png',
    image: { src: '/assets/interior/dining-room-hero.jpg', alt: 'The Urban Tadka dining room' },
  },
];

// Menu slider: names, descriptions and prices come from menuData.js (matches the live Menu page).
// Only the photo is chosen here, so each dish shows its own photograph.
const SLIDER_PICKS = {
  'chaat-corner': [
    ['pani-poori', '/assets/food/pani-poori.jpg'],
    ['aloo-tikki-chaat', '/assets/food/aloo-tikki-chaat.jpg'],
    ['palak-patte-ki-chaat', '/assets/food/palak-patte-ki-chaat.jpg'],
    ['dahi-poori', '/assets/food/chaat_closeup.jpg'],
    ['avocado-prawn-salad', '/assets/food/prawnsalad_closeup.jpg'],
  ],
  starters: [
    ['broccoli-cheese-tikki', '/assets/food/green_cutlet_candid.jpg'],
    ['chilli-paneer', '/assets/gallery/gallery-chilli-paneer.jpg'],
    ['traditional-indian-samosa', '/assets/food/traditional-indian-samosa.jpg'],
    ['pav-bhaji', '/assets/food/pav-bhaji.jpg'],
    ['falafel-hummus-pita', '/assets/food/falafel_closeup.jpg'],
  ],
  'main-course': [
    ['murg-makhanwala', '/assets/food/masala_45.jpg'],
    ['chicken-chettinad', '/assets/food/chettinaad_closeup.jpg'],
    ['mutton-rogan-josh', '/assets/food/lambcurry_45.jpg'],
    ['palak-paneer', '/assets/food/palakpaneer_closeup.jpg'],
    ['paneer-butter-masala', '/assets/food/paneermasala_closeup2.jpg'],
    ['chana-masala', '/assets/food/cholay_closeup.jpg'],
  ],
};

const ALL_ITEMS = MENU_CATEGORIES.flatMap((cat) => cat.items.map((item) => ({ ...item, categoryId: cat.id })));

export const MENU_TABS = [
  {
    id: 'chaat-corner',
    title: 'Chaat Corner',
    chinese: '街頭小吃',
    menuLink: '/menu?category=chaat-corner',
    description:
      "Delight in India's favourite street food, from crispy golgappas to tangy chaats and mouthwatering flavours.",
  },
  {
    id: 'starters',
    title: 'Starters',
    chinese: '前菜',
    menuLink: '/menu?category=starters',
    description: 'Crispy, flavourful bites and delicious appetizers to kick-start your meal.',
  },
  {
    id: 'main-course',
    title: 'Main Course',
    chinese: '主菜',
    menuLink: '/menu?category=non-veg-curries',
    description:
      'Savour authentic Indian curries, rich gravies, aromatic biryanis, and delicious dishes crafted to satisfy every craving.',
  },
].map((tab) => ({
  ...tab,
  items: SLIDER_PICKS[tab.id]
    .map(([id, image]) => {
      const item = ALL_ITEMS.find((i) => i.id === id);
      return item ? { ...item, image } : null;
    })
    .filter(Boolean),
}));

export const EXPERIENCE = {
  eyebrow: 'Enjoy an unforgettable experience',
  title: 'Celebrate life’s special moments',
  body:
    'Celebrate life’s special moments at Urban Tadka. Whether it’s a birthday, anniversary, engagement or a private get-together, our warm ambience, delicious food and attentive service create the perfect setting for an unforgettable experience.',
  catering:
    'Bring the authentic flavours of Urban Tadka to your special events. Our catering services are perfect for corporate events, weddings, family gatherings and more.',
  images: {
    wide: { src: '/assets/interior/dining-room-hero.jpg', alt: 'The Urban Tadka dining room, set for service' },
    guests: { src: '/assets/gallery/gallery-dining-guests.jpg', alt: 'Guests dining at Urban Tadka' },
    street: { src: '/assets/outside/outside-storefront.jpg', alt: 'The Urban Tadka windows on Austin Road, Tsim Sha Tsui' },
  },
};

export const GALLERY = [
  { src: '/assets/gallery/gallery-rasmalai.jpg', title: 'Rasmalai', caption: 'Rasmalai with saffron, pistachio and rose petals' },
  { src: '/assets/food/lambchop_closeup.jpg', title: 'Lamb Chop', caption: 'Lamb chops from the tandoor' },
  { src: '/assets/gallery/gallery-dining-guests.jpg', title: 'The dining room', caption: 'An evening at Urban Tadka' },
  { src: '/assets/gallery/gallery-chilli-paneer.jpg', title: 'Chilli Paneer', caption: 'Chilli Paneer with peppers and onions' },
  { src: '/assets/food/biriyani_closeup.jpg', title: 'Biryani', caption: 'Biryani served in a brass handi' },
  { src: '/assets/outside/outside-signage.jpg', title: 'Austin Road', caption: 'Find us on the first floor, 140-142 Austin Road' },
  { src: '/assets/gallery/gallery-kulfi.jpg', title: 'Kulfi', caption: 'Kulfi with pistachio and almond' },
  { src: '/assets/food/platter_closeup.jpg', title: 'Tandoori Platter', caption: 'Tandoori platter with mint chutney' },
];

export const STORIES = {
  eyebrow: 'Articles & stories',
  title: 'Blogs',
  intro:
    'Discover the rich flavours of Indian cuisine, seasonal menu specials, traditional spice blends, and the culinary stories behind every dish at Urban Tadka.',
  items: [
    {
      title: 'Discover the Rich Flavours of Authentic Indian Food in Hong Kong',
      lead: 'Indian cuisine is loved around the world for its rich flavours…',
      image: { src: '/assets/dishes/story-authentic-flavours.jpg', alt: 'Indian curries, breads and rice served together' },
    },
    {
      title: '10 Must-Try Indian Dishes for Every Food Lover',
      lead: 'Indian cuisine is a celebration of taste, colour, aroma and tradition…',
      image: { src: '/assets/dishes/story-must-try-dishes.jpg', alt: 'A spread of Indian dishes on a wooden table' },
    },
    {
      title: 'Indian Vegetarian Food: Delicious Dishes You Need to Try',
      lead: 'Indian vegetarian cuisine is famous for its incredible variety, vibrant colours and rich flavours.',
      image: { src: '/assets/dishes/story-vegetarian-feast.jpg', alt: 'A vegetarian thali with curries, rice and naan' },
    },
  ],
};

// Verbatim from the live homepage. The live site shows no star ratings, so none are shown here.
export const TESTIMONIALS = [
  {
    author: 'Tobey M.',
    quote:
      'Amazing Indian food with rich flavours and fresh ingredients. The Paneer Tikka and Dal Makhani were delicious, and the naan was soft and freshly prepared. The restaurant has a warm atmosphere and friendly staff. Highly recommended for Indian food lovers in Hong Kong!',
  },
  {
    author: 'Sarah',
    quote:
      'A lovely place for Indian cuisine! The menu offers a good variety of vegetarian and non-vegetarian dishes. We enjoyed the Chilli Paneer and finished our meal with delicious Rasmalai. The ambience was cosy, and the overall experience was excellent. Would love to visit again!',
  },
  {
    author: 'Peter',
    quote:
      'Had a wonderful dining experience at Urban Tadka. The food was flavourful, the presentation was beautiful, and the service was welcoming. We especially enjoyed the Butter Chicken and Chicken Biryani. A great place to enjoy authentic Indian flavours with family and friends.',
  },
];

export const RESERVATION_IMAGE = {
  src: '/assets/dishes/category-main-course.jpg',
  alt: 'Curries, rice and naan served on a brass thali',
};

export const WHATSAPP_BOOKING_TEXT = 'Hello Urban Tadka Hong Kong, I would like to book a table.';
