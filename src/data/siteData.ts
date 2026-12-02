export interface NavItem {
  label: string;
  to: string;
  external?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  role?: string;
  route?: string;
  quote: string;
  rating?: number;
}

export interface RateRow {
  route: string;
  oneBhk: string;
  twoBhk: string;
  threeBhk: string;
  vehicle?: string;
}

export const SITE_CONTACT = {
  brandName: 'FatShe™',
  domain: 'sheetal.net',
  jioPhone: '8121951331',
  jioHref: 'tel:+918121951331',
  airtelPhone: '8097631623',
  airtelHref: 'tel:+918097631623',
  delhiHelpline: '9137674096',
  delhiHelplineHref: 'tel:+919137674096',
  whatsappHref: 'https://wa.me/918121951331?text=Hello%20FatShe%20Team%2C%20I%20would%20like%20a%20moving%20quote.',
  email: 'contact@sheetal.net',
  advertiseEmail: 'info@sheetal.net',
  address: 'FatShe™ Packers Movers, Plot No. 2, 2nd Floor, IFEM, Kapil Vihar, Delhi - 110034',
  timings: 'Monday to Saturday: 10:00 AM – 8:00 PM',
  sundayStatus: 'Sunday: Closed',
};

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Bangalore Movers', to: '/packers-and-movers-bangalore' },
  { label: 'Delhi NCR Movers', to: '/packers-movers-delhi' },
  { label: 'Mumbai Movers', to: '/packers-movers-mumbai' },
  { label: 'Advertise With Us', to: '/advertise-with-us' },
  { label: 'Contact Us', to: '/contact-us' },
];

export const PARTNER_LINK: NavItem = {
  label: 'Skywing Cargo (Since 1999) — Hyderabad',
  to: 'https://www.skywingcargopackers.in/packer-movers-hyderabad.php',
  external: true,
};

export const BANGALORE_INTERCITY_RATES: RateRow[] = [
  {
    route: 'Bangalore → Kolkata',
    oneBhk: '₹28,000 – ₹32,000',
    twoBhk: '₹60,000+',
    threeBhk: '₹90,000 – ₹1,10,000 (Dedicated)',
    vehicle: 'Hatchback ₹27,000 · Sedan ₹32,000 · SUV ₹35,000+',
  },
  {
    route: 'Bangalore → Mumbai',
    oneBhk: '₹25,000+',
    twoBhk: '₹45,000 (Dedicated Vehicle)',
    threeBhk: '₹55,000+',
    vehicle: 'Hatchback ₹17,000 · Sedan ₹20,000',
  },
  {
    route: 'Bangalore → Pune',
    oneBhk: '₹22,000+',
    twoBhk: '₹40,000+ (Dedicated Vehicle)',
    threeBhk: '₹50,000+',
    vehicle: 'Hatchback ₹15,000 · Sedan ₹18,000',
  },
  {
    route: 'Bangalore → Hyderabad / Delhi',
    oneBhk: 'On Request',
    twoBhk: 'On Request',
    threeBhk: 'On Request',
    vehicle: 'Custom vehicle & shared load quotes available',
  },
];

export const BANGALORE_LOCAL_RATES = [
  { size: '1 BHK (Up to 12 km)', range: '₹3,000 – ₹7,600' },
  { size: '2 BHK (Up to 12 km)', range: '₹4,000 – ₹8,000' },
];

