export interface SpecialityItem {
  id: string;
  name: string;
  teluguName?: string;
  badge: string;
  tag: string;
  description: string;
  isVeg: boolean;
  image?: string;
}

export interface SpecialityCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SpecialityItem[];
}

export const signatureSpecialities: SpecialityCategory[] = [
  {
    id: "palavs-biryani",
    title: "Specialty Palavs & Dum Biryanis",
    subtitle: "Slow-Cooked with Pure Desi Ghee",
    items: [
      {
        id: "panasakaya-palav",
        name: "Panasakaya Palav",
        teluguName: "పనసకాయ పలావ్",
        badge: "Famous Signature",
        tag: "Special Guntur Recipe",
        description: "Tender raw jackfruit chunks marinated in hand-ground spices and dum-cooked with aged basmati rice. The ultimate vegetarian crown jewel of Telugu wedding feasts.",
        isVeg: true,
      },
      {
        id: "avakaya-usirikaya-palav",
        name: "Avakaya & Usirikaya Palav",
        teluguName: "ఆవకాయ & ఉసిరికాయ పలావ్",
        badge: "Andhra Traditional",
        tag: "Tangy & Aromatic",
        description: "A unique heritage recipe blending zesty mango avakaya oil with aromatic spiced rice, complemented by wild amla (usirikaya) aromatic pulao.",
        isVeg: true,
      },
      {
        id: "guntur-mutton-biryani",
        name: "Guntur Dum Mutton Biryani",
        teluguName: "గుంటూరు దమ్ మటన్ బిర్యానీ",
        badge: "Grand Feast Hero",
        tag: "Traditional Seeraga Samba / Basmati",
        description: "Succulent farm-sourced meat marinated overnight in fresh mint, curd, hand-pounded spices, and sealed under dough crust with royal saffron strands.",
        isVeg: false,
      },
      {
        id: "coastal-prawns-biryani",
        name: "Coastal Prawns Biryani (Royyalu)",
        teluguName: "రొయ్యల బిర్యానీ",
        badge: "Coastal Delicacy",
        tag: "Fresh Catch Preparation",
        description: "Fresh ocean prawns tossed in caramelized shallots, green chillies, and coastal coconut-pepper masala layered with long-grain pulao.",
        isVeg: false,
      },
      {
        id: "traditional-chicken-dum-biryani",
        name: "Traditional Chicken Dum Biryani",
        teluguName: "సంప్రదాయ చికెన్ దమ్ బిర్యానీ",
        badge: "Evergreen Classic",
        tag: "Served with Mirchi Ka Salan & Raita",
        description: "Tender country or broiler chicken gently slow-steamed on low coal flames with real Guntur spices, fried onions, and pure desi ghee.",
        isVeg: false,
      },
      {
        id: "chinthapandu-pulihora",
        name: "Chinthapandu Pulihora & Dhadhojanam",
        teluguName: "చింతపండు పులిహోర & దద్దోజనం",
        badge: "Divine Prasadam",
        tag: "Auspicious Pujas & Weddings",
        description: "Thick aged tamarind pulp simmered with sesame oil, green chillies, and roasted peanuts, paired with creamy temple-style tempered curd rice.",
        isVeg: true,
      },
    ],
  },
  {
    id: "sweets-desserts",
    title: "Signature Sweets & Desserts",
    subtitle: "Prepared Fresh with Pure Cow Ghee & Natural Sweeteners",
    items: [
      {
        id: "colostrum-junnu",
        name: "Pure Colostrum Junnu",
        teluguName: "స్వచ్ఛమైన జున్ను",
        badge: "Client Favorite",
        tag: "Fresh Cow Milk & Pepper",
        description: "Prepared exclusively with genuine, fresh cow colostrum milk, crushed Tellacheruvu black pepper, and pure jaggery. Silky, melt-in-mouth texture with authentic nostalgic sweetness.",
        isVeg: true,
      },
      {
        id: "kaju-bobbattu",
        name: "Melt-In-Mouth Kaju Bobbattu",
        teluguName: "కాజు బొబ్బట్లు (లైవ్ తవా)",
        badge: "Fresh on Tava",
        tag: "Organic Jaggery & Cashew",
        description: "Paper-thin sweet flatbread stuffed with rich cashew (kaju) and organic jaggery puran, griddled live with hot pouring ghee right in front of your guests.",
        isVeg: true,
      },
      {
        id: "poornam-boorelu",
        name: "Poornam Boorelu & Bellam Jalebi",
        teluguName: "పూర్ణం బూరెలు & బెల్లం జిలేబి",
        badge: "Traditional",
        tag: "Live Counter Hot Serving",
        description: "Golden fried chana dal and jaggery dumplings paired with crunchy hot jaggery-soaked jalebis prepared on live counters.",
        isVeg: true,
      },
    ],
  },
  {
    id: "pelli-bhojanam",
    title: "Pelli Bhojanam & Stone-Ground Podulu",
    subtitle: "The Timeless Telugu Sit-Down Feast Experience",
    items: [
      {
        id: "palleturu-bhojanam",
        name: "Palleturu & Pelli Bhojanam",
        teluguName: "పల్లెటూరు & పెళ్లి భోజనం",
        badge: "Banana Leaf",
        tag: "Authentic Full Feast",
        description: "The soul of Andhra dining: Steaming hot Sona Masoori, aromatic Guntur Sambar simmered with whole drumsticks, bendakaya fry, and fresh avakaya.",
        isVeg: true,
      },
      {
        id: "stone-ground-pachallu",
        name: "Authentic Stone-Ground Roti Pachallu & Karapodulu",
        teluguName: "రోటి పచ్చళ్ళు & కారప్పొడులు",
        badge: "Original Taste",
        tag: "Gongura & Kandi Podi",
        description: "Traditional Gongura pachadi, tomato-mirchi pachadi, beerakaya tokku, accompanied by spicy Kandi Podi, Nalla Karam, and Karivepaku Podi.",
        isVeg: true,
      },
      {
        id: "konda-perugu",
        name: "Konda Perugu (Thick Earthen Curd)",
        teluguName: "కొండ పెరుగు (కుండ పెరుగు)",
        badge: "Pot Set",
        tag: "Velvety Whole Buffalo Curd",
        description: "Pure whole-fat buffalo curd cultured in clay pots for velvety, thick, non-sour creaminess that finishes your royal feast on the sweetest note.",
        isVeg: true,
      },
    ],
  },
];

