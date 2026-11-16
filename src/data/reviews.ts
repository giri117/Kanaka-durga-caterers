export interface GoogleReview {
  id: string;
  author: string;
  authorInitials: string;
  avatarBg: string;
  rating: number;
  timeAgo: string;
  event: string;
  location: string;
  headline: string;
  text: string;
  highlightedDishes: string[];
  helpfulCount: number;
  isVerified: boolean;
}

export const googleReviewsData: GoogleReview[] = [
  {
    id: "rev-501",
    author: "Rao Venkata Satyanarayana",
    authorInitials: "RS",
    avatarBg: "bg-amber-700",
    rating: 5.0,
    timeAgo: "2 weeks ago",
    event: "Grand Wedding (1,800 Guests)",
    location: "Guntur Kalyana Mandapam",
    headline: "Unmatched taste of authentic Andhra heritage food. Every guest praised the Panasakaya Palav!",
    text: "We booked Kanaka Durga Caterers for my son's wedding banquet in Guntur. From the muhurtham breakfast to the royal sit-down banana leaf dinner for 1,800 guests, everything was executed with perfection. The Panasakaya (Jackfruit) Palav and live hot Bobbattu with molten desi ghee were the absolute talk of the town. Mr. Parvateesam personally supervised the kitchen from 4 AM. Cleanliness, dignity of service boys, and pure ghee aroma made it feel like a home wedding. Truly the best caterer in Andhra Pradesh!",
    highlightedDishes: ["Panasakaya Palav", "Hot Kaju Bobbattu", "Guntur Sambar", "Live Jalebi"],
    helpfulCount: 42,
    isVerified: true,
  },
  {
    id: "rev-502",
    author: "Sowmya Kancharla",
    authorInitials: "SK",
    avatarBg: "bg-emerald-700",
    rating: 5.0,
    timeAgo: "1 month ago",
    event: "Worldwide Export Parcel",
    location: "San Jose, California, USA",
    headline: "International leak-proof packaging delivered Guntur Avakaya & Sweets intact to the USA!",
    text: "Living in the US, finding authentic homemade Andhra pickles is nearly impossible. We ordered a 15 kg parcel containing Boneless Chicken pickle, Royyala (Prawn) pickle, classic Avakaya, and Kaju Bobbattu. The air-tight certified courier packaging arrived in California in pristine condition with zero oil leakage. The aroma of freshly ground Guntur chillies and pure ghee took us right back to our grandmother's courtyard. Hats off to the dispatch desk!",
    highlightedDishes: ["Chicken Pickle", "Prawn Pickle", "Avakaya", "Bobbattu Sweet Parcel"],
    helpfulCount: 38,
    isVerified: true,
  },
  {
    id: "rev-503",
    author: "Dr. Murali Krishna Varma",
    authorInitials: "MK",
    avatarBg: "bg-blue-800",
    rating: 5.0,
    timeAgo: "2 months ago",
    event: "Gruhapravesam & Satyanarayana Puja",
    location: "Vijayawada",
    headline: "Pure satvik taste, 100% pure ghee, and transparent per-plate pricing.",
    text: "For our new housewarming, we needed strictly traditional satvik cooking with no compromises on hygiene. Mr. Parvateesam gave an honest, transparent per-plate quote with zero hidden charges. The stone-ground Gongura and Kandi Podi with pure churned cow ghee made guests eat with immense satisfaction. His team served 350 people in batches without any rush or mess.",
    highlightedDishes: ["Stone-Ground Gongura", "Kandi Podi with Ghee", "Colostrum Junnu"],
    helpfulCount: 29,
    isVerified: true,
  },
  {
    id: "rev-481",
    author: "Chilukuri Subrahmanyam",
    authorInitials: "CS",
    avatarBg: "bg-purple-800",
    rating: 4.8,
    timeAgo: "3 months ago",
    event: "Upanayanam & Voni Function",
    location: "Tenali / Guntur Rural",
    headline: "Traditional Vedic ceremonial food cooked with sanctity and extraordinary taste.",
    text: "Conducted my grandson's sacred Upanayanam ceremony. The priests and elderly relatives were extremely satisfied with the satvik preparation, authentic bellam jalebi, and velvety Konda Perugu (earthen curd). Taste was a solid 10/10. The only minor point was that guests requested extra helpings of the hot Junnu, which ran out slightly before the last row; Mr. Parvateesam quickly had fresh sweet trays served immediately.",
    highlightedDishes: ["Pure Colostrum Junnu", "Konda Perugu", "Bellam Jalebi"],
    helpfulCount: 21,
    isVerified: true,
  },
  {
    id: "rev-451",
    author: "Bhavani Shankar Prasad",
    authorInitials: "BP",
    avatarBg: "bg-teal-800",
    rating: 4.6,
    timeAgo: "4 months ago",
    event: "Reception & Non-Veg Gala (900 Guests)",
    location: "Hyderabad / Jubilee Hills",
    headline: "Authentic Guntur Dum Mutton Biryani & Chicken Fry won over Hyderabad guests.",
    text: "We brought Kanaka Durga Caterers from Guntur all the way to Hyderabad for our daughter's reception dinner because we wanted genuine home-ground spice flavors rather than commercial hotel gravy. Their mobile kitchen team arrived a day early, set up spotless live counters, and served tender Guntur Dum Mutton Biryani with gongura mutton and bone-free fry. Guests still ask for their contact number. Coordination with the hall team took 15 minutes longer at start, but dining service was flawless.",
    highlightedDishes: ["Guntur Dum Mutton Biryani", "Gongura Mutton", "Avakaya Palav"],
    helpfulCount: 19,
    isVerified: true,
  },
  {
    id: "rev-431",
    author: "Lakshmi Narayana Chintala",
    authorInitials: "LC",
    avatarBg: "bg-rose-800",
    rating: 4.3,
    timeAgo: "5 months ago",
    event: "Engagement Ceremony (400 Guests)",
    location: "Narasaraopet",
    headline: "Honest pricing and authentic home-style chutneys and rotis.",
    text: "Very satisfied with the overall quality and taste. The Avakaya Palav, Usirikaya Palav, and stone-ground Roti Pachallu were standout items that reminded everyone of traditional village weddings. Pricing was genuinely fair for a medium-class budget with zero surprise add-ons at final billing. A couple of welcome juice counters were slightly crowded during peak arrival, though hot dining service inside was smooth and well-staffed.",
    highlightedDishes: ["Avakaya Palav", "Usirikaya Palav", "Roti Pachallu"],
    helpfulCount: 14,
    isVerified: true,
  },
  {
    id: "rev-411",
    author: "Srinivasa Rao Maddali",
    authorInitials: "SM",
    avatarBg: "bg-indigo-800",
    rating: 4.1,
    timeAgo: "7 months ago",
    event: "Annadanam & Community Gathering (2,200 Guests)",
    location: "Paamuru / Prakasam",
    headline: "Punctual mega-scale execution with zero food wastage and pure ingredients.",
    text: "Managing food for over 2,200 attendees in continuous dining rows is no small task, and Mr. Parvateesam's crew delivered hot sambar, pulihora, and sweet pongal right on schedule without running short. Every batch tasted consistent from the first row to the last. Seating turnover could have been spaced slightly wider for elderly guests, which the team adjusted halfway through. Very dependable team for large gatherings.",
    highlightedDishes: ["Traditional Pelli Bhojanam", "Guntur Sambar", "Sweet Pongal"],
    helpfulCount: 11,
    isVerified: true,
  },
];