export const BANGALORE_REVIEWS: ReviewItem[] = [
  {
    id: 'blr-sachin',
    author: 'Sachin Debu',
    role: 'Interior Designer',
    route: 'Bangalore → Hyderabad / Chennai / Pune / Gurugram',
    rating: 5,
    quote:
      'As an interior designer, I regularly coordinate high-end furniture and decor relocations across Bangalore, Hyderabad, Chennai, Pune, and Gurugram. FatShe™ listed movers handle fragile fixtures, custom cabinetry, and Smart TVs with exceptional care and reliable timelines.',
  },
  {
    id: 'blr-2',
    author: 'Ananya Krishnan',
    role: 'Product Manager, Whitefield',
    route: 'Local Bangalore Shifting',
    rating: 5,
    quote:
      'Booked a 15-minute WhatsApp video survey instead of waiting for multiple agents. The quote was transparent, the packing crew arrived on schedule, and our 65-inch Smart TV and leather sofa arrived dust-free and scratch-free.',
  },
  {
    id: 'blr-3',
    author: 'Rohan Deshmukh',
    role: 'Software Architect',
    route: 'Bangalore → Pune',
    rating: 5,
    quote:
      'Used a dedicated vehicle for our 2 BHK move from Indiranagar to Pune along with sedan transport. Everything was clearly inventoried and delivered within the promised window.',
  },
];

export const DELHI_AREAS = [
  'Dwarka Sectors 6, 7, 8, 9, 10, 12, 19, 22 & 23',
  'East Delhi & West Delhi',
  'North Delhi & South Delhi',
  'Delhi NCR (Noida, Gurugram, Faridabad, Ghaziabad)',
  'Intercity Routes: Delhi to Pune, Hyderabad & Bangalore',
];

export const DELHI_REVIEWS: ReviewItem[] = [
  {
    id: 'del-1',
    author: 'Surender Singh',
    role: 'IT Engineer',
    route: 'Delhi NCR Relocation',
    rating: 5,
    quote:
      'Found verified local packers quickly through FatShe™. The team packed my workstation and household goods with utmost care and delivered everything on time.',
  },
  {
    id: 'del-2',
    author: 'Manoj Bhatia',
    role: 'Wholesale Merchant',
    route: 'New Delhi',
    rating: 5,
    quote:
      'Transparent pricing and polite staff. They surveyed my inventory over WhatsApp, shared a clear checklist, and completed the move without hidden charges.',
  },
  {
    id: 'del-3',
    author: 'Gaurav Ambi',
    role: 'Businessman',
    route: 'Delhi NCR',
    rating: 5,
    quote:
      'Reliable coordination from pickup to unloading. Even heavy appliances from our upper floor were safely lowered and installed at the new address.',
  },
  {
    id: 'del-4',
    author: 'Ganesh Swamy Pillai',
    role: 'IT Corporate Trainer',
    route: 'Dwarka, New Delhi',
    rating: 5,
    quote:
      'As an IT corporate trainer with frequent travel, I needed a hassle-free move. The crew arrived promptly the next day and handled 100% of the packing and unpacking.',
  },
  {
    id: 'del-5',
    author: 'Sunil Khatri',
    role: 'Civil Contractor',
    route: 'South & West Delhi',
    rating: 5,
    quote:
      'Sturdy multi-layer cartons, bubble wrap for glassware, and punctual transport. Easily one of the smoothest home relocations we have experienced.',
  },
  {
    id: 'del-6',
    author: 'Mukul Yadav',
    role: 'Music Composer',
    route: 'New Delhi',
    rating: 5,
    quote:
      'Moving studio monitors and delicate audio gear is always stressful, but the assigned team used extra cushioning and delivered every instrument intact.',
  },
  {
    id: 'del-7',
    author: 'M. Srinivasan Reddy',
    role: 'Software Engineer',
    route: 'Delhi → Hyderabad',
    rating: 5,
    quote:
      'Great experience relocating from a high-rise apartment in Dwarka to Hyderabad. Clear communication throughout transit and safe delivery at our destination.',
  },
];

export const MUMBAI_FEATURES = [
  {
    title: 'Worldwide & Pan-India Reach',
    description:
      'Seamless door-to-door household and corporate relocation across Mumbai suburbs and major Indian cities including Delhi, Pune, Chennai, Kolkata, and Kerala.',
  },
  {
    title: 'Safety-First Multi-Layer Packing',
    description:
      'High-grade corrugated boxes, stretch film, and protective cushioning ensure furniture, kitchenware, and electronics arrive without damage.',
  },
  {
    title: 'Dedicated Vehicle Transportation',
    description:
      'Enclosed car carriers and scratch-free two-wheeler crating for safe intercity bike and car transport.',
  },
];

