// ============================================================
//  SITE_CONFIG — The ONLY file you need to edit for content.
//  Replace images, text, menu items, branches, etc.
//  Zero component code changes needed.
// ============================================================

export const SITE_CONFIG = {
  brand: {
    name: 'Krushna Pure Veg',
    nameHighlight: 'Pure Veg',
    tagline: "Pune's Most Loved Pure Vegetarian Restaurant",
    ticker: [
      'Pure Vegetarian', '7 Branches Across Pune', 'North Indian',
      'South Indian', 'Thali Specials', 'Banquet & Catering',
      'Jain Friendly', '4.3 ★ Rating', '10,000+ Happy Families',
    ],
    marqueeItems: [
      'North Indian Thali', 'South Indian', 'Veg Biryani', 'Aamras Puri',
      'Sabudana Khichdi', 'Puran Poli', 'Modak', 'Jain Menu',
      'Banquet Hall', 'Catering Services',
    ],
  },

  hero: {
    eyebrow: 'Pure Vegetarian · Pune',
    titleLines: ["Pune's most", 'loved pure', 'veg restaurant'],
    titleEmIndex: 1,
    subtitle:
      'Authentic vegetarian cuisine crafted from timeless family recipes, served with modern warmth across 7 locations in Pune.',
    stats: [
      { num: 7,    suffix: '',  label: 'Branches'       },
      { num: 10000,suffix: '+', label: 'Happy Families' },
      { num: 4.3,  suffix: '★', label: 'Rating'         },
    ],
    images: {
      main: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900&q=80&auto=format&fit=crop',
      grid: [
        'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80&auto=format&fit=crop',
      ],
    },
    badge: { num: '10K+', label: 'Happy Families' },
  },

  story: {
    tag:         'Our Sacred Journey',
    title:       'Where tradition meets devotion',
    titleEm:     'devotion',
    established: 'Est. 2018',
    paragraphs: [
      'At Krushna Pure Veg we honour a living tradition: pure vegetarian cooking rooted in timeless recipes and modern hospitality. From humble family beginnings to seven welcoming branches across Pune, our mission has been to craft memorable meals that nourish body and soul.',
      'Recipes collected from our elders are honoured and refined — slow-cooked techniques and balanced spices that deliver honest, comforting flavours. We select seasonal, locally-sourced produce and rigorously maintain vegetarian-only kitchens.',
    ],
    mainImage:   'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80&auto=format&fit=crop',
    accentImage: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500&q=80&auto=format&fit=crop',
    branches: ['Wanwadi','Hadapsar','Kharadi','Undri','Vishrantwadi','Wakad','Navale Bridge'],
  },

  values: [
    {
      num: '01', tag: 'Our Promise',
      titleLines: ['Pure Veg,', 'Always Pure'],
      titleEmWord: 'Always Pure',
      body: 'Every ingredient, every utensil, every kitchen — 100% vegetarian. No cross-contamination. No compromise. Our purity pledge has been unbroken since day one.',
    },
    {
      num: '02', tag: 'Our Roots',
      titleLines: ['Recipes passed', 'through generations'],
      titleEmWord: 'through generations',
      body: "Our menu is a living archive — recipes collected from grandmothers across Maharashtra, Rajasthan, Gujarat and Tamil Nadu, honoured and refined for your table.",
    },
    {
      num: '03', tag: 'Our Sourcing',
      titleLines: ['Local farms,', 'honest produce'],
      titleEmWord: 'honest produce',
      body: "Seasonal vegetables from Pune's organic mandis, fresh dairy from Satara cooperatives, and spices directly from Wayanad. Short supply chains mean fresher food.",
    },
    {
      num: '04', tag: 'Our Spaces',
      titleLines: ['Designed for', 'family moments'],
      titleEmWord: 'family moments',
      body: 'From intimate lunches to grand banquets — our seven branches are crafted to host every occasion that matters. Because a meal is always more than just food.',
    },
  ],

  menu: {
    filters: ['All', 'Thali', 'Starters', 'Mains', 'South Indian', 'Desserts'],
    items: [
      { cat: 'thali',       name: 'Weekend Grand Thali',  desc: '40+ items — roti, rice, 4 sabzi, dal, dessert, papad, pickle. Unlimited refills.', price: '₹370', badge: 'Best Seller', type: 'veg',  image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80&auto=format&fit=crop' },
      { cat: 'thali',       name: 'Jain Special Thali',   desc: 'No root vegetables, no garlic-onion. Crafted with care for Jain dietary requirements.', price: '₹320', badge: 'Jain', type: 'jain', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80&auto=format&fit=crop' },
      { cat: 'starters',    name: 'Sabudana Khichdi',     desc: 'Light, fluffy, fragrant with roasted peanuts and green chilli. Fasting-friendly.', price: '₹140', badge: 'Veg', type: 'veg', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80&auto=format&fit=crop' },
      { cat: 'mains',       name: 'Aamras Puri',          desc: 'Sweet Alphonso mango pulp served with crisp, golden deep-fried puris. Seasonal special.', price: '₹180', badge: 'Seasonal', type: 'veg', image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=500&q=80&auto=format&fit=crop' },
      { cat: 'south-indian',name: 'Masala Dosa',          desc: 'Crisp golden dosa with spiced potato filling, sambar, coconut chutney.', price: '₹160', badge: 'Veg', type: 'veg', image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=500&q=80&auto=format&fit=crop' },
      { cat: 'desserts',    name: 'Puran Poli with Ghee', desc: 'Soft wheat flatbread stuffed with sweet chana-jaggery filling, served with pure cow ghee.', price: '₹120', badge: 'Veg', type: 'veg', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&q=80&auto=format&fit=crop' },
    ],
  },

  hscroll: [
    { tag: 'Starters',        titleLines: ['Sabudana','Khichdi'],    desc: 'Light, fluffy pearls of sago roasted with cumin, peanuts and a whisper of green chilli. A Maharashtrian classic, perfected over 400 batches.', price: '₹140', badge: 'Fasting Friendly', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=80&auto=format&fit=crop' },
    { tag: 'Weekend Special',  titleLines: ['Grand','Thali'],         desc: 'Forty-plus preparations on a single tray — roti, bhakri, rice, four sabzis, dal, dessert, papad and pickle. Unlimited refills. One price.', price: '₹370', badge: 'Best Seller',      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=80&auto=format&fit=crop' },
    { tag: 'Seasonal',         titleLines: ['Aamras','Puri'],         desc: 'Sun-ripened Alphonso mango pulp, cold and fragrant, served alongside crisp golden puris. Available only during mango season.', price: '₹180', badge: 'Seasonal',          image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=900&q=80&auto=format&fit=crop' },
    { tag: 'Desserts',         titleLines: ['Puran Poli','with Ghee'],desc: 'Soft wheat flatbread, stuffed with sweet chana-jaggery filling, served warm with a generous pour of pure cow ghee.', price: '₹120', badge: 'Traditional',        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=80&auto=format&fit=crop' },
  ],

  gallery: [
    { label: 'Wanwadi dining room', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=80&auto=format&fit=crop' },
    { label: 'Weekend thali',       image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80&auto=format&fit=crop' },
    { label: 'Family celebration',  image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80&auto=format&fit=crop' },
    { label: 'Fresh ingredients',   image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80&auto=format&fit=crop' },
    { label: 'Hadapsar interiors',  image: 'https://images.unsplash.com/photo-1550966871-3ed3cbe818b5?w=700&q=80&auto=format&fit=crop' },
    { label: 'Dessert spread',      image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500&q=80&auto=format&fit=crop' },
  ],

  ingredients: [
    { name: 'Alphonso Mango',    origin: 'Ratnagiri, Maharashtra', desc: 'The GI-tagged king of mangoes. We use it only in season, never from concentrate.',                                       image: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=400&q=80&auto=format&fit=crop' },
    { name: 'Wayanad Spices',    origin: 'Wayanad, Kerala',         desc: 'Cardamom, pepper and turmeric sourced directly from small-holder farms in the hills.',                                 image: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=400&q=80&auto=format&fit=crop' },
    { name: 'Satara Dairy',      origin: 'Satara, Maharashtra',     desc: "Cow's milk paneer and ghee from cooperative farms practising ethical, free-range methods.",                           image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400&q=80&auto=format&fit=crop' },
    { name: 'Sabudana Pearls',   origin: 'Salem, Tamil Nadu',       desc: 'Premium-grade tapioca pearls, hand-sorted for uniform size and clean starch content.',                               image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80&auto=format&fit=crop' },
    { name: 'Heritage Rice',     origin: 'Kolhapur, Maharashtra',   desc: 'Indrayani and Ambemohar varieties — fragrant, short-grain heirloom rice unique to the Sahyadri foothills.',         image: 'https://images.unsplash.com/photo-1536304993881-ff86e0c9e6b4?w=400&q=80&auto=format&fit=crop' },
    { name: 'Organic Vegetables',origin: 'Pune Organic Mandi',      desc: 'Sourced every morning from certified organic stalls. What you eat today was in the ground yesterday.',              image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400&q=80&auto=format&fit=crop' },
  ],

  testimonials: [
    { name: 'Amit Kale',    meta: 'Hadapsar · Google Review', initials: 'AK', quote: 'Thali overload! 35+ items including fresh-off-the-tava puran poli. ₹370 on weekends? An absolute steal. Staff remembered our allergies from the last visit.', stars: 5 },
    { name: 'Sneha Pawar',  meta: 'Kharadi · Zomato Review',  initials: 'SP', quote: 'Jain no-onion-no-garlic paradise. The sabudana khichdi was fluffier than clouds. They have a dedicated prayer corner before meals. Soul food alert!',         stars: 5 },
    { name: 'Rohan Shetty', meta: 'Wanwadi · Google Review',  initials: 'RS', quote: "Sunday family lunch jackpot! 42-item thali with steaming undhiyu and a live shrikhand station. ₹365 felt like ₹1000. Pune's best pure veg value.",             stars: 5 },
  ],

  reservation: {
    tag:  'Reserve Your Table',
    info: 'We recommend reserving in advance for weekends and festive occasions. For banquet or group bookings of 10+, our team will personally assist you.',
    hours: [
      { icon: '◷', key: 'Lunch',    val: '12:00 PM – 3:30 PM' },
      { icon: '◷', key: 'Dinner',   val: '7:00 PM – 11:00 PM' },
      { icon: '✦', key: 'All Days', val: 'Open 7 days a week'  },
    ],
    timeSlots:    ['12:00 PM','12:30 PM','1:00 PM','7:00 PM','7:30 PM','8:00 PM','8:30 PM','9:00 PM'],
    guestOptions: ['1 Guest','2 Guests','4 Guests','6 Guests','8 Guests','10+ (contact us)'],
  },

  contact: {
    rows: [
      { icon: '◉', key: 'Phone',              val: '+91 20 4567 8900'       },
      { icon: '✉', key: 'Email',              val: 'hello@krushnapureveg.com' },
      { icon: '✦', key: 'Catering & Banquet', val: '+91 98765 43210'        },
    ],
    branches: [
      { name: 'Wanwadi',       area: 'Central Pune'   },
      { name: 'Hadapsar',      area: 'East Pune'      },
      { name: 'Kharadi',       area: 'East Pune'      },
      { name: 'Undri',         area: 'South Pune'     },
      { name: 'Vishrantwadi',  area: 'North Pune'     },
      { name: 'Wakad',         area: 'Northwest Pune' },
      { name: 'Navale Bridge', area: 'South Pune'     },
    ],
    mapsUrl: 'https://maps.app.goo.gl/u9CSPKMporcwpdiNA',
  },

  footer: {
    about: "Pune's most loved pure vegetarian restaurant. Seven branches, one promise — honest, comforting food made with devotion.",
    columns: {
      'Quick Links': ['Menu', 'Reserve a Table', 'Branches', 'Banquet Hall', 'Catering'],
      'Cuisines':    ['North Indian', 'South Indian', 'Chinese Veg', 'Thali', 'Desserts'],
    },
  },
} as const