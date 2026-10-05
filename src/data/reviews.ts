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
    text: "Living in the US, finding authentic homemade Andhra pickles is nearly impossible. We ordered 15 kg parcel containing Boneless Chicken pickle, Royyala (Prawn) pickle, classic Avakaya, and Kaju Bobbattu. The air-tight certified courier packaging arrived in California in pristine condition with zero oil leakage. The aroma of freshly ground Guntur chillies and pure ghee took us right back to our grandmother's courtyard. Hats off to the dispatch desk!",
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
    avatarBg: "bg-amber-800",
    rating: 4.5,
    timeAgo: "4 months ago",
    event: "Daughter's Reception Banquet (1,200 Guests)",
    location: "Hyderabad Convention Center",
    headline: "Flavors were sensational; mobile team handled massive crowd seamlessly.",
    text: "Transported Kanaka Durga Caterers' specialized master cooking crew from Guntur to Hyderabad for our reception. The Guntur Dum Mutton Biryani and Jackfruit Biryani were both unbelievable—authentic spice, no artificial color, and tender meat. The dining hall was packed with 1,200 people, so during the 8:30 PM peak rush there was a 5-minute wait for table clearing, but their disciplined supervisor managed it admirably. Highly recommend for grand celebrations!",
    highlightedDishes: ["Guntur Dum Mutton Biryani", "Panasakaya Palav", "Mirchi Ka Salan"],
    helpfulCount: 34,
    isVerified: true,
  },
  {
    id: "rev-431",
    author: "K. Ramesh Chandra",
    authorInitials: "RC",
    avatarBg: "bg-teal-800",
    rating: 4.3,
    timeAgo: "5 months ago",
    event: "Corporate Annual Conclave (400 Delegates)",
    location: "Amaravati Capital Region",
    headline: "Punctual delivery, hot insulated food containers, rich culinary compliments.",
    text: "Hired for our 2-day business seminar in Amaravati. Delivering food on precise schedule to corporate delegates is tough, but they arrived 20 minutes prior to lunch with heavy insulated hot boxes. Flavors were rich and thoroughly enjoyed. For corporate conferences, you should mention mild spice in advance if North Indian guests are attending, as genuine Guntur chilli has an authentic spicy punch!",
    highlightedDishes: ["Ghee Sambar Rice", "Bendakaya Fry", "Avakaya Rice"],
    helpfulCount: 17,
    isVerified: true,
  },
  {
    id: "rev-401",
    author: "T. Srinivasa Reddy",
    authorInitials: "SR",
    avatarBg: "bg-orange-800",
    rating: 4.0,
    timeAgo: "6 months ago",
    event: "Family Shashtipoorthi (60th Birthday)",
    location: "Narasaraopet, Palnadu",
    headline: "Hearty traditional feast with honest portions and pure cow ghee.",
    text: "Good wholesome food prepared on-site. The aroma of boiling Guntur drumstick sambar and fresh ghee podulu was nostalgic. Honest billing as committed. My only observation is to ensure you book your dates at least 2 months in advance because they are heavily occupied during muhurtham seasons and almost couldn't take our booking.",
    highlightedDishes: ["Drumstick Guntur Sambar", "Kaju Bobbattu", "Roti Pachadi"],
    helpfulCount: 15,
    isVerified: true,
  },
];