export const MUMBAI_REVIEWS: ReviewItem[] = [
  {
    id: 'mum-1',
    author: 'Client Review 1',
    route: 'Mumbai → Delhi',
    rating: 5,
    quote: 'Smooth household relocation from Mumbai to Delhi at an affordable rate with zero transit damage.',
  },
  {
    id: 'mum-2',
    author: 'Client Review 2',
    route: 'Mumbai → Pune',
    rating: 5,
    quote: 'Quick weekend shifting between Mumbai and Pune. The crew completed packing and loading in record time.',
  },
  {
    id: 'mum-3',
    author: 'Client Review 3',
    route: 'Mumbai → Chennai',
    rating: 5,
    quote: 'Booked via the online form and received an immediate callback with a fair estimate for our Chennai move.',
  },
  {
    id: 'mum-4',
    author: 'Client Review 4',
    route: 'Mumbai → Gujarat',
    rating: 5,
    quote: 'Competitive pricing compared to other quotes we gathered, and courteous staff throughout.',
  },
  {
    id: 'mum-5',
    author: 'Client Review 5',
    route: 'Mumbai → Thiruvananthapuram',
    rating: 5,
    quote: 'Long-distance move handled professionally. Every carton was labeled and accounted for upon arrival.',
  },
  {
    id: 'mum-6',
    author: 'Client Review 6',
    route: 'Pune → Noida',
    rating: 5,
    quote: 'Reliable intercity carrier tracking and careful handling of fragile items.',
  },
  {
    id: 'mum-7',
    author: 'Client Review 7',
    route: 'Agra → Mumbai',
    rating: 5,
    quote: 'After searching several directories, FatShe™ connected us with a team that delivered on time with zero hidden fees.',
  },
  {
    id: 'mum-8',
    author: 'Client Review 8',
    route: 'Mumbai → Patna',
    rating: 5,
    quote: 'Car and household goods arrived safely without a single scratch on any part.',
  },
  {
    id: 'mum-9',
    author: 'Client Review 9',
    route: 'Pune → Kerala',
    rating: 5,
    quote: 'Transparent billing and very reasonable charges for an interstate household move.',
  },
  {
    id: 'mum-10',
    author: 'Client Review 10',
    route: 'Mumbai → Kanpur',
    rating: 5,
    quote: 'Well-organized packing and timely delivery right to our doorstep in Kanpur.',
  },
  {
    id: 'mum-11',
    author: 'Client Review 11',
    route: 'Mumbai → Kolkata',
    rating: 5,
    quote: 'Excellent coordination for both our 2 BHK inventory and two-wheeler transport to Kolkata.',
  },
  {
    id: 'mum-12',
    author: 'Client Review 12',
    route: 'Andheri → Navi Mumbai',
    rating: 5,
    quote: 'Fast same-day local shifting within Mumbai with careful dismantling and reassembly of beds and wardrobes.',
  },
  {
    id: 'mum-13',
    author: 'Client Review 13',
    route: 'Bandra → Thane',
    rating: 5,
    quote: 'Punctual crew, clean truck, and zero breakage of crockery or glass tabletops.',
  },
  {
    id: 'mum-14',
    author: 'Client Review 14',
    route: 'Mumbai Corporate Office',
    rating: 5,
    quote: 'Handled our weekend office relocation smoothly so our team could resume work on Monday morning.',
  },
  {
    id: 'mum-15',
    author: 'Client Review 15',
    route: 'Mumbai → Bangalore',
    rating: 5,
    quote: 'Clear communication, verified partner, and great value for money.',
  },
];