export const occasionsList = [
  {
    id: "marriages",
    title: "Grand Marriages & Reception Banquets",
    teluguTitle: "ఘనమైన పెళ్లిళ్లు & రిసెప్షన్ విందులు",
    desc: "Complete ceremonial breakfast, royal muhurtham lunch on banana leaves, live counter evening snacks, and multi-cuisine reception feasts.",
    guests: "200 to 10,000+ Guests",
    icon: "HeartHandshake",
  },
  {
    id: "gruhapravesam",
    title: "Gruhapravesam & Housewarming Pujas",
    teluguTitle: "గృహప్రవేశం & వాస్తు పూజలు",
    desc: "Auspicious morning tiffins, satyanarayana vratam prasadam, and traditional sit-down panti bhojanam with aromatic ghee.",
    guests: "50 to 1,000 Guests",
    icon: "Home",
  },
  {
    id: "sreemantham",
    title: "Sreemantham & Cradle Ceremonies",
    teluguTitle: "శ్రీమంతం & బారసాల వేడుకలు",
    desc: "Delicate and nourishing dishes prepared with special care, 5 types of traditional rice varieties, and pure colostrum junnu.",
    guests: "50 to 500 Guests",
    icon: "Baby",
  },
  {
    id: "upanayanam",
    title: "Upanayanam & Voni / Dhoti Functions",
    teluguTitle: "ఉపనయనం & ధోతీ / లంగాఓణి వేడుకలు",
    desc: "Vedic ceremony compliant satvik cooking, pure ghee traditional delicacies, and ceremonial sweet boxes.",
    guests: "100 to 800 Guests",
    icon: "Sparkles",
  },
  {
    id: "annadanam",
    title: "Annadanam & Sacred Mahotsavams",
    teluguTitle: "అన్నదానం & తీర్థ మహోత్సవాలు",
    desc: "High-capacity continuous cooking with unblemished cleanliness for temple festivals, trusts, and community seva gatherings.",
    guests: "500 to 25,000+ Guests",
    icon: "Utensils",
  },
  {
    id: "corporate",
    title: "Corporate Conclaves & Political Rallies",
    teluguTitle: "కార్పొరేట్ సదస్సులు & మహాసభలు",
    desc: "Discipline, lightning-speed mass service, VIP buffet spreads, and boxed meals delivered right on time.",
    guests: "100 to 15,000+ Guests",
    icon: "Briefcase",
  },
];
