export type Language = 'en' | 'te' | 'hi';

export interface Translations {
  announcement: {
    est: string;
    worldwide: string;
    fssai: string;
    hotline: string;
    alt: string;
    reviews: string;
  };
  nav: {
    home: string;
    signatureSpecialities: string;
    worldwideExport: string;
    testimonials: string;
    allOccasions: string;
    founderStory: string;
    whatsApp: string;
    getQuote: string;
  };
  hero: {
    estBadge: string;
    title: string;
    desc: string;
    planBudget: string;
    whatsappDirect: string;
    reviewsLink: string;
    statYears: string;
    statYearsSub: string;
    statOccasions: string;
    statOccasionsSub: string;
    statPure: string;
    statPureSub: string;
    statFssai: string;
    statFssaiSub: string;
    statExport: string;
    statExportSub: string;
    heroCardTitle: string;
    heroCardSub: string;
  };
  founder: {
    badge: string;
    title: string;
    desc: string;
    visionary: string;
    founderName: string;
    founderSub: string;
    civicTitle: string;
    civicDesc: string;
    speakBtn: string;
    reviewsBtn: string;
    masalaTitle: string;
    masalaDesc: string;
    chilliesTitle: string;
    chilliesDesc: string;
    gheeTitle: string;
    gheeDesc: string;
    pricingTitle: string;
    pricingDesc: string;
    fssaiTitle: string;
    fssaiDesc: string;
  };
  specialities: {
    badge: string;
    title: string;
    sub: string;
    cat1Title: string;
    cat1Sub: string;
    cat2Title: string;
    cat3Title: string;
  };
  export: {
    badge: string;
    title: string;
    desc: string;
    cardTitle: string;
    cardSub: string;
    whatsappBtn: string;
    callBtn: string;
  };
  menuHelp: {
    badge: string;
    title: string;
    quote: string;
    desc: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    card3Title: string;
    card3Desc: string;
    whatsappBtn: string;
    callBtn: string;
  };
  quote: {
    badge: string;
    title: string;
    sub: string;
    submitBtn: string;
    whatsappSendBtn: string;
  };
  footer: {
    aboutTitle: string;
    aboutDesc: string;
    felicitated: string;
    dishesTitle: string;
    parcelTitle: string;
    contactTitle: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    announcement: {
      est: "Est. Jan 1, 2000 • 26+ Years of Culinary Mastery by Mr. Parvateesam Viswanadhuni",
      worldwide: "Worldwide Sweets & Pickles Export Packaging",
      fssai: "FSSAI Certified & Licensed",
      hotline: "Hotline: 7416122442",
      alt: "Alt: 8686865943",
      reviews: "4.9★ Google Reviews",
    },
    nav: {
      home: "Home",
      signatureSpecialities: "Signature Specialities",
      worldwideExport: "Worldwide Exports",
      testimonials: "Testimonials",
      allOccasions: "All Occasions",
      founderStory: "Founder Story",
      whatsApp: "WhatsApp",
      getQuote: "Get Quote",
    },
    hero: {
      estBadge: "Established Jan 1, 2000 • 26+ Years of Master Culinary Artistry",
      title: "Grand Celebrations, Authentic Heritage, Honest Pricing.",
      desc: "Founded in Guntur by master craftsman Mr. Parvateesam Viswanadhuni. Renowned for our signature Panasakaya Palav, Avakaya Palav, Colostrum Junnu, Kaju Bobbattu, self-ground home masalas, sun-dried pounded chillies, and 100% authenticated pure ghee catering anywhere across India.",
      planBudget: "Plan Event Budget",
      whatsappDirect: "WhatsApp 8686865943",
      reviewsLink: "4.9 / 5.0 Google Reviews",
      statYears: "26+ Yrs",
      statYearsSub: "EST. JAN 1, 2000",
      statOccasions: "1000's",
      statOccasionsSub: "HAPPY OCCASIONS",
      statPure: "100% Pure",
      statPureSub: "DESI GHEE ASSURED",
      statFssai: "FSSAI",
      statFssaiSub: "GOVT FOOD SAFETY CERTIFIED",
      statExport: "Worldwide",
      statExportSub: "PARCEL EXPORT",
      heroCardTitle: "ROYAL PELLI BHOJANAM",
      heroCardSub: "Authentic Wedding Feast with Stone-Ground Pachadi & Pure Desi Ghee",
    },
    founder: {
      badge: "HERITAGE & PURITY FIRST",
      title: "26 Years of Uncompromising Taste, In-House Spices & Sincere Heart",
      desc: "On January 1, 2000, Mr. Parvateesam Viswanadhuni laid the foundation of Kanaka Durga Caterers in Guntur with a singular oath: \"Never compromise on raw materials, never introduce artificial colors or flavor chemicals, and cook every celebration as if it is our own family's wedding.\"",
      visionary: "THE VISIONARY CRAFTSMAN",
      founderName: "Mr. Parvateesam Viswanadhuni",
      founderSub: "Founder & Master Chef • Est. January 1, 2000",
      civicTitle: "Civic Felicitations & Honors",
      civicDesc: "Proudly felicitated by the people of Paamuru for successfully orchestrating grand, flawless mega feast events that set the benchmark for Telugu hospitality and punctual service.",
      speakBtn: "Speak with Mr. Parvateesam: 7416122442",
      reviewsBtn: "★ Read Client Experiences on Google",
      masalaTitle: "Self-Prepared Masalas",
      masalaDesc: "We never buy commercial powdered packets. All garam masalas, biryani spices, and chana blends are roasted and ground by our founding team.",
      chilliesTitle: "Sun-Dried Pounded Guntur Chillies",
      chilliesDesc: "Procured directly from local farmers at Guntur Mirchi Yard, sun-cured, and pounded in stone mills for natural fiery crimson hue and sublime aroma.",
      gheeTitle: "100% Authenticated Pure Ghee",
      gheeDesc: "Only pure churned desi cow and buffalo ghee is poured generously on hot rice, Kaju Bobbattu, Junnu, and signature pulavs.",
      pricingTitle: "Honest Medium-Class Pricing",
      pricingDesc: "Royal restaurant quality without exorbitant hotel commissions. Every rupee in our itemized quote translates directly to your guests' plates.",
      fssaiTitle: "FSSAI Licensed & Certified Kitchen",
      fssaiDesc: "100% food safety compliance, RO water cooking assurance, certified unadulterated raw materials, and rigorous kitchen staff sanitation standards for every catered gathering.",
    },
    specialities: {
      badge: "LEGENDARY HERITAGE OFFERINGS",
      title: "Our Renowned Signature Specialities",
      sub: "The iconic culinary creations that make Kanaka Durga Caterers a household name across India.",
      cat1Title: "Specialty Palavs & Dum Biryanis",
      cat1Sub: "Slow-Cooked with Pure Desi Ghee",
      cat2Title: "Signature Sweets & Desserts",
      cat3Title: "Pelli Bhojanam & Stone-Ground Podulu",
    },
    export: {
      badge: "GLOBAL TELUGU TASTE PARCEL",
      title: "Worldwide Sweet & Pickle Delivery with Certified International Air-Tight Export Packaging",
      desc: "Craving authentic Guntur non-veg and veg pickles abroad? Families across the USA, United Kingdom, Canada, Australia, Singapore, and Gulf nations trust Kanaka Durga Caterers for hygienically prepared, 100% leak-proof, multi-layered vacuum-sealed parcel shipments.",
      cardTitle: "Book International Parcel",
      cardSub: "We handle professional airport customs-compliant leak-proof packaging and fast courier dispatch.",
      whatsappBtn: "WhatsApp for Parcel Rates",
      callBtn: "Call Dispatch Desk: 8686865943",
    },
    menuHelp: {
      badge: "DEDICATED MENU ADVISORY",
      title: "Confused in Curating Your Menu? Don't Worry, We Are Here to Help You Out.",
      quote: "\"Even can be small or big, it will turn into special with Kanaka Durga Caterers Food.\"",
      desc: "Don't worry, we provide premium food service at budget-friendly prices. Whether it's an intimate 50-guest family gathering or a grand 10,000+ mega-celebration, Founder Mr. Parvateesam Viswanadhuni and our master culinary team personally guide you in handpicking the harmonious combination of signature palavs, sweets, authentic podulu, and rich curries tailored precisely to your guests' taste and budget.",
      card1Title: "100% Tailored to Your Taste & Tradition",
      card1Desc: "Zero rigid pre-fixed packages. Customize every single course—from spicy Guntur starters and aromatic rice delicacies to warm live-tava sweets and digestive pachallu.",
      card2Title: "Premium Quality at Budget-Friendly Rates",
      card2Desc: "Honest transparent pricing with genuine farm ingredients, 100% authenticated pure ghee, and zero hotel middleman markups. Every single rupee enriches your guests' feast.",
      card3Title: "Free Expert Consultation & Guidance",
      card3Desc: "Get complimentary culinary advice directly from our founder's desk. Connect in seconds via phone or WhatsApp to finalize your menu items and get personalized recommendations.",
      whatsappBtn: "WhatsApp Menu Help",
      callBtn: "Call: 7416122442",
    },
    quote: {
      badge: "DIRECT FROM FOUNDER'S DESK • CUSTOMIZED EVENT ESTIMATE",
      title: "Get a Tailored Quote for Your Special Event",
      sub: "Tell us about your celebration. Mr. Parvateesam Viswanadhuni and team will curate the perfect menu and provide an honest, budget-friendly estimate.",
      submitBtn: "Submit Quote Request & Schedule Call",
      whatsappSendBtn: "Send Details via WhatsApp (8686865943)",
    },
    footer: {
      aboutTitle: "Kanaka Durga Caterers",
      aboutDesc: "Founded on January 1, 2000 in Guntur by Mr. Parvateesam Viswanadhuni. Serving 1000's of satisfied families across India over 26+ glorious years with authentic heritage recipes, self-ground masalas, sun-dried pounded chillies, and 100% pure ghee.",
      felicitated: "Felicitated by People of Paamuru",
      dishesTitle: "Our Signature Dishes",
      parcelTitle: "Worldwide Parcel & Occasions",
      contactTitle: "Direct Booking Hotline",
    },
  },
  te: {
    announcement: {
      est: "స్థాపన: జనవరి 1, 2000 • శ్రీ పర్వతీశం విశ్వనాధుని గారిచే 26+ ఏళ్ల అసలైన రుచులు",
      worldwide: "ప్రపంచవ్యాప్తంగా స్వీట్లు & పచ్చళ్ళ అంతర్జాతీయ ఎగుమతి",
      fssai: "FSSAI సర్టిఫైడ్ మరియు లైసెన్స్డ్ కిచెన్",
      hotline: "హాట్‌లైన్: 7416122442",
      alt: "ఇతర నంబర్: 8686865943",
      reviews: "4.9★ గూగుల్ రివ్యూస్",
    },
    nav: {
      home: "హోమ్",
      signatureSpecialities: "సిగ్నేచర్ స్పెషాలిటీస్",
      worldwideExport: "వరల్డ్ వైడ్ ఎగుమతి",
      testimonials: "టెస్టిమోనియల్స్",
      allOccasions: "అన్ని శుభకార్యాలు",
      founderStory: "వ్యవస్థాపకుని ప్రస్థానం",
      whatsApp: "వాట్సాప్",
      getQuote: "కొటేషన్ పొందండి",
    },
    hero: {
      estBadge: "జనవరి 1, 2000 నుండి • 26+ సంవత్సరాల మహోన్నత పాక కళా నైపుణ్యం",
      title: "ఘనమైన వేడుకలు, సంప్రదాయ వంటకాలు, న్యాయమైన ధరలు.",
      desc: "గుంటూరులో పాక కళా ప్రవీణులు శ్రీ పర్వతీశం విశ్వనాధుని గారిచే ప్రారంభం. పనసకాయ పలావ్, ఆవకాయ పలావ్, ఒరిజినల్ జున్ను, కాజు బొబ్బట్లు, స్వయంగా దంచిన గుంటూరు మసాలాలు మరియు 100% స్వచ్ఛమైన నెయ్యితో దేశవ్యాప్తంగా అద్భుత క్యాటరింగ్ సేవలు.",
      planBudget: "ఈవెంట్ బడ్జెట్ ప్లాన్ చేయండి",
      whatsappDirect: "వాట్సాప్ 8686865943",
      reviewsLink: "4.9 / 5.0 గూగుల్ రివ్యూస్",
      statYears: "26+ ఏళ్లు",
      statYearsSub: "స్థాపన: జనవరి 1, 2000",
      statOccasions: "1000's",
      statOccasionsSub: "ఆనందకరమైన వేడుకలు",
      statPure: "100% ప్యూర్",
      statPureSub: "స్వచ్ఛమైన నెయ్యి గ్యారెంటీ",
      statFssai: "FSSAI",
      statFssaiSub: "ప్రభుత్వ ఆహార భద్రతా ధృవీకరణ",
      statExport: "వరల్డ్ వైడ్",
      statExportSub: "విదేశీ పార్సిల్స్ సర్వీస్",
      heroCardTitle: "రాయల్ పెళ్లి భోజనం",
      heroCardSub: "అరటి ఆకులో రోటి పచ్చళ్ళు మరియు స్వచ్ఛమైన నెయ్యితో సంప్రదాయ విందు",
    },
    founder: {
      badge: "సంప్రదాయం & నాణ్యతే మా ప్రాణం",
      title: "26 ఏళ్ల అచంచలమైన రుచి, ఇంటి మసాలాలు & మనస్ఫూర్తిగా అందించే ఆతిథ్యం",
      desc: "\"ముడిసరుకుల్లో ఎలాంటి రాజీ పడకూడదు, కృత్రిమ రంగులు లేదా రసాయనాలు వాడకూడదు, ప్రతి వేడుకనూ మన సొంత కుటుంబ వేడుకలా భావించి వండాలి\" అనే మహోన్నత ఆశయంతో జనవరి 1, 2000న గుంటూరులో శ్రీ పర్వతీశం విశ్వనాధుని కనక దుర్గ క్యాటరర్స్ ను ప్రారంభించారు.",
      visionary: "పాక కళా తపస్వి",
      founderName: "శ్రీ పర్వతీశం విశ్వనాధుని",
      founderSub: "వ్యవస్థాపకులు & ప్రధాన చెఫ్ • స్థాపన: 2000",
      civicTitle: "పౌర సన్మానాలు & పురస్కారాలు",
      civicDesc: "పామూరు ప్రజలచే అత్యంత వైభవంగా, సమయపాలనతో కూడిన మెగా విందును విజయవంతంగా నిర్వహించినందుకు ఘనంగా సత్కరించబడ్డారు.",
      speakBtn: "శ్రీ పర్వతీశం గారితో మాట్లాడండి: 7416122442",
      reviewsBtn: "★ గూగుల్ లో కస్టమర్ల అభిప్రాయాలు చదవండి",
      masalaTitle: "స్వయంగా తయారుచేసిన మసాలాలు",
      masalaDesc: "మేము మార్కెట్ ప్యాకెట్ పొడులను ఎన్నడూ వాడము. గరం మసాలాలు, బిర్యానీ దినుసులు స్వయంగా వేయించి నూరుకుంటాము.",
      chilliesTitle: "ఎండబెట్టి దంచిన గుంటూరు మిర్చి",
      chilliesDesc: "గుంటూరు మిర్చి యార్డ్ నుండి నేరుగా సేకరించి, రోళ్లలో దంచించి సహజమైన సువాసన, రంగును అందిస్తాము.",
      gheeTitle: "100% స్వచ్ఛమైన దేశీ నెయ్యి",
      gheeDesc: "అసలైన ఆవు, గేదె నెయ్యిని మాత్రమే వేడి అన్నంపై, బొబ్బట్లు, జున్ను మరియు పలావ్ లలో ధారాళంగా వడ్డిస్తాము.",
      pricingTitle: "న్యాయమైన మధ్యతరగతి ధరలు",
      pricingDesc: "హోటల్ కమీషన్లు లేని పారదర్శక ధరలు. మీరు చెల్లించే ప్రతి పైసా మీ అతిథుల ఆతిథ్యానికే ఉపయోగపడుతుంది.",
      fssaiTitle: "FSSAI గుర్తింపు పొందిన పరిశుభ్రమైన వంటశాల",
      fssaiDesc: "100% ఆహార భద్రత, RO ప్యూరిఫైడ్ వాటర్ వినియోగం మరియు అత్యున్నత పరిశుభ్రత ప్రమాణాలు.",
    },
    specialities: {
      badge: "కనక దుర్గ ప్రత్యేకతలు",
      title: "మా ప్రసిద్ధ సిగ్నేచర్ వంటకాలు",
      sub: "తెలుగు వారి ఇళ్లలో కనక దుర్గ క్యాటరర్స్ పేరును చిరస్థాయిగా నిలిపిన అపురూప వంటకాలు.",
      cat1Title: "స్పెషల్ పలావ్స్ & దమ్ బిర్యానీలు",
      cat1Sub: "స్వచ్ఛమైన నెయ్యితో నిదానంగా వండినవి",
      cat2Title: "ప్రత్యేక స్వీట్లు & డెజర్ట్స్",
      cat3Title: "పెళ్లి భోజనం & రోటి పచ్చళ్ళు, పొడులు",
    },
    export: {
      badge: "ప్రపంచవ్యాప్తంగా తెలుగు రుచులు",
      title: "అంతర్జాతీయ ఎయిర్-టైట్ ప్యాకింగ్‌తో స్వీట్లు మరియు పచ్చళ్ళ డెలివరీ",
      desc: "విదేశాల్లో ఉంటూ అసలైన గుంటూరు మాంసాహార, శాకాహార పచ్చళ్ళు తినాలనుకుంటున్నారా? అమెరికా, ఇంగ్లండ్, కెనడా, ఆస్ట్రేలియా, దుబాయ్ మొదలైన దేశాలకు 100% లీక్-ప్రూఫ్ ప్యాకింగ్‌తో చేరవేస్తాము.",
      cardTitle: "ఇంటర్నేషనల్ పార్సిల్ బుక్ చేయండి",
      cardSub: "కస్టమ్స్ నిబంధనలకు అనుగుణంగా ప్రొఫెషనల్ ప్యాకింగ్ మరియు వేగవంతమైన డెలివరీ.",
      whatsappBtn: "పార్సిల్ ధరల కోసం వాట్సాప్ చేయండి",
      callBtn: "డిస్పాచ్ డెస్క్ కాల్ చేయండి: 8686865943",
    },
    menuHelp: {
      badge: "మెనూ ప్లానింగ్ సలహాలు",
      title: "మెనూ ఎంపికలో సందిగ్ధమా? చింతించకండి, మేము మీకు సహాయపడతాము.",
      quote: "\"వేడుక చిన్నదైనా పెద్దదైనా, కనక దుర్గ క్యాటరర్స్ రుచులతో అది చిరస్మరణీయంగా మారుతుంది.\"",
      desc: "50 మంది కుటుంబ సభ్యుల కలయిక అయినా, 10,000 మంది పాల్గొనే మహోత్సవమైనా, శ్రీ పర్వతీశం విశ్వనాధుని గారు వ్యక్తిగతంగా మీ బడ్జెట్ మరియు అభిరుచులకు తగిన మెనూ ఎంపికలో సూచనలిస్తారు.",
      card1Title: "100% మీ అభిరుచికి తగిన మెనూ",
      card1Desc: "ఎలాంటి షరతులు లేవు. స్టార్టర్స్ నుండి పలావ్స్, స్వీట్స్ వరకు ప్రతి వంటకాన్నీ మీరే ఎంచుకోవచ్చు.",
      card2Title: "బడ్జెట్ ఫ్రెండ్లీ ధరల్లో ప్రీమియం క్వాలిటీ",
      card2Desc: "నిజాయితీతో కూడిన స్పష్టమైన ధరలు. మధ్యవర్తులు లేకుండా నాణ్యమైన ముడిసరుకులతో వంటలు.",
      card3Title: "ఉచిత నిపుణుల సలహాలు",
      card3Desc: "ఫోన్ లేదా వాట్సాప్ ద్వారా నేరుగా మాట్లాడి మీ ఈవెంట్ కు సరైన మెనూను ఖరారు చేసుకోండి.",
      whatsappBtn: "వాట్సాప్ లో మెనూ సహాయం",
      callBtn: "కాల్ చేయండి: 7416122442",
    },
    quote: {
      badge: "ఫౌండర్ డెస్క్ నుండి ప్రత్యక్ష సమాచారం • ఈవెంట్ ఎస్టిమేట్",
      title: "మీ శుభకార్యానికి ప్రత్యేక కొటేషన్ పొందండి",
      sub: "మీ వేడుక వివరాలను నమోదు చేయండి. శ్రీ పర్వతీశం విశ్వనాధుని గారి బృందం సరైన బడ్జెట్ అంచనాను మీకు అందిస్తుంది.",
      submitBtn: "కొటేషన్ అభ్యర్థించండి & కాల్ షెడ్యూల్ చేయండి",
      whatsappSendBtn: "వాట్సాప్ ద్వారా వివరాలు పంపండి (8686865943)",
    },
    footer: {
      aboutTitle: "కనక దుర్గ క్యాటరర్స్",
      aboutDesc: "జనవరి 1, 2000న గుంటూరులో శ్రీ పర్వతీశం విశ్వనాధుని గారిచే స్థాపించబడింది. 26+ సంవత్సరాలుగా వేలాది కుటుంబాలకు ప్రామాణిక రుచులు మరియు స్వచ్ఛమైన నెయ్యి ఆతిథ్యం అందిస్తున్నాము.",
      felicitated: "పామూరు ప్రజలచే ఘన సన్మానం",
      dishesTitle: "మా సిగ్నేచర్ వంటకాలు",
      parcelTitle: "ఎగుమతులు & ఈవెంట్లు",
      contactTitle: "ప్రత్యక్ష బుకింగ్ హాట్‌లైన్",
    },
  },
  hi: {
    announcement: {
      est: "स्थापना: 1 जनवरी 2000 • श्री पार्वतीसम विश्वनाधुनी द्वारा 26+ वर्षों का स्वाद",
      worldwide: "दुनिया भर में अंतरराष्ट्रीय मिठाई और अचार निर्यात",
      fssai: "FSSAI प्रमाणित और लाइसेंस प्राप्त रसोई",
      hotline: "हॉटलाइन: 7416122442",
      alt: "अल्टरनेट: 8686865943",
      reviews: "4.9★ गूगल समीक्षाएं",
    },
    nav: {
      home: "होम",
      signatureSpecialities: "सिग्नेचर विशेषताएं",
      worldwideExport: "वर्ल्डवाइड एक्सपोर्ट",
      testimonials: "समीक्षाएं",
      allOccasions: "सभी शुभ अवसर",
      founderStory: "संस्थापक की कहानी",
      whatsApp: "व्हाट्सएप",
      getQuote: "कोटेशन प्राप्त करें",
    },
    hero: {
      estBadge: "1 जनवरी 2000 से स्थापित • 26+ वर्षों की पाक कला उत्कृष्टता",
      title: "भव्य उत्सव, प्रामाणिक परंपरा, ईमानदार मूल्य।",
      desc: "गुंटूर में मास्टर शेफ श्री पार्वतीसम विश्वनाधुनी द्वारा स्थापित। पनसकाया पुलाव, अवकाया पुलाव, कोलोस्ट्रम जुन्नू, काजू बोब्बत्तू, हाथ से पिसे मसाले और 100% शुद्ध घी के साथ पूरे भारत में उत्तम कैटरिंग।",
      planBudget: "इवेंट बजट प्लान करें",
      whatsappDirect: "व्हाट्सएप 8686865943",
      reviewsLink: "4.9 / 5.0 गूगल समीक्षाएं",
      statYears: "26+ वर्ष",
      statYearsSub: "स्थापना 1 जन 2000",
      statOccasions: "1000's",
      statOccasionsSub: "सफल उत्सव",
      statPure: "100% शुद्ध",
      statPureSub: "देसी घी की गारंटी",
      statFssai: "FSSAI",
      statFssaiSub: "खाद्य सुरक्षा प्रमाणित",
      statExport: "वर्ल्डवाइड",
      statExportSub: "पार्सल निर्यात",
      heroCardTitle: "रॉयल पेलि भोजनम",
      heroCardSub: "केले के पत्ते पर असली आंध्रा विवाह दावत और सिलबट्टे की चटनी",
    },
    founder: {
      badge: "विरासत और पवित्रता सबसे पहले",
      title: "26 वर्षों का अटूट स्वाद, इन-हाउस मसाले और सच्चा आतिथ्य",
      desc: "\"सामग्रियों में कभी समझौता नहीं करना, कृत्रिम रंग नहीं डालना और हर कार्यक्रम को अपने परिवार के विवाह की तरह पकाना\" - इसी संकल्प के साथ 1 जनवरी 2000 को श्री पार्वतीसम विश्वनाधुनी ने कनक दुर्गा कैटरर्स की नींव रखी।",
      visionary: "दूरदर्शी शिल्पकार",
      founderName: "श्री पार्वतीसम विश्वनाधुनी",
      founderSub: "संस्थापक और मास्टर शेफ • 2000 से",
      civicTitle: "सम्मान और नागरिक अभिनंदन",
      civicDesc: "पामुरु के नागरिकों द्वारा निर्बाध भव्य महाभोज के सफल आयोजन के लिए सम्मानित किया गया।",
      speakBtn: "श्री पार्वतीसम जी से बात करें: 7416122442",
      reviewsBtn: "★ गूगल पर ग्राहकों के अनुभव पढ़ें",
      masalaTitle: "घर के बने शुद्ध मसाले",
      masalaDesc: "हम कभी भी बाजार के रेडीमेड पाउडर का उपयोग नहीं करते। सभी मसाले स्वयं भूनकर पीसे जाते हैं।",
      chilliesTitle: "धूप में सुखाई गुंटूर मिर्ची",
      chilliesDesc: "गुंटूर मिर्ची यार्ड से सीधे खरीदकर पारंपरिक चक्कियों में पीसी जाती है।",
      gheeTitle: "100% प्रमाणित शुद्ध घी",
      gheeDesc: "गर्म चावल, काजू बोब्बत्तू और पुलाव पर सिर्फ असली गाय और भैंस का घी परोसा जाता है।",
      pricingTitle: "पारदर्शी और मध्यमवर्गीय मूल्य",
      pricingDesc: "बिना किसी बिचौलिए के ईमानदार मूल्य निर्धारण। आपका हर रुपया सीधे भोजन में दिखाई देता है।",
      fssaiTitle: "FSSAI प्रमाणित सुरक्षित रसोई",
      fssaiDesc: "100% खाद्य सुरक्षा, आरओ पानी का उपयोग और अत्यंत स्वच्छ वातावरण।",
    },
    specialities: {
      badge: "पौराणिक व्यंजन",
      title: "हमारे प्रसिद्ध सिग्नेचर व्यंजन",
      sub: "कनक दुर्गा कैटरर्स को भारत भर में प्रसिद्ध बनाने वाले पारंपरिक व्यंजन।",
      cat1Title: "स्पेशल पुलाव और दम बिरयानी",
      cat1Sub: "शुद्ध देसी घी में धीमी आंच पर पकाया गया",
      cat2Title: "पारंपरिक मिठाइयां और डेसर्ट",
      cat3Title: "विवाह भोजन और सिलबट्टे की चटनी व पोड़ी",
    },
    export: {
      badge: "ग्लोबल तेलुगु स्वाद",
      title: "अंतर्राष्ट्रीय एयर-टाइट एक्सपोर्ट पैकेजिंग के साथ मिठाई व अचार डिलीवरी",
      desc: "विदेश में असली गुंटूर के अचार और मिठाइयों का आनंद लें। अमेरिका, ब्रिटेन, कनाडा, ऑस्ट्रेलिया और खाड़ी देशों में 100% लीक-प्रूफ वैक्यूम पैकेजिंग के साथ त्वरित डिलीवरी।",
      cardTitle: "अंतर्राष्ट्रीय पार्सल बुक करें",
      cardSub: "एयरपोर्ट सीमा शुल्क नियमों के अनुरूप पेशेवर पैकेजिंग और कूरियर।",
      whatsappBtn: "पार्सल दरों के लिए व्हाट्सएप करें",
      callBtn: "डिस्पैच डेस्क कॉल: 8686865943",
    },
    menuHelp: {
      badge: "मेन्यू योजना सहायता",
      title: "मेन्यू तय करने में उलझन? हम आपकी सहायता के लिए तैयार हैं।",
      quote: "\"अवसर छोटा हो या बड़ा, कनक दुर्गा कैटरर्स के स्वाद से वह यादगार बन जाता है।\"",
      desc: "50 मेहमानों का पारिवारिक मिलन हो या 10,000 लोगों का महाभोज, संस्थापक श्री पार्वतीसम जी स्वयं आपकी पसंद और बजट के अनुसार संतुलित मेन्यू चुनने में मदद करते हैं।",
      card1Title: "आपकी पसंद और परंपरा अनुसार",
      card1Desc: "कोई निश्चित पैकेज बाध्यता नहीं। हर व्यंजन अपनी इच्छा अनुसार चुनें।",
      card2Title: "किफायती दरों में प्रीमियम गुणवत्ता",
      card2Desc: "शुद्ध सामग्री और बिना किसी अतिरिक्त कमीशन के उचित मूल्य।",
      card3Title: "मुफ्त विशेषज्ञ परामर्श",
      card3Desc: "सीधे फोन या व्हाट्सएप पर संपर्क करें और व्यक्तिगत मेन्यू सिफारिशें प्राप्त करें।",
      whatsappBtn: "व्हाट्सएप मेन्यू सहायता",
      callBtn: "कॉल करें: 7416122442",
    },
    quote: {
      badge: "संस्थापक डेस्क से सीधा संपर्क • इवेंट अनुमान",
      title: "अपने विशेष कार्यक्रम के लिए व्यक्तिगत कोटेशन प्राप्त करें",
      sub: "अपने कार्यक्रम का विवरण दें। श्री पार्वतीसम विश्वनाधुनी जी की टीम तुरंत आपके लिए सही मेन्यू और बजट तैयार करेगी।",
      submitBtn: "कोटेशन का अनुरोध करें और कॉल तय करें",
      whatsappSendBtn: "व्हाट्सएप द्वारा विवरण भेजें (8686865943)",
    },
    footer: {
      aboutTitle: "कनक दुर्गा कैटरर्स",
      aboutDesc: "1 जनवरी 2000 को गुंटूर में श्री पार्वतीसम विश्वनाधुनी द्वारा स्थापित। 26+ वर्षों से हजारों परिवारों को शुद्ध घी और आत्मीय स्वाद प्रदान कर रहे हैं।",
      felicitated: "पामुरु के नागरिकों द्वारा सम्मानित",
      dishesTitle: "हमारे खास व्यंजन",
      parcelTitle: "निर्यात और कार्यक्रम",
      contactTitle: "बुकिंग हेल्पलाइन",
    },
  },
};
