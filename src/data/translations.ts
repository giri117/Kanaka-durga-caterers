export type Language = 'en' | 'te' | 'hi';

export interface Translations {
  brand: {
    name: string;
    founderLine: string;
  };
  announcement: {
    est: string;
    worldwide: string;
    fssai: string;
    hotlineLabel: string;
    altLabel: string;
    reviews: string;
  };
  nav: {
    home: string;
    signatureSpecialities: string;
    menuList: string;
    worldwideExport: string;
    testimonials: string;
    allOccasions: string;
    founderStory: string;
    whatsApp: string;
    getQuote: string;
    callLabel: string;
    viewReviewsMobile: string;
  };
  hero: {
    estBadge: string;
    titlePart1: string;
    titleHighlight: string;
    titlePart2: string;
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
    directDesk: string;
    heroCardTitle: string;
    heroCardSub: string;
    feat1Title: string;
    feat1Sub: string;
    feat2Title: string;
    feat2Sub: string;
    feat3Title: string;
    feat3Sub: string;
    pauseVideo: string;
    playVideo: string;
  };
  specialities: {
    badge: string;
    title: string;
    sub: string;
    exploreLabel: string;
    dishesWord: string;
    selectedForQuote: string;
    allTab: string;
    palavsTab: string;
    sweetsTab: string;
    bhojanamTab: string;
    showingWord: string;
    ofWord: string;
    signatureDishesWord: string;
    pureVeg: string;
    nonVeg: string;
    selectBtn: string;
    addedBtn: string;
    cat1Title: string;
    cat2Title: string;
    cat3Title: string;
  };
  menuList: {
    badge: string;
    title: string;
    sub: string;
    searchPh: string;
    allDiet: string;
    vegOnly: string;
    nonVegOnly: string;
    allCategories: string;
    expandAll: string;
    collapseAll: string;
    subListLabel: string;
    selectBtn: string;
    addedBtn: string;
    groupsWord: string;
    dishesWord: string;
    selectedWord: string;
    noResults: string;
    clearFilters: string;
    selectGroupBtn: string;
    allAddedBtn: string;
    customizePrefix: string;
    addonsAvailableHint: string;
    addSambarBtn: string;
    sambarAddedBtn: string;
    allCategoriesShort: string;
    pairSambarPrompt: string;
    previewDishAria: string;
    previewingAddonPrefix: string;
    addonsPreviewTitle: string;
    sectionMenuTitle: string;
    closeModalLabel: string;
    hoverMobileHint: string;
    tempAll: string;
    tempHot: string;
    tempCold: string;
    beveragesTempAria: string;
    exitMenuBtn: string;
    nextCategoryPrefix: string;
    autoAdvanceHint: string;
  };
  export: {
    badge: string;
    title: string;
    desc: string;
    items: string[];
    cardTitle: string;
    cardSub: string;
    whatsappBtn: string;
    callBtn: string;
  };
  testimonials: {
    badge: string;
    title: string;
    sub: string;
    servedBanner: string;
    sortOrder: string;
    allRatings: string;
    fiveStarOnly: string;
    showingWord: string;
    ofWord: string;
    reviewsWord: string;
    praisedLabel: string;
    verifiedLabel: string;
    helpfulLabel: string;
  };
  occasions: {
    badge: string;
    title: string;
    sub: string;
    planBtn: string;
  };
  menuHelp: {
    badge: string;
    titleMain: string;
    titleAccent: string;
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
    directHelpline: string;
    sec1Title: string;
    fullNameLabel: string;
    fullNamePh: string;
    mobileLabel: string;
    mobilePh: string;
    emailLabel: string;
    emailOptional: string;
    emailPh: string;
    sec2Title: string;
    occasionLabel: string;
    occasionsOptions: { value: string; label: string }[];
    eventDateLabel: string;
    eventDateHint: string;
    menuStyleLabel: string;
    styleVeg: string;
    styleNonVeg: string;
    styleMixed: string;
    guestCountLabel: string;
    guestCountHint: string;
    locationLabel: string;
    gpsBtn: string;
    gpsLoading: string;
    locationPh: string;
    locationHint: string;
    sec3Title: string;
    callbackDateLabel: string;
    callbackTimeLabel: string;
    timeSlots: { value: string; label: string }[];
    notesLabel: string;
    notesPh: string;
    includedFromSpec: string;
    submitBtn: string;
    submittingBtn: string;
    submittingShort: string;
    whatsappSendBtn: string;
    whatsNextTitle: string;
    instantGuarantee: string;
    next1Title: string;
    next1Desc: string;
    next2Title: string;
    next2Desc: string;
    next3Title: string;
    next3Desc: string;
    privacyNote: string;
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
    yearsPurity: string;
    megaFeasts: string;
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
    govtApproved: string;
    fssaiDesc: string;
  };
  reserveBanner: {
    badge: string;
    title: string;
    desc: string;
    primaryLabel: string;
    altLabel: string;
    exportLabel: string;
    emailLabel: string;
    callBtn: string;
    whatsappBtn: string;
    reviewsBtn: string;
  };
  footer: {
    aboutTitle: string;
    aboutDesc: string;
    felicitated: string;
    clientRatingLink: string;
    fssaiBadge: string;
    dishesTitle: string;
    dishes: { key: string; label: string }[];
    parcelTitle: string;
    parcelSub: string;
    occasionsList: string[];
    contactTitle: string;
    primaryLabel: string;
    altLabel: string;
    whatsappLabel: string;
    emailLabel: string;
    hqAddress: string;
    viewReviewsBtn: string;
    copyright: string;
    bottomRating: string;
    bottomHotline: string;
    bottomWhatsapp: string;
  };
  floating: {
    whatsapp: string;
    quoteBtn: string;
  };
  modal: {
    kicker: string;
    title: string;
    refCode: string;
    transmittedTitle: string;
    transmittedBeforeEmail: string;
    transmittedAfterEmail: string;
    clientLabel: string;
    occasionDateLabel: string;
    guestsStyleLabel: string;
    guestsWord: string;
    venueLabel: string;
    whatsappBtn: string;
    callBtn: string;
    doneBtn: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    brand: {
      name: "Kanaka Durga Caterers",
      founderLine: "FOUNDER: PARVATEESAM VISWANADHUNI",
    },
    announcement: {
      est: "Est. Jan 1, 2000 • 26+ Years of Culinary Mastery by Mr. Parvateesam Viswanadhuni",
      worldwide: "Worldwide Sweets & Pickles Export Packaging",
      fssai: "FSSAI Certified & Licensed",
      hotlineLabel: "Hotline:",
      altLabel: "Alt:",
      reviews: "4.9★ Client Reviews",
    },
    nav: {
      home: "Home",
      signatureSpecialities: "Signature Specialities",
      menuList: "Menu",
      worldwideExport: "Worldwide Exports",
      testimonials: "Testimonials",
      allOccasions: "All Occasions",
      founderStory: "Founder Story",
      whatsApp: "WhatsApp",
      getQuote: "Get Quote",
      callLabel: "Call:",
      viewReviewsMobile: "View 4.9★ Client Reviews",
    },
    hero: {
      estBadge: "Established Jan 1, 2000 • 26+ Years of Master Culinary Artistry",
      titlePart1: "Grand Celebrations,",
      titleHighlight: "Authentic Flavors,",
      titlePart2: "Honest Pricing.",
      desc: "Founded in Guntur by master craftsman Mr. Parvateesam Viswanadhuni. Renowned for our signature Panasakaya Palav, Avakaya Palav, Colostrum Junnu, Kaju Bobbattu, self-ground home masalas, sun-dried pounded chillies, and 100% authenticated pure ghee catering anywhere across India.",
      planBudget: "Plan Event Budget",
      whatsappDirect: "WhatsApp 8686865943",
      reviewsLink: "4.9 / 5.0 Client Reviews",
      statYears: "26+",
      statYearsSub: "EST. JAN 1, 2000",
      statOccasions: "1,000+",
      statOccasionsSub: "HAPPY OCCASIONS",
      statPure: "100% Pure",
      statPureSub: "DESI GHEE ASSURED",
      statFssai: "FSSAI",
      statFssaiSub: "GOVT FOOD SAFETY CERTIFIED",
      statExport: "Worldwide",
      statExportSub: "PARCEL EXPORT",
      directDesk: "Direct Desk:",
      heroCardTitle: "ROYAL PELLI BHOJANAM",
      heroCardSub: "Authentic Wedding Feast with Stone-Ground Pachadi & Pure Desi Ghee",
      feat1Title: "100% Ghee",
      feat1Sub: "Desi Cow Churned",
      feat2Title: "Live Counters",
      feat2Sub: "Hot Bobbattu & Junnu",
      feat3Title: "FSSAI Certified",
      feat3Sub: "Hygiene Inspected",
      pauseVideo: "Pause Feast Video",
      playVideo: "Play Feast Video",
    },
    specialities: {
      badge: "LEGENDARY HERITAGE OFFERINGS",
      title: "Our Renowned Signature Specialities",
      sub: "The iconic culinary creations that make Kanaka Durga Caterers a household name across India.",
      exploreLabel: "Explore Signature Menu",
      dishesWord: "dishes",
      selectedForQuote: "Selected for Quote",
      allTab: "All Specialities",
      palavsTab: "Palavs & Biryanis",
      sweetsTab: "Sweets & Desserts",
      bhojanamTab: "Pelli Bhojanam",
      showingWord: "Showing",
      ofWord: "of",
      signatureDishesWord: "signature dishes",
      pureVeg: "Pure Veg",
      nonVeg: "Non-Veg",
      selectBtn: "Select",
      addedBtn: "Added",
      cat1Title: "Specialty Palavs & Dum Biryanis",
      cat2Title: "Signature Sweets & Desserts",
      cat3Title: "Pelli Bhojanam & Stone-Ground Podulu",
    },
    menuList: {
      badge: "AUTHENTIC TELUGU CATERING MENU • 16 CATEGORIES",
      title: "Authentic Catering Menu & Sub-Lists",
      sub: "Explore traditional dishes with high-resolution photos, interactive dosa & upma customizations, hot & cold beverages, chutneys with Sambar add-on, breads, pickles, and curd.",
      searchPh: "Search dishes, Telugu names, or sub-items (e.g. Minapa Dosa, Pesarattu, Irani Chai, Butter Naan)...",
      allDiet: "All Dishes",
      vegOnly: "Pure Veg",
      nonVegOnly: "Non-Veg",
      allCategories: "All 16 Categories",
      expandAll: "Expand All",
      collapseAll: "Collapse All",
      subListLabel: "Dish Sub-List & Photos",
      selectBtn: "Select",
      addedBtn: "Added",
      groupsWord: "sections",
      dishesWord: "dishes",
      selectedWord: "selected for quote",
      noResults: "No menu dishes match your current search or dietary filter.",
      clearFilters: "Reset Filters",
      selectGroupBtn: "Select Section",
      allAddedBtn: "Section Added",
      customizePrefix: "Select options for",
      addonsAvailableHint: "Select to choose add-ons",
      addSambarBtn: "+ Add Hot Sambar",
      sambarAddedBtn: "✓ Sambar Added",
      allCategoriesShort: "All Categories",
      pairSambarPrompt: "Pair Chutneys with Hot Tiffin Sambar",
      previewDishAria: "Inspect dish image & menu",
      previewingAddonPrefix: "With:",
      addonsPreviewTitle: "Customize Options (Live Preview)",
      sectionMenuTitle: "Section Menu",
      closeModalLabel: "Close preview",
      hoverMobileHint: "Hover card to highlight · Click photo to enlarge",
      tempAll: "All Beverages",
      tempHot: "Hot",
      tempCold: "Cold",
      beveragesTempAria: "Beverage temperature filter",
      exitMenuBtn: "Exit Menu -> Worldwide Exports",
      nextCategoryPrefix: "Next Menu:",
      autoAdvanceHint: "Click to open next menu:",
    },
    export: {
      badge: "GLOBAL TELUGU TASTE PARCEL",
      title: "Worldwide Sweet & Pickle Delivery with Certified International Air-Tight Export Packaging",
      desc: "Craving authentic Guntur non-veg and veg pickles abroad? Families across the USA, United Kingdom, Canada, Australia, Singapore, and Gulf nations trust Kanaka Durga Caterers for hygienically prepared, 100% leak-proof, multi-layered vacuum-sealed parcel shipments.",
      items: [
        "Boneless Chicken Pickle",
        "Spicy Mutton Pickle",
        "Coastal Prawns (Royyala) Pickle",
        "Traditional Guntur Avakaya / Uragaya",
        "Kaju Bobbattu & Sweets",
      ],
      cardTitle: "Book International Parcel",
      cardSub: "We handle professional airport customs-compliant leak-proof packaging and fast courier dispatch.",
      whatsappBtn: "WhatsApp for Parcel Rates",
      callBtn: "Call Dispatch Desk: 8686865943",
    },
    testimonials: {
      badge: "VERIFIED CLIENT REVIEWS & TESTIMONIALS",
      title: "Client Experiences & Honest Reviews",
      sub: "Read candid, detailed explanations from families, wedding hosts, and international parcel recipients. Reviews are presented sorted from highest to lower ratings for complete transparency.",
      servedBanner: "Over 1,000+ Celebrations Served Since 2000",
      sortOrder: "Ratings Order: High to Low (5.0★ → 4.0★)",
      allRatings: "All Ratings",
      fiveStarOnly: "5.0 ★ Only",
      showingWord: "Showing",
      ofWord: "of",
      reviewsWord: "reviews",
      praisedLabel: "Praised:",
      verifiedLabel: "Verified Client Review",
      helpfulLabel: "Helpful",
    },
    occasions: {
      badge: "END-TO-END HOSPITALITY",
      title: "Catering for Every Life Milestone & Gathering",
      sub: "Equipped with mobile kitchens, head cooking masters, and disciplined service personnel to cater events from 50 to 10,000+ guests with effortless grace.",
      planBtn: "Plan Menu for this Gathering",
    },
    menuHelp: {
      badge: "DEDICATED MENU ADVISORY",
      titleMain: "Confused in Curating Your Menu?",
      titleAccent: "Don't Worry, We Are Here to Help You Out.",
      quote: "\"Whether small or grand, every celebration turns extraordinary with Kanaka Durga Caterers Food.\"",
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
      directHelpline: "DIRECT HELPLINE",
      sec1Title: "1. Contact Details",
      fullNameLabel: "Full Name",
      fullNamePh: "Enter your full name",
      mobileLabel: "Mobile Number",
      mobilePh: "10-digit number",
      emailLabel: "Email Address",
      emailOptional: "(Optional)",
      emailPh: "e.g. name@example.com",
      sec2Title: "2. Event Details",
      occasionLabel: "Event Occasion",
      occasionsOptions: [
        { value: "Marriages & Reception Banquets", label: "Marriages & Reception Banquets" },
        { value: "Gruhapravesam & Housewarming", label: "Gruhapravesam & Housewarming" },
        { value: "Sreemantham & Cradle Ceremony", label: "Sreemantham & Cradle Ceremony" },
        { value: "Upanayanam & Dhoti / Half-Saree", label: "Upanayanam & Dhoti / Half-Saree" },
        { value: "Birthday & Engagement", label: "Birthday & Engagement" },
        { value: "Annadanam & Sacred Mahotsavam", label: "Annadanam & Sacred Mahotsavam" },
        { value: "Corporate & Political Conclave", label: "Corporate & Political Conclave" },
        { value: "Other", label: "Other" },
      ],
      eventDateLabel: "Date of Event",
      eventDateHint: "Please select an upcoming event date.",
      menuStyleLabel: "Catering Menu Style",
      styleVeg: "Pure Vegetarian",
      styleNonVeg: "Non-Veg",
      styleMixed: "Veg and Non Veg Mixed",
      guestCountLabel: "Expected Guests Count",
      guestCountHint: "Tap quick size or type",
      locationLabel: "Event Location / Venue Address",
      gpsBtn: "Use Current Location / GPS",
      gpsLoading: "Locating...",
      locationPh: "Type city, town, kalyanamandapam, or venue...",
      locationHint: "One-tap GPS or type your town/venue address (Guntur, Vijayawada, Hyderabad, or Pan-India).",
      sec3Title: "3. When should our team call you to discuss your menu?",
      callbackDateLabel: "Preferred Callback Date",
      callbackTimeLabel: "Preferred Call Time Slot",
      timeSlots: [
        { value: "Immediate / Any Time", label: "Immediate / Any Time" },
        { value: "Morning (9:00 AM - 12:00 PM)", label: "Morning (9:00 AM - 12:00 PM)" },
        { value: "Afternoon (12:00 PM - 4:00 PM)", label: "Afternoon (12:00 PM - 4:00 PM)" },
        { value: "Evening (4:00 PM - 8:30 PM)", label: "Evening (4:00 PM - 8:30 PM)" },
      ],
      notesLabel: "Special Notes / Menu Preferences",
      notesPh: "Any specific dishes like Panasakaya Palav, Kaju Bobbattu, Avakaya Palav, or dietary requests?",
      includedFromSpec: "Included from Specialities:",
      submitBtn: "Submit Quote Request & Schedule Call",
      submittingBtn: "Submitting Quote...",
      submittingShort: "Submitting...",
      whatsappSendBtn: "Send Details via WhatsApp (8686865943)",
      whatsNextTitle: "What Happens Next?",
      instantGuarantee: "INSTANT RESPONSE GUARANTEE",
      next1Title: "Direct Founder Consultation:",
      next1Desc: "Mr. Parvateesam Viswanadhuni personally reviews your requirements.",
      next2Title: "Transparent Itemized Pricing:",
      next2Desc: "Detailed per-plate breakdown with zero hidden hotel commissions.",
      next3Title: "100% Pure Ghee & Spices:",
      next3Desc: "Ground masalas and certified pure churned ghee cooked live for every feast.",
      privacyNote: "FSSAI Licensed & Certified Kitchen. No spam, only respectful culinary guidance.",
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
      yearsPurity: "Years of Purity",
      megaFeasts: "Mega Feasts Delivered",
      speakBtn: "Speak with Mr. Parvateesam: 7416122442",
      reviewsBtn: "★ Read Client Experiences",
      masalaTitle: "Self-Prepared Masalas",
      masalaDesc: "We never buy commercial powdered packets. All garam masalas, biryani spices, and chana blends are roasted and ground by our founding team.",
      chilliesTitle: "Sun-Dried Pounded Guntur Chillies",
      chilliesDesc: "Procured directly from local farmers at Guntur Mirchi Yard, sun-cured, and pounded in stone mills for natural fiery crimson hue and sublime aroma.",
      gheeTitle: "100% Authenticated Pure Ghee",
      gheeDesc: "Only pure churned desi cow and buffalo ghee is poured generously on hot rice, Kaju Bobbattu, Junnu, and signature pulavs.",
      pricingTitle: "Honest Medium-Class Pricing",
      pricingDesc: "Royal restaurant quality without exorbitant hotel commissions. Every rupee in our itemized quote translates directly to your guests' plates.",
      fssaiTitle: "FSSAI Licensed & Certified Kitchen",
      govtApproved: "· GOVT APPROVED",
      fssaiDesc: "100% food safety compliance, RO water cooking assurance, certified unadulterated raw materials, and rigorous kitchen staff sanitation standards for every catered gathering.",
    },
    reserveBanner: {
      badge: "RESERVE AUSPICIOUS DATES EARLY",
      title: "Kanaka Durga Caterers — Authentic Flavors from Guntur to All Across India",
      desc: "Led by founder Mr. Parvateesam Viswanadhuni since 2000. Contact our direct hotlines or send a message on WhatsApp for immediate date verification and sample menu delivery.",
      primaryLabel: "Primary:",
      altLabel: "Alternative:",
      exportLabel: "Worldwide Sweet & Pickle Parcels",
      emailLabel: "Email:",
      callBtn: "Call: 7416122442",
      whatsappBtn: "WhatsApp Chat",
      reviewsBtn: "4.9★ Client Testimonials",
    },
    footer: {
      aboutTitle: "Kanaka Durga Caterers",
      aboutDesc: "Founded on January 1, 2000 in Guntur by Mr. Parvateesam Viswanadhuni. Serving 1,000+ satisfied families across India over 26+ glorious years with authentic heritage recipes, self-ground masalas, sun-dried pounded Guntur chillies, and 100% pure ghee.",
      felicitated: "Felicitated by People of Paamuru",
      clientRatingLink: "Rated 4.9/5.0 by 1,000+ Families (View Reviews)",
      fssaiBadge: "FSSAI Licensed Kitchen & Food Safety Standards Compliant",
      dishesTitle: "Our Signature Dishes",
      dishes: [
        { key: "Panasakaya Palav", label: "Panasakaya Palav (Jackfruit)" },
        { key: "Avakaya & Usirikaya Palav", label: "Avakaya & Usirikaya Palav" },
        { key: "Pure Colostrum Junnu", label: "Pure Colostrum Junnu" },
        { key: "Melt-In-Mouth Kaju Bobbattu", label: "Melt-in-Mouth Kaju Bobbattu" },
        { key: "Guntur Dum Mutton Biryani", label: "Guntur Dum Mutton Biryani" },
        { key: "Palleturu & Pelli Bhojanam", label: "Traditional Pallerutu Bhojanam" },
        { key: "Konda Perugu (Thick Earthen Curd)", label: "Konda Perugu (Thick Earthen Curd)" },
        { key: "Authentic Stone-Ground Roti Pachallu & Karapodulu", label: "Stone-ground Gongura & Roti Pachallu" },
      ],
      parcelTitle: "Worldwide Parcel & Occasions",
      parcelSub: "Global Pickle & Sweet Export",
      occasionsList: [
        "Chicken, Mutton & Prawn Pickles",
        "Marriages & Reception Banquets",
        "Gruhapravesam & House Pujas",
        "Annadanam & Solemn Memorials",
        "Political Rallies & Conventions",
      ],
      contactTitle: "Direct Booking Hotline",
      primaryLabel: "Primary:",
      altLabel: "Alternative:",
      whatsappLabel: "WhatsApp:",
      emailLabel: "Email:",
      hqAddress: "Guntur (Headquarters), Andhra Pradesh. Pan-India mobile catering service.",
      viewReviewsBtn: "★ View Client Reviews",
      copyright: "© 2000 - 2026 Kanaka Durga Caterers (Guntur). All rights reserved. Founder: Mr. Parvateesam Viswanadhuni.",
      bottomRating: "4.9★ Client Rating",
      bottomHotline: "Hotline 7416122442",
      bottomWhatsapp: "WhatsApp Desk",
    },
    floating: {
      whatsapp: "WhatsApp",
      quoteBtn: "Get Event Quote",
    },
  modal: {
    kicker: "AUSPICIOUS CELEBRATIONS • EST. 2000",
      title: "Quote Request Scheduled!",
      refCode: "Reference Code:",
      transmittedTitle: "Transmitted to Founder's Desk",
      transmittedBeforeEmail: "Your event inquiry has been registered and queued for notification to",
      transmittedAfterEmail: ". Mr. Parvateesam Viswanadhuni and team will review your menu requirements.",
      clientLabel: "Client:",
      occasionDateLabel: "Occasion & Date:",
      guestsStyleLabel: "Guests & Style:",
      guestsWord: "Guests",
      venueLabel: "Venue / City:",
      whatsappBtn: "Send Details via WhatsApp to Mr. Parvateesam",
      callBtn: "Call Founder Directly: 7416122442",
      doneBtn: "Done / Close Window",
    },
  },
  te: {
    brand: {
      name: "కనక దుర్గ క్యాటరర్స్",
      founderLine: "వ్యవస్థాపకులు: పర్వతీశం విశ్వనాధుని",
    },
    announcement: {
      est: "స్థాపన: జనవరి 1, 2000 • శ్రీ పర్వతీశం విశ్వనాధుని గారి 26+ ఏళ్ల పాక కళా నైపుణ్యం",
      worldwide: "ప్రపంచవ్యాప్తంగా స్వీట్లు & పచ్చళ్ళ ఎగుమతి ప్యాకింగ్",
      fssai: "FSSAI సర్టిఫైడ్ & లైసెన్స్‌డ్ వంటశాల",
      hotlineLabel: "హాట్‌లైన్:",
      altLabel: "ఇతర నంబర్:",
      reviews: "4.9★ కస్టమర్ రివ్యూలు",
    },
    nav: {
      home: "హోమ్",
      signatureSpecialities: "ప్రత్యేక వంటకాలు",
      menuList: "మెనూ",
      worldwideExport: "విదేశీ ఎగుమతులు",
      testimonials: "అభిప్రాయాలు",
      allOccasions: "శుభకార్యాలు",
      founderStory: "వ్యవస్థాపకుని ప్రస్థానం",
      whatsApp: "వాట్సాప్",
      getQuote: "కొటేషన్ పొందండి",
      callLabel: "కాల్:",
      viewReviewsMobile: "4.9★ కస్టమర్ రివ్యూలు చూడండి",
    },
    hero: {
      estBadge: "జనవరి 1, 2000 నుండి • 26+ సంవత్సరాల మహోన్నత పాక కళా నైపుణ్యం",
      titlePart1: "ఘనమైన వేడుకలు,",
      titleHighlight: "అసలైన రుచులు,",
      titlePart2: "న్యాయమైన ధరలు.",
      desc: "గుంటూరులో పాక కళా ప్రవీణులు శ్రీ పర్వతీశం విశ్వనాధుని గారిచే స్థాపించబడింది. పనసకాయ పలావ్, ఆవకాయ పలావ్, స్వచ్ఛమైన జున్ను, కాజు బొబ్బట్లు, ఇంట్లో స్వయంగా తయారుచేసిన మసాలాలు, రోట్లో దంచిన గుంటూరు మిర్చి మరియు 100% స్వచ్ఛమైన నెయ్యితో భారతదేశవ్యాప్తంగా అత్యుత్తమ క్యాటరింగ్ సేవలు అందిస్తున్నాము.",
      planBudget: "ఈవెంట్ బడ్జెట్ ప్లాన్ చేయండి",
      whatsappDirect: "వాట్సాప్ 8686865943",
      reviewsLink: "4.9 / 5.0 కస్టమర్ రివ్యూలు",
      statYears: "26+ ఏళ్లు",
      statYearsSub: "స్థాపన: జనవరి 1, 2000",
      statOccasions: "1,000+",
      statOccasionsSub: "సంతృప్తికరమైన వేడుకలు",
      statPure: "100% స్వచ్ఛమైన",
      statPureSub: "దేశీ నెయ్యి హామీ",
      statFssai: "FSSAI",
      statFssaiSub: "ప్రభుత్వ ఆహార భద్రతా ధృవీకరణ",
      statExport: "ప్రపంచవ్యాప్తం",
      statExportSub: "విదేశీ పార్సిల్ ఎగుమతి",
      directDesk: "డైరెక్ట్ డెస్క్:",
      heroCardTitle: "రాయల్ పెళ్లి భోజనం",
      heroCardSub: "అరటి ఆకులో రోటి పచ్చళ్ళు మరియు స్వచ్ఛమైన దేశీ నెయ్యితో సంప్రదాయ వివాహ విందు",
      feat1Title: "100% నెయ్యి",
      feat1Sub: "చిలికిన ఆవు నెయ్యి",
      feat2Title: "లైవ్ కౌంటర్లు",
      feat2Sub: "వేడి బొబ్బట్లు & జున్ను",
      feat3Title: "FSSAI ధృవీకరణ",
      feat3Sub: "పరిశుభ్రతా ప్రమాణాలు",
      pauseVideo: "వీడియో ఆపండి",
      playVideo: "వీడియో ప్లే చేయండి",
    },
    specialities: {
      badge: "కనక దుర్గ సంప్రదాయ ప్రత్యేకతలు",
      title: "మా ప్రసిద్ధ ప్రత్యేక వంటకాలు",
      sub: "భారతదేశం అంతటా కనక దుర్గ క్యాటరర్స్ పేరును ప్రతి ఇంటా చిరస్థాయిగా నిలిపిన అపురూప రుచులు.",
      exploreLabel: "ప్రత్యేక మెనూ చూడండి",
      dishesWord: "వంటకాలు",
      selectedForQuote: "కొటేషన్‌కు ఎంపిక చేసినవి",
      allTab: "అన్ని వంటకాలు",
      palavsTab: "పలావ్‌లు & బిర్యానీలు",
      sweetsTab: "స్వీట్లు & జున్ను",
      bhojanamTab: "పెళ్లి భోజనం",
      showingWord: "చూపిస్తున్నవి:",
      ofWord: "/",
      signatureDishesWord: "ప్రత్యేక వంటకాలు",
      pureVeg: "శాకాహారం",
      nonVeg: "మాంసాహారం",
      selectBtn: "ఎంచుకోండి",
      addedBtn: "చేర్చబడింది",
      cat1Title: "ప్రత్యేక పలావ్‌లు & దమ్ బిర్యానీలు",
      cat2Title: "సంప్రదాయ స్వీట్లు & జున్ను",
      cat3Title: "పెళ్లి భోజనం & రోటి పచ్చళ్ళు",
    },
    menuList: {
      badge: "శ్రీరస్తు • శుభమస్తు • 16 విభాగాల సంపూర్ణ తెలుగు విందు మెనూ",
      title: "మా పూర్తి తెలుగు విందు మెనూ & వంటకాల సబ్-లిస్ట్",
      sub: "హాట్ & కోల్డ్ పానీయాలు, ఇడ్లీలు, దోసలు, పెసరట్టు, రోటీలు & నాన్, పచ్చళ్ళు & పొడులు, పెరుగు రకాలు మరియు స్వీట్లను ఫోటోలతో చూడండి.",
      searchPh: "వంటకాలు లేదా విభాగాలు వెతకండి (ఉదా. మినప దోస, ఇరానీ ఛాయ్, బటర్ నాన్, ఆవకాయ)...",
      allDiet: "అన్నీ",
      vegOnly: "శాకాహారం",
      nonVegOnly: "మాంసాహారం",
      allCategories: "అన్ని 16 విభాగాలు",
      expandAll: "అన్నీ తెరవండి",
      collapseAll: "అన్నీ మూయండి",
      subListLabel: "వంటకాల సబ్-లిస్ట్ & ఫోటోలు",
      selectBtn: "ఎంచుకోండి",
      addedBtn: "చేర్చబడింది",
      groupsWord: "విభాగాలు",
      dishesWord: "వంటకాలు",
      selectedWord: "కొటేషన్‌కు ఎంచుకున్నవి",
      noResults: "మీ శోధనకు సరిపోయే వంటకాలు కనుగొనబడలేదు.",
      clearFilters: "ఫిల్టర్లను రీసెట్ చేయండి",
      selectGroupBtn: "విభాగం ఎంచుకోండి",
      allAddedBtn: "చేర్చబడింది",
      customizePrefix: "ఇష్టమైనవి ఎంచుకోండి:",
      addonsAvailableHint: "యాడ్-ఆన్లు ఎంచుకోండి",
      addSambarBtn: "+ వేడి సాంబార్ జతచేయండి",
      sambarAddedBtn: "✓ సాంబార్ చేర్చబడింది",
      allCategoriesShort: "అన్ని విభాగాలు",
      pairSambarPrompt: "చట్నీలతో పాటు వేడి టిఫిన్ సాంబార్ జతచేయండి",
      previewDishAria: "వంటకం ఫోటో & మెనూ చూడండి",
      previewingAddonPrefix: "జతచేసినవి:",
      addonsPreviewTitle: "యాడ్-ఆన్లు ఎంచుకోండి (లైవ్ ఫోటో)",
      sectionMenuTitle: "ఈ విభాగం మెనూ",
      closeModalLabel: "మూసివేయండి",
      hoverMobileHint: "కార్డ్ హైలైట్ కోసం హోవర్ చేయండి · పెద్ద ఫోటోకు క్లిక్ చేయండి",
      tempAll: "అన్నీ",
      tempHot: "వేడి పానీయాలు",
      tempCold: "చల్లని పానీయాలు",
      beveragesTempAria: "పానీయాల ఉష్ణోగ్రత ఫిల్టర్",
      exitMenuBtn: "మెనూ నుండి బయటకు -> ప్రపంచ ఎగుమతులు",
      nextCategoryPrefix: "తదుపరి మెనూ:",
      autoAdvanceHint: "తర్వాతి విభాగానికి వెళ్లడానికి క్లిక్ చేయండి:",
    },
    export: {
      badge: "ప్రపంచవ్యాప్తంగా తెలుగు రుచుల పార్సిల్",
      title: "అంతర్జాతీయ ఎయిర్-టైట్ ఎగుమతి ప్యాకింగ్‌తో ప్రపంచవ్యాప్తంగా స్వీట్లు & పచ్చళ్ళ డెలివరీ",
      desc: "విదేశాల్లో ఉంటూ అసలైన గుంటూరు నాన్-వెజ్ మరియు వెజ్ పచ్చళ్ళ రుచులను ఆస్వాదించాలనుకుంటున్నారా? అమెరికా, బ్రిటన్, కెనడా, ఆస్ట్రేలియా, సింగపూర్ మరియు గల్ఫ్ దేశాల్లోని కుటుంబాలు 100% లీక్-ప్రూఫ్ వాక్యూమ్-సీల్డ్ పార్సిళ్ళ కోసం కనక దుర్గ క్యాటరర్స్‌ను విశ్వసిస్తున్నాయి.",
      items: [
        "బోన్‌లెస్ చికెన్ పచ్చడి",
        "స్పైసీ మటన్ పచ్చడి",
        "కోస్తా రొయ్యల పచ్చడి",
        "సంప్రదాయ గుంటూరు ఆవకాయ / ఊరగాయ",
        "కాజు బొబ్బట్లు & స్వీట్లు",
      ],
      cardTitle: "అంతర్జాతీయ పార్సిల్ బుక్ చేయండి",
      cardSub: "విమానాశ్రయ కస్టమ్స్ నిబంధనలకు అనుగుణంగా లీక్-ప్రూఫ్ ప్యాకింగ్ మరియు వేగవంతమైన కొరియర్ పంపిణీ మా బాధ్యత.",
      whatsappBtn: "పార్సిల్ ధరల కోసం వాట్సాప్ చేయండి",
      callBtn: "పార్సిల్ డెస్క్‌కు కాల్: 8686865943",
    },
    testimonials: {
      badge: "ధృవీకరించబడిన కస్టమర్ల అభిప్రాయాలు",
      title: "కస్టమర్ల అనుభవాలు & నిజమైన అభిప్రాయాలు",
      sub: "కుటుంబాలు, వివాహ ఆతిథ్యకర్తలు మరియు విదేశీ పార్సిల్ వినియోగదారుల నిజాయితీగల వివరణలు. పూర్తి పారదర్శకత కోసం అత్యధిక రేటింగ్ నుండి క్రమంలో చూపబడినవి.",
      servedBanner: "2000 నుండి 1,000+ పైగా శుభకార్యాలకు సేవలు",
      sortOrder: "రేటింగ్ క్రమం: ఎక్కువ నుండి తక్కువ (5.0★ → 4.0★)",
      allRatings: "అన్ని రేటింగ్‌లు",
      fiveStarOnly: "5.0 ★ మాత్రమే",
      showingWord: "చూపిస్తున్నవి:",
      ofWord: "/",
      reviewsWord: "రివ్యూలు",
      praisedLabel: "ప్రశంసించినవి:",
      verifiedLabel: "ధృవీకరించబడిన కస్టమర్ రివ్యూ",
      helpfulLabel: "ఉపయోగకరం",
    },
    occasions: {
      badge: "సంపూర్ణ ఆతిథ్య సేవలు",
      title: "ప్రతి శుభకార్యానికి మరియు వేడుకకు విందు క్యాటరింగ్",
      sub: "50 మంది నుండి 10,000+ మంది అతిథుల వరకు సునాయాసంగా వంట చేసే మొబైల్ కిచెన్లు, ప్రధాన పాకశాస్త్ర నిపుణులు మరియు క్రమశిక్షణగల సిబ్బంది మా సొంతం.",
      planBtn: "ఈ వేడుకకు మెనూ ప్లాన్ చేయండి",
    },
    menuHelp: {
      badge: "ప్రత్యేక మెనూ సలహా విభాగం",
      titleMain: "మీ వేడుక మెనూ ఎంపికలో సందిగ్ధంగా ఉన్నారా?",
      titleAccent: "చింతించకండి, మీకు సహాయం చేయడానికి మేమున్నాము.",
      quote: "\"వేడుక చిన్నదైనా పెద్దదైనా, కనక దుర్గ క్యాటరర్స్ వంటకాలతో అది విశేషంగా మారుతుంది.\"",
      desc: "బడ్జెట్ గురించి చింతించకండి—మేము అందుబాటు ధరల్లోనే అత్యుత్తమ ఆతిథ్యాన్ని అందిస్తాము. 50 మంది కుటుంబ వేడుక అయినా, 10,000+ మంది మహా విందు అయినా, శ్రీ పర్వతీశం విశ్వనాధుని గారు మరియు మా బృందం మీ బడ్జెట్‌కు తగిన పలావ్‌లు, స్వీట్లు, పచ్చళ్ళు మరియు కూరల మేళవింపును వ్యక్తిగతంగా సూచిస్తారు.",
      card1Title: "100% మీ అభిరుచి మరియు సంప్రదాయానికి అనుగుణంగా",
      card1Desc: "బలవంతపు ప్యాకేజీలు లేవు. కారం గుంటూరు స్టార్టర్స్ నుండి రుచికరమైన పలావ్‌లు, లైవ్ తవా బొబ్బట్లు మరియు రోటి పచ్చళ్ళ వరకు ప్రతి వంటకాన్నీ మీరే ఎంపిక చేసుకోవచ్చు.",
      card2Title: "అందుబాటు ధరల్లో అత్యుత్తమ నాణ్యత",
      card2Desc: "హోటల్ కమీషన్లు లేని పారదర్శక ధరలు, స్వచ్ఛమైన నాణ్యమైన ముడిసరుకులు మరియు 100% దేశీ నెయ్యి. మీరు వెచ్చించే ప్రతి రూపాయి మీ అతిథుల విందుకే చేరుతుంది.",
      card3Title: "ఉచిత నిపుణుల సలహాలు & మార్గదర్శనం",
      card3Desc: "వ్యవస్థాపకుల డెస్క్ నుండి నేరుగా ఉచిత పాకశాస్త్ర సలహా పొందండి. ఫోన్ లేదా వాట్సాప్ ద్వారా వెంటనే మాట్లాడి మీ మెనూను ఖరారు చేసుకోండి.",
      whatsappBtn: "వాట్సాప్‌లో మెనూ సహాయం",
      callBtn: "కాల్ చేయండి: 7416122442",
    },
    quote: {
      badge: "వ్యవస్థాపకుల డెస్క్ నుండి నేరుగా • ఈవెంట్ అంచనా",
      title: "మీ శుభకార్యానికి ప్రత్యేక కొటేషన్ పొందండి",
      sub: "మీ వేడుక వివరాలను తెలియజేయండి. శ్రీ పర్వతీశం విశ్వనాధుని గారి బృందం సరైన మెనూ మరియు అందుబాటు బడ్జెట్ అంచనాను అందిస్తుంది.",
      directHelpline: "డైరెక్ట్ హెల్ప్‌లైన్",
      sec1Title: "1. సంప్రదింపు వివరాలు",
      fullNameLabel: "పూర్తి పేరు",
      fullNamePh: "మీ పూర్తి పేరును నమోదు చేయండి",
      mobileLabel: "మొబైల్ నంబర్",
      mobilePh: "10 అంకెల నంబర్",
      emailLabel: "ఇమెయిల్ చిరునామా",
      emailOptional: "(ఐచ్ఛికం)",
      emailPh: "ఉదా. name@example.com",
      sec2Title: "2. శుభకార్యం వివరాలు",
      occasionLabel: "వేడుక / సందర్భం",
      occasionsOptions: [
        { value: "Marriages & Reception Banquets", label: "వివాహం & రిసెప్షన్ విందు" },
        { value: "Gruhapravesam & Housewarming", label: "గృహప్రవేశం & వాస్తు పూజ" },
        { value: "Sreemantham & Cradle Ceremony", label: "శ్రీమంతం & బారసాల" },
        { value: "Upanayanam & Dhoti / Half-Saree", label: "ఉపనయనం & ధోతీ / ఓణీల వేడుక" },
        { value: "Birthday & Engagement", label: "పుట్టినరోజు & నిశ్చితార్థం" },
        { value: "Annadanam & Sacred Mahotsavam", label: "అన్నదానం & తీర్థ మహోత్సవం" },
        { value: "Corporate & Political Conclave", label: "కార్పొరేట్ & సభల విందు" },
        { value: "Other", label: "ఇతర శుభకార్యాలు" },
      ],
      eventDateLabel: "వేడుక తేదీ",
      eventDateHint: "దయచేసి రాబోయే శుభకార్యం తేదీని ఎంచుకోండి.",
      menuStyleLabel: "విందు మెనూ శైలి",
      styleVeg: "పూర్తి శాకాహారం",
      styleNonVeg: "మాంసాహారం",
      styleMixed: "శాకాహారం & మాంసాహారం రెండూ",
      guestCountLabel: "అంచనా అతిథుల సంఖ్య",
      guestCountHint: "త్వరిత సంఖ్యను తాకండి లేదా టైప్ చేయండి",
      locationLabel: "వేడుక ప్రాంతం / కళ్యాణమండపం చిరునామా",
      gpsBtn: "ప్రస్తుత లొకేషన్ / GPS వాడండి",
      gpsLoading: "గుర్తిస్తున్నాము...",
      locationPh: "నగరం, పట్టణం, కళ్యాణమండపం పేరు రాయండి...",
      locationHint: "GPS వాడండి లేదా మీ ఊరు/వేదిక చిరునామా రాయండి (గుంటూరు, విజయవాడ, హైదరాబాద్, దేశవ్యాప్తంగా).",
      sec3Title: "3. మెనూ చర్చించడానికి మా బృందం మీకు ఎప్పుడు కాల్ చేయాలి?",
      callbackDateLabel: "కాల్ చేయవలసిన తేదీ",
      callbackTimeLabel: "కాల్ చేయడానికి అనువైన సమయం",
      timeSlots: [
        { value: "Immediate / Any Time", label: "వెంటనే / ఎప్పుడైనా" },
        { value: "Morning (9:00 AM - 12:00 PM)", label: "ఉదయం (9:00 AM - 12:00 PM)" },
        { value: "Afternoon (12:00 PM - 4:00 PM)", label: "మధ్యాహ్నం (12:00 PM - 4:00 PM)" },
        { value: "Evening (4:00 PM - 8:30 PM)", label: "సాయంత్రం (4:00 PM - 8:30 PM)" },
      ],
      notesLabel: "ప్రత్యేక సూచనలు / ఇష్టమైన వంటకాలు",
      notesPh: "పనసకాయ పలావ్, కాజు బొబ్బట్లు, ఆవకాయ పలావ్ లేదా ఇతర ప్రత్యేక కోరికలు ఉంటే రాయండి...",
      includedFromSpec: "ప్రత్యేకతల నుండి చేర్చినవి:",
      submitBtn: "కొటేషన్ పంపండి & కాల్ షెడ్యూల్ చేయండి",
      submittingBtn: "పంపుతున్నాము...",
      submittingShort: "పంపుతున్నాము...",
      whatsappSendBtn: "వాట్సాప్ ద్వారా వివరాలు పంపండి (8686865943)",
      whatsNextTitle: "తర్వాత ఏమి జరుగుతుంది?",
      instantGuarantee: "తక్షణ స్పందన హామీ",
      next1Title: "వ్యవస్థాపకుల ప్రత్యక్ష సంప్రదింపు:",
      next1Desc: "శ్రీ పర్వతీశం విశ్వనాధుని గారు మీ అవసరాలను స్వయంగా పరిశీలిస్తారు.",
      next2Title: "పారదర్శక వివరమైన ధర:",
      next2Desc: "ఎలాంటి దాచిన హోటల్ కమీషన్లు లేకుండా ప్లేట్ వారీగా స్పష్టమైన అంచనా.",
      next3Title: "100% స్వచ్ఛమైన నెయ్యి & మసాలాలు:",
      next3Desc: "ప్రతి విందుకు ఇంట్లో నూరిన మసాలాలు మరియు స్వచ్ఛమైన చిలికిన నెయ్యితో వంట.",
      privacyNote: "FSSAI లైసెన్స్‌డ్ వంటశాల. స్పామ్ ఉండదు, కేవలం గౌరవప్రదమైన పాకశాస్త్ర మార్గదర్శనం మాత్రమే.",
    },
    founder: {
      badge: "సంప్రదాయం & స్వచ్ఛతే ప్రథమం",
      title: "26 ఏళ్ల రాజీలేని రుచి, ఇంట్లో దంచిన మసాలాలు & మనస్ఫూర్తి ఆతిథ్యం",
      desc: "జనవరి 1, 2000న గుంటూరులో శ్రీ పర్వతీశం విశ్వనాధుని గారు ఒకే ఒక ప్రతిజ్ఞతో కనక దుర్గ క్యాటరర్స్‌ను స్థాపించారు: \"ముడిసరుకుల్లో ఎన్నడూ రాజీ పడకూడదు, కృత్రిమ రంగులు లేదా రసాయనాలు కలపకూడదు, ప్రతి వేడుకనూ మన సొంత ఇంట్లో పెళ్లిలా భావించి వండాలి.\"",
      visionary: "దార్శనిక పాక కళా తపస్వి",
      founderName: "శ్రీ పర్వతీశం విశ్వనాధుని",
      founderSub: "వ్యవస్థాపకులు & ప్రధాన చెఫ్ • స్థాపన: జనవరి 1, 2000",
      civicTitle: "పౌర సన్మానాలు & పురస్కారాలు",
      civicDesc: "తెలుగు ఆతిథ్యానికి మరియు సమయపాలనకు నిదర్శనంగా నిలిచిన భవ్యమైన మహా విందులను అద్భుతంగా నిర్వహించినందుకు పామూరు ప్రజలచే గర్వంగా సత్కరించబడ్డారు.",
      yearsPurity: "సంవత్సరాల నాణ్యత",
      megaFeasts: "విజయవంతమైన మహా విందులు",
      speakBtn: "శ్రీ పర్వతీశం గారితో మాట్లాడండి: 7416122442",
      reviewsBtn: "★ కస్టమర్ల అనుభవాలు చదవండి",
      masalaTitle: "స్వయంగా తయారుచేసిన మసాలాలు",
      masalaDesc: "మేము బయట దొరికే ప్యాకెట్ పొడులను ఎన్నడూ వాడము. గరం మసాలాలు, బిర్యానీ దినుసులు, శనగ పిండి మిశ్రమాలు మా బృందమే వేయించి దంచుతుంది.",
      chilliesTitle: "ఎండబెట్టి దంచిన గుంటూరు మిర్చి",
      chilliesDesc: "గుంటూరు మిర్చి యార్డ్‌లో రైతుల నుండి నేరుగా సేకరించి, ఎండబెట్టి, రాతి రోళ్లలో దంచి సహజమైన ఎర్రదనాన్ని, సువాసనను అందిస్తాము.",
      gheeTitle: "100% స్వచ్ఛమైన దేశీ నెయ్యి",
      gheeDesc: "వేడి అన్నం, కాజు బొబ్బట్లు, జున్ను మరియు ప్రత్యేక పలావ్‌లపై కేవలం స్వచ్ఛంగా చిలికిన ఆవు మరియు గేదె నెయ్యిని మాత్రమే ధారాళంగా వడ్డిస్తాము.",
      pricingTitle: "న్యాయమైన మధ్యతరగతి ధరలు",
      pricingDesc: "భారీ హోటల్ కమీషన్లు లేకుండానే రాజభోజన నాణ్యత. మీరు వెచ్చించే ప్రతి రూపాయి నేరుగా మీ అతిథుల విస్తరిలో కనిపిస్తుంది.",
      fssaiTitle: "FSSAI లైసెన్స్‌డ్ & ధృవీకరించబడిన వంటశాల",
      govtApproved: "· ప్రభుత్వ ఆమోదిత",
      fssaiDesc: "ప్రతి వేడుకలో 100% ఆహార భద్రతా ప్రమాణాలు, RO నీటితో వంట, కల్తీ లేని ధృవీకరించిన ముడిసరుకులు మరియు సిబ్బంది కఠిన పరిశుభ్రత.",
    },
    reserveBanner: {
      badge: "శుభముహూర్త తేదీలను ముందే రిజర్వ్ చేసుకోండి",
      title: "కనక దుర్గ క్యాటరర్స్ — గుంటూరు నుండి భారతదేశం అంతటా అసలైన రుచులు",
      desc: "2000 నుండి వ్యవస్థాపకులు శ్రీ పర్వతీశం విశ్వనాధుని గారి సారథ్యంలో. తక్షణ తేదీల నిర్ధారణ మరియు మెనూ వివరాల కోసం మా హాట్‌లైన్లకు కాల్ చేయండి లేదా వాట్సాప్ చేయండి.",
      primaryLabel: "ప్రధాన నంబర్:",
      altLabel: "ప్రత్యామ్నాయ నంబర్:",
      exportLabel: "ప్రపంచవ్యాప్త స్వీట్ & పచ్చళ్ళ పార్సిల్స్",
      emailLabel: "ఇమెయిల్:",
      callBtn: "కాల్ చేయండి: 7416122442",
      whatsappBtn: "వాట్సాప్ చాట్",
      reviewsBtn: "4.9★ కస్టమర్ల అభిప్రాయాలు",
    },
    footer: {
      aboutTitle: "కనక దుర్గ క్యాటరర్స్",
      aboutDesc: "జనవరి 1, 2000న గుంటూరులో శ్రీ పర్వతీశం విశ్వనాధుని గారిచే స్థాపించబడింది. 26+ సంవత్సరాలుగా 1,000+ పైగా సంతృప్తికర కుటుంబాలకు ఇంటి మసాలాలు, గుంటూరు మిర్చి మరియు 100% స్వచ్ఛమైన నెయ్యితో సంప్రదాయ ఆతిథ్యం అందిస్తున్నాము.",
      felicitated: "పామూరు ప్రజలచే ఘన సన్మానం",
      clientRatingLink: "1,000+ కుటుంబాల ద్వారా 4.9/5.0 రేటింగ్ (రివ్యూలు చూడండి)",
      fssaiBadge: "FSSAI లైసెన్స్‌డ్ కిచెన్ & ఆహార భద్రతా ప్రమాణాలు",
      dishesTitle: "మా ప్రత్యేక వంటకాలు",
      dishes: [
        { key: "Panasakaya Palav", label: "పనసకాయ పలావ్" },
        { key: "Avakaya & Usirikaya Palav", label: "ఆవకాయ & ఉసిరికాయ పలావ్" },
        { key: "Pure Colostrum Junnu", label: "స్వచ్ఛమైన జున్ను" },
        { key: "Melt-In-Mouth Kaju Bobbattu", label: "నోట్లో కరిగిపోయే కాజు బొబ్బట్లు" },
        { key: "Guntur Dum Mutton Biryani", label: "గుంటూరు దమ్ మటన్ బిర్యానీ" },
        { key: "Palleturu & Pelli Bhojanam", label: "సంప్రదాయ పల్లెటూరు పెళ్లి భోజనం" },
        { key: "Konda Perugu (Thick Earthen Curd)", label: "కొండ పెరుగు (కుండ పెరుగు)" },
        { key: "Authentic Stone-Ground Roti Pachallu & Karapodulu", label: "గోంగూర & రోటి పచ్చళ్ళు" },
      ],
      parcelTitle: "విదేశీ పార్సిల్ & శుభకార్యాలు",
      parcelSub: "ప్రపంచవ్యాప్త పచ్చళ్ళు & స్వీట్ల ఎగుమతి",
      occasionsList: [
        "చికెన్, మటన్ & రొయ్యల పచ్చళ్ళు",
        "వివాహాలు & రిసెప్షన్ విందులు",
        "గృహప్రవేశం & ఇంటి పూజలు",
        "అన్నదానం & సంప్రదాయ కార్యక్రమాలు",
        "రాజకీయ సభలు & సమావేశాలు",
      ],
      contactTitle: "ప్రత్యక్ష బుకింగ్ హాట్‌లైన్",
      primaryLabel: "ప్రధాన నంబర్:",
      altLabel: "ఇతర నంబర్:",
      whatsappLabel: "వాట్సాప్:",
      emailLabel: "ఇమెయిల్:",
      hqAddress: "గుంటూరు (ప్రధాన కార్యాలయం), ఆంధ్రప్రదేశ్. దేశవ్యాప్తంగా మొబైల్ క్యాటరింగ్ సేవలు.",
      viewReviewsBtn: "★ మా కస్టమర్ రివ్యూలు చూడండి",
      copyright: "© 2000 - 2026 కనక దుర్గ క్యాటరర్స్ (గుంటూరు). సర్వ హక్కులు ప్రత్యేకించబడినవి. వ్యవస్థాపకులు: శ్రీ పర్వతీశం విశ్వనాధుని.",
      bottomRating: "4.9★ కస్టమర్ రేటింగ్",
      bottomHotline: "హాట్‌లైన్ 7416122442",
      bottomWhatsapp: "వాట్సాప్ డెస్క్",
    },
    floating: {
      whatsapp: "వాట్సాప్",
      quoteBtn: "కొటేషన్ పొందండి",
    },
    modal: {
      kicker: "శ్రీరస్తు • శుభమస్తు • శుభ వేడుకలు",
      title: "కొటేషన్ అభ్యర్థన నమోదైంది!",
      refCode: "రిఫరెన్స్ కోడ్:",
      transmittedTitle: "వ్యవస్థాపకుల డెస్క్‌కు చేరింది",
      transmittedBeforeEmail: "మీ వేడుక వివరాలు నమోదు చేయబడి",
      transmittedAfterEmail: "కు పంపబడ్డాయి. శ్రీ పర్వతీశం విశ్వనాధుని గారు మరియు బృందం మీ మెనూ వివరాలను పరిశీలిస్తారు.",
      clientLabel: "పేరు:",
      occasionDateLabel: "వేడుక & తేదీ:",
      guestsStyleLabel: "అతిథులు & మెనూ:",
      guestsWord: "మంది అతిథులు",
      venueLabel: "ప్రాంతం / నగరం:",
      whatsappBtn: "శ్రీ పర్వతీశం గారికి వాట్సాప్ ద్వారా వివరాలు పంపండి",
      callBtn: "నేరుగా కాల్ చేయండి: 7416122442",
      doneBtn: "పూర్తయింది / మూసివేయండి",
    },
  },
  hi: {
    brand: {
      name: "कनक दुर्गा कैटरर्स",
      founderLine: "संस्थापक: पर्वतीसम विश्वनाधुनी",
    },
    announcement: {
      est: "स्थापना: 1 जनवरी 2000 • श्री पर्वतीसम विश्वनाधुनी द्वारा 26+ वर्षों की पाक कला उत्कृष्टता",
      worldwide: "दुनिया भर में मिठाई व अचार की निर्यात पैकेजिंग",
      fssai: "FSSAI प्रमाणित और लाइसेंस प्राप्त रसोई",
      hotlineLabel: "हॉटलाइन:",
      altLabel: "वैकल्पिक:",
      reviews: "4.9★ ग्राहक समीक्षाएं",
    },
    nav: {
      home: "होम",
      signatureSpecialities: "प्रमुख व्यंजन",
      menuList: "मेन्यू",
      worldwideExport: "विश्वव्यापी निर्यात",
      testimonials: "ग्राहक समीक्षाएं",
      allOccasions: "सभी शुभ अवसर",
      founderStory: "संस्थापक की कहानी",
      whatsApp: "व्हाट्सएप",
      getQuote: "कोटेशन प्राप्त करें",
      callLabel: "कॉल:",
      viewReviewsMobile: "4.9★ ग्राहक समीक्षाएं देखें",
    },
    hero: {
      estBadge: "1 जनवरी 2000 से स्थापित • 26+ वर्षों की पाक कला उत्कृष्टता",
      titlePart1: "भव्य उत्सव,",
      titleHighlight: "प्रामाणिक स्वाद,",
      titlePart2: "ईमानदार मूल्य।",
      desc: "गुंटूर में मास्टर शेफ श्री पर्वतीसम विश्वनाधुनी द्वारा स्थापित। हमारे प्रसिद्ध पनसकाया पुलाव, आवकाया पुलाव, शुद्ध जुन्नू (खरीस), काजू बोब्बत्तू, घर पर पीसे गए मसालों, धूप में सुखाई गुंटूर मिर्ची और 100% प्रमाणित शुद्ध देसी घी के साथ पूरे भारत में बेहतरीन कैटरिंग सेवाएं।",
      planBudget: "इवेंट बजट प्लान करें",
      whatsappDirect: "व्हाट्सएप 8686865943",
      reviewsLink: "4.9 / 5.0 ग्राहक समीक्षाएं",
      statYears: "26+",
      statYearsSub: "स्थापना 1 जन 2000",
      statOccasions: "1,000+",
      statOccasionsSub: "सफल उत्सव",
      statPure: "100% शुद्ध",
      statPureSub: "देसी घी की गारंटी",
      statFssai: "FSSAI",
      statFssaiSub: "सरकारी खाद्य सुरक्षा प्रमाणित",
      statExport: "विश्वव्यापी",
      statExportSub: "पार्सल निर्यात",
      directDesk: "डायरेक्ट डेस्क:",
      heroCardTitle: "शाही पेलि भोजनम",
      heroCardSub: "सिलबट्टे की चटनी और शुद्ध देसी घी के साथ प्रामाणिक विवाह भोज",
      feat1Title: "100% देसी घी",
      feat1Sub: "शुद्ध मथा हुआ घी",
      feat2Title: "लाइव काउंटर",
      feat2Sub: "गर्म बोब्बत्तू व जुन्नू",
      feat3Title: "FSSAI प्रमाणित",
      feat3Sub: "स्वच्छता जाँच युक्त",
      pauseVideo: "वीडियो रोकें",
      playVideo: "वीडियो चलाएं",
    },
    specialities: {
      badge: "प्रसिद्ध विरासती व्यंजन",
      title: "हमारे प्रसिद्ध सिग्नेचर व्यंजन",
      sub: "वे प्रतिष्ठित पारंपरिक व्यंजन जिन्होंने कनक दुर्गा कैटरर्स को पूरे भारत में घर-घर का पसंदीदा नाम बनाया है।",
      exploreLabel: "सिग्नेचर मेन्यू देखें",
      dishesWord: "व्यंजन",
      selectedForQuote: "कोटेशन के लिए चयनित",
      allTab: "सभी व्यंजन",
      palavsTab: "पुलाव व बिरयानी",
      sweetsTab: "मिठाइयां व जुन्नू",
      bhojanamTab: "पेलि भोजनम",
      showingWord: "प्रदर्शित:",
      ofWord: "/",
      signatureDishesWord: "प्रमुख व्यंजन",
      pureVeg: "शुद्ध शाकाहारी",
      nonVeg: "मांसाहारी",
      selectBtn: "चुनें",
      addedBtn: "जोड़ा गया",
      cat1Title: "विशेष पुलाव और दम बिरयानी",
      cat2Title: "पारंपरिक मिठाइयां और जुन्नू",
      cat3Title: "विवाह भोजन और सिलबट्टे की चटनी",
    },
    menuList: {
      badge: "प्रामाणिक तेलुगु कैटरिंग मेन्यू • 16 श्रेणियां",
      title: "संपूर्ण कैटरिंग मेन्यू और सब-लिस्ट",
      sub: "गर्म व ठंडे पेय, इडली, दोसा, रोटियां व नान, वेज व नॉन-वेज अचार व पोड़ी, दही और मिठाइयों तक हर व्यंजन फोटो व विकल्पों के साथ देखें।",
      searchPh: "व्यंजन या उप-आइटम खोजें (जैसे मिनपा दोसा, ईरानी चाय, बटर नान, आवकाया)...",
      allDiet: "सभी व्यंजन",
      vegOnly: "शुद्ध शाकाहारी",
      nonVegOnly: "मांसाहारी",
      allCategories: "सभी 16 श्रेणियां",
      expandAll: "सभी खोलें",
      collapseAll: "सभी बंद करें",
      subListLabel: "व्यंजन सब-लिस्ट व फोटो",
      selectBtn: "चुनें",
      addedBtn: "जोड़ा गया",
      groupsWord: "समूह",
      dishesWord: "व्यंजन",
      selectedWord: "कोटेशन हेतु चयनित",
      noResults: "आपकी खोज या फ़िल्टर से कोई व्यंजन मेल नहीं खाता।",
      clearFilters: "फ़िल्टर रीसेट करें",
      selectGroupBtn: "पूरा समूह चुनें",
      allAddedBtn: "समूह जोड़ा गया",
      customizePrefix: "पसंद के विकल्प चुनें:",
      addonsAvailableHint: "अतिरिक्त विकल्प उपलब्ध",
      addSambarBtn: "+ गर्म सांभर जोड़ें",
      sambarAddedBtn: "✓ सांभर जोड़ा गया",
      allCategoriesShort: "सभी श्रेणियां",
      pairSambarPrompt: "चटनी के साथ गर्म टिफिन सांभर जोड़ें",
      previewDishAria: "व्यंजन फोटो व मेन्यू देखें",
      previewingAddonPrefix: "साथ में:",
      addonsPreviewTitle: "विकल्प चुनें (लाइव प्रीव्यू)",
      sectionMenuTitle: "इस खंड का मेन्यू",
      closeModalLabel: "प्रीव्यू बंद करें",
      hoverMobileHint: "हाइलाइट के लिए कार्ड पर होवर करें · बड़ी फोटो के लिए क्लिक करें",
      tempAll: "सभी",
      tempHot: "गर्म (Hot)",
      tempCold: "ठंडा (Cold)",
      beveragesTempAria: "पेय तापमान फ़िल्टर",
      exitMenuBtn: "मेन्यू से बाहर -> विश्वव्यापी निर्यात",
      nextCategoryPrefix: "अगली श्रेणी:",
      autoAdvanceHint: "अगले खंड को खोलने के लिए क्लिक करें:",
    },
    export: {
      badge: "विश्वव्यापी तेलुगु स्वाद पार्सल",
      title: "प्रमाणित अंतर्राष्ट्रीय एयर-टाइट निर्यात पैकेजिंग के साथ दुनिया भर में मिठाई व अचार डिलीवरी",
      desc: "विदेश में असली गुंटूर शाकाहारी व मांसाहारी अचार खाने की लालसा है? अमेरिका, ब्रिटेन, कनाडा, ऑस्ट्रेलिया, सिंगापुर और खाड़ी देशों के परिवार स्वच्छ रूप से तैयार, 100% लीक-प्रूफ वैक्यूम-सील्ड पार्सल के लिए कनक दुर्गा कैटरर्स पर भरोसा करते हैं।",
      items: [
        "बोनलेस चिकन अचार",
        "मसालेदार मटन अचार",
        "तटीय झींगा (रोय्याला) अचार",
        "पारंपरिक गुंटूर आवकाया / आम का अचार",
        "काजू बोब्बत्तू और मिठाइयां",
      ],
      cardTitle: "अंतर्राष्ट्रीय पार्सल बुक करें",
      cardSub: "हम एयरपोर्ट कस्टम नियमों के अनुरूप पेशेवर लीक-प्रूफ पैकेजिंग और तेज़ कूरियर डिस्पैच की पूरी व्यवस्था करते हैं।",
      whatsappBtn: "पार्सल दरों के लिए व्हाट्सएप करें",
      callBtn: "डिस्पैच डेस्क पर कॉल: 8686865943",
    },
    testimonials: {
      badge: "सत्यापित ग्राहक समीक्षाएं और अनुभव",
      title: "ग्राहकों के अनुभव और सच्ची समीक्षाएं",
      sub: "परिवारों, विवाह आयोजकों और अंतर्राष्ट्रीय पार्सल ग्राहकों के विस्तृत अनुभव पढ़ें। पूर्ण पारदर्शिता के लिए समीक्षाएं उच्चतम से निम्नतम रेटिंग के क्रम में दी गई हैं।",
      servedBanner: "सन 2000 से 1,000+ से अधिक उत्सवों में सेवा",
      sortOrder: "रेटिंग क्रम: उच्च से निम्न (5.0★ → 4.0★)",
      allRatings: "सभी रेटिंग",
      fiveStarOnly: "केवल 5.0 ★",
      showingWord: "प्रदर्शित:",
      ofWord: "/",
      reviewsWord: "समीक्षाएं",
      praisedLabel: "विशेष प्रशंसा:",
      verifiedLabel: "सत्यापित ग्राहक समीक्षा",
      helpfulLabel: "उपयोगी",
    },
    occasions: {
      badge: "संपूर्ण आतिथ्य सेवा",
      title: "जीवन के हर शुभ अवसर और समारोह के लिए कैटरिंग",
      sub: "50 से 10,000+ अतिथियों तक के आयोजनों को सहजता और गरिमा के साथ संपन्न करने के लिए मोबाइल किचन, मुख्य रसोइये और अनुशासित सेवा दल की व्यवस्था।",
      planBtn: "इस अवसर के लिए मेन्यू प्लान करें",
    },
    menuHelp: {
      badge: "विशेष मेन्यू परामर्श सेवा",
      titleMain: "अपना मेन्यू तय करने में उलझन है?",
      titleAccent: "चिंता न करें, हम आपकी सहायता के लिए तैयार हैं।",
      quote: "\"समारोह छोटा हो या भव्य, कनक दुर्गा कैटरर्स के भोजन से हर अवसर विशेष बन जाता है।\"",
      desc: "चिंता न करें, हम किफायती दरों में प्रीमियम भोजन सेवा प्रदान करते हैं। चाहे 50 मेहमानों का पारिवारिक मिलन हो या 10,000+ लोगों का महाभोज, संस्थापक श्री पर्वतीसम विश्वनाधुनी और हमारी पाक टीम आपके बजट व स्वाद के अनुसार पुलाव, मिठाइयां, पोड़ी और करियों का श्रेष्ठ संयोजन चुनने में मार्गदर्शन करती है।",
      card1Title: "100% आपके स्वाद व परंपरा के अनुरूप",
      card1Desc: "कोई तयशुदा बंधन नहीं। मसालेदार गुंटूर स्टार्टर और सुगंधित चावल व्यंजनों से लेकर गर्म तवा मिठाइयों और पचड़ू तक हर कोर्स खुद चुनें।",
      card2Title: "किफायती दरों में प्रीमियम गुणवत्ता",
      card2Desc: "शुद्ध कृषि सामग्री, 100% प्रमाणित देसी घी और बिना किसी होटल बिचौलिए शुल्क के पारदर्शी कीमत। आपका हर रुपया मेहमानों की थाली को समृद्ध करता है।",
      card3Title: "निःशुल्क विशेषज्ञ परामर्श व मार्गदर्शन",
      card3Desc: "सीधे हमारे संस्थापक डेस्क से निःशुल्क पाक सलाह प्राप्त करें। मेन्यू तय करने के लिए फोन या व्हाट्सएप से तुरंत जुड़ें।",
      whatsappBtn: "व्हाट्सएप पर मेन्यू सहायता",
      callBtn: "कॉल करें: 7416122442",
    },
    quote: {
      badge: "सीधे संस्थापक डेस्क से • व्यक्तिगत इवेंट अनुमान",
      title: "अपने विशेष कार्यक्रम के लिए व्यक्तिगत कोटेशन प्राप्त करें",
      sub: "अपने उत्सव के बारे में बताएं। श्री पर्वतीसम विश्वनाधुनी और टीम आपके लिए सही मेन्यू और ईमानदार, बजट-अनुकूल अनुमान तैयार करेगी।",
      directHelpline: "डायरेक्ट हेल्पलाइन",
      sec1Title: "1. संपर्क विवरण",
      fullNameLabel: "पूरा नाम",
      fullNamePh: "अपना पूरा नाम दर्ज करें",
      mobileLabel: "मोबाइल नंबर",
      mobilePh: "10 अंकों का नंबर",
      emailLabel: "ईमेल पता",
      emailOptional: "(वैकल्पिक)",
      emailPh: "उदा. name@example.com",
      sec2Title: "2. कार्यक्रम विवरण",
      occasionLabel: "कार्यक्रम का अवसर",
      occasionsOptions: [
        { value: "Marriages & Reception Banquets", label: "विवाह और रिसेप्शन भोज" },
        { value: "Gruhapravesam & Housewarming", label: "गृहप्रवेश और वास्तु पूजा" },
        { value: "Sreemantham & Cradle Ceremony", label: "सीमंतम और नामकरण संस्कार" },
        { value: "Upanayanam & Dhoti / Half-Saree", label: "उपनयन और धोती / हाफ-साड़ी समारोह" },
        { value: "Birthday & Engagement", label: "जन्मदिन और सगाई समारोह" },
        { value: "Annadanam & Sacred Mahotsavam", label: "अन्नदानम और पावन महोत्सव" },
        { value: "Corporate & Political Conclave", label: "कॉर्पोरेट और विशाल सम्मेलन" },
        { value: "Other", label: "अन्य शुभ अवसर" },
      ],
      eventDateLabel: "कार्यक्रम की तिथि",
      eventDateHint: "कृपया आने वाले कार्यक्रम की तिथि चुनें।",
      menuStyleLabel: "कैटरिंग मेन्यू शैली",
      styleVeg: "शुद्ध शाकाहारी",
      styleNonVeg: "मांसाहारी",
      styleMixed: "शाकाहारी और मांसाहारी मिश्रित",
      guestCountLabel: "अपेक्षित अतिथि संख्या",
      guestCountHint: "त्वरित संख्या चुनें या लिखें",
      locationLabel: "कार्यक्रम स्थल / शहर का पता",
      gpsBtn: "वर्तमान लोकेशन / GPS उपयोग करें",
      gpsLoading: "खोज रहे हैं...",
      locationPh: "शहर, कस्बा, कल्याणमंडपम या स्थान का नाम लिखें...",
      locationHint: "एक-टैप GPS या अपने शहर/स्थल का पता लिखें (गुंटूर, विजयवाड़ा, हैदराबाद या पूरे भारत में)।",
      sec3Title: "3. मेन्यू पर चर्चा के लिए हमारी टीम आपको कब कॉल करे?",
      callbackDateLabel: "कॉल करने की पसंदीदा तिथि",
      callbackTimeLabel: "कॉल करने का पसंदीदा समय",
      timeSlots: [
        { value: "Immediate / Any Time", label: "तुरंत / किसी भी समय" },
        { value: "Morning (9:00 AM - 12:00 PM)", label: "सुबह (9:00 AM - 12:00 PM)" },
        { value: "Afternoon (12:00 PM - 4:00 PM)", label: "दोपहर (12:00 PM - 4:00 PM)" },
        { value: "Evening (4:00 PM - 8:30 PM)", label: "शाम (4:00 PM - 8:30 PM)" },
      ],
      notesLabel: "विशेष निर्देश / मेन्यू प्राथमिकताएं",
      notesPh: "पनसकाया पुलाव, काजू बोब्बत्तू, आवकाया पुलाव या कोई विशेष आहार अनुरोध लिखें...",
      includedFromSpec: "प्रमुख व्यंजनों से शामिल:",
      submitBtn: "कोटेशन भेजें और कॉल शेड्यूल करें",
      submittingBtn: "कोटेशन भेजा जा रहा है...",
      submittingShort: "भेजा जा रहा है...",
      whatsappSendBtn: "व्हाट्सएप पर विवरण भेजें (8686865943)",
      whatsNextTitle: "आगे क्या होगा?",
      instantGuarantee: "त्वरित प्रतिक्रिया गारंटी",
      next1Title: "संस्थापक से सीधा परामर्श:",
      next1Desc: "श्री पर्वतीसम विश्वनाधुनी जी स्वयं आपकी आवश्यकताओं की समीक्षा करते हैं।",
      next2Title: "पारदर्शी विस्तृत मूल्य:",
      next2Desc: "बिना किसी छिपे होटल कमीशन के प्रति-प्लेट स्पष्ट विवरण।",
      next3Title: "100% शुद्ध घी और मसाले:",
      next3Desc: "हर भोज के लिए ताजे पिसे मसाले और प्रमाणित मथा हुआ घी।",
      privacyNote: "FSSAI लाइसेंस प्राप्त रसोई। कोई स्पैम नहीं, केवल सम्मानजनक पाक मार्गदर्शन।",
    },
    founder: {
      badge: "विरासत और पवित्रता सर्वप्रथम",
      title: "26 वर्षों का अटूट स्वाद, घर के मसाले और सच्चा आतिथ्य",
      desc: "1 जनवरी 2000 को श्री पर्वतीसम विश्वनाधुनी जी ने गुंटूर में एक ही संकल्प के साथ कनक दुर्गा कैटरर्स की नींव रखी: \"कच्ची सामग्री में कभी समझौता नहीं करना, कृत्रिम रंग या रसायन नहीं डालना और हर उत्सव को अपने परिवार के विवाह की तरह पकाना।\"",
      visionary: "दूरदर्शी पाक शिल्पकार",
      founderName: "श्री पर्वतीसम विश्वनाधुनी",
      founderSub: "संस्थापक और मुख्य शेफ • स्थापना: 1 जनवरी 2000",
      civicTitle: "नागरिक अभिनंदन और सम्मान",
      civicDesc: "तेलुगु आतिथ्य और समयबद्ध सेवा का मानक स्थापित करने वाले भव्य महाभोजों के सफल आयोजन के लिए पामुरु के नागरिकों द्वारा गौरवपूर्वक सम्मानित।",
      yearsPurity: "वर्षों की शुद्धता",
      megaFeasts: "महाभोज सफलतापूर्वक संपन्न",
      speakBtn: "श्री पर्वतीसम जी से बात करें: 7416122442",
      reviewsBtn: "★ ग्राहकों के अनुभव पढ़ें",
      masalaTitle: "स्वयं तैयार किए गए मसाले",
      masalaDesc: "हम कभी भी बाजार के रेडीमेड मसाला पैकेट नहीं खरीदते। सभी गरम मसाले, बिरयानी मसाले और दाल मिश्रण हमारी टीम द्वारा स्वयं भूनकर पीसे जाते हैं।",
      chilliesTitle: "धूप में सुखाई गुंटूर मिर्ची",
      chilliesDesc: "गुंटूर मिर्ची यार्ड से सीधे किसानों से प्राप्त कर धूप में सुखाया जाता है और प्राकृतिक लाल रंग व अद्भुत सुगंध के लिए पत्थर की चक्की में कूटा जाता है।",
      gheeTitle: "100% प्रमाणित शुद्ध घी",
      gheeDesc: "गर्म चावल, काजू बोब्बत्तू, जुन्नू और विशेष पुलाव पर केवल शुद्ध मथा हुआ देसी गाय और भैंस का घी ही उदारता से परोसा जाता है।",
      pricingTitle: "ईमानदार मध्यमवर्गीय मूल्य",
      pricingDesc: "अत्यधिक होटल कमीशन के बिना शाही गुणवत्ता। हमारे कोटेशन का हर रुपया सीधे आपके मेहमानों की थाली में झलकता है।",
      fssaiTitle: "FSSAI लाइसेंस प्राप्त एवं प्रमाणित रसोई",
      govtApproved: "· सरकार द्वारा अनुमोदित",
      fssaiDesc: "प्रत्येक समारोह के लिए 100% खाद्य सुरक्षा अनुपालन, RO जल से खाना बनाना, शुद्ध सामग्री और रसोई कर्मियों की कठोर स्वच्छता।",
    },
    reserveBanner: {
      badge: "शुभ तिथियां पहले से आरक्षित करें",
      title: "कनक दुर्गा कैटरर्स — गुंटूर से पूरे भारत तक प्रामाणिक स्वाद",
      desc: "सन 2000 से संस्थापक श्री पर्वतीसम विश्वनाधुनी के नेतृत्व में। तिथि की तुरंत पुष्टि और नमूना मेन्यू के लिए हमारी डायरेक्ट हेल्पलाइन या व्हाट्सएप पर संपर्क करें।",
      primaryLabel: "मुख्य:",
      altLabel: "वैकल्पिक:",
      exportLabel: "विश्वव्यापी मिठाई व अचार पार्सल",
      emailLabel: "ईमेल:",
      callBtn: "कॉल: 7416122442",
      whatsappBtn: "व्हाट्सएप चैट",
      reviewsBtn: "4.9★ ग्राहक समीक्षाएं",
    },
    footer: {
      aboutTitle: "कनक दुर्गा कैटरर्स",
      aboutDesc: "1 जनवरी 2000 को गुंटूर में श्री पर्वतीसम विश्वनाधुनी द्वारा स्थापित। 26+ गौरवशाली वर्षों से पूरे भारत में 1,000+ संतुष्ट परिवारों को पारंपरिक व्यंजनों, घर के मसालों, गुंटूर मिर्ची और 100% शुद्ध घी से सेवा प्रदान कर रहे हैं।",
      felicitated: "पामुरु के नागरिकों द्वारा सम्मानित",
      clientRatingLink: "1,000+ परिवारों द्वारा 4.9/5.0 रेटिंग (समीक्षाएं देखें)",
      fssaiBadge: "FSSAI लाइसेंस प्राप्त रसोई और खाद्य सुरक्षा मानक अनुपालित",
      dishesTitle: "हमारे प्रमुख व्यंजन",
      dishes: [
        { key: "Panasakaya Palav", label: "पनसकाया पुलाव (कटहल)" },
        { key: "Avakaya & Usirikaya Palav", label: "आवकाया और उसिरिकाया पुलाव" },
        { key: "Pure Colostrum Junnu", label: "शुद्ध कोलोस्ट्रम जुन्नू" },
        { key: "Melt-In-Mouth Kaju Bobbattu", label: "मुंह में घुलने वाला काजू बोब्बत्तू" },
        { key: "Guntur Dum Mutton Biryani", label: "गुंटूर दम मटन बिरयानी" },
        { key: "Palleturu & Pelli Bhojanam", label: "पारंपरिक पल्लेतूरू विवाह भोजन" },
        { key: "Konda Perugu (Thick Earthen Curd)", label: "कोंडा पेरुगु (मिट्टी के बर्तन की गाढ़ी दही)" },
        { key: "Authentic Stone-Ground Roti Pachallu & Karapodulu", label: "सिलबट्टे की गोंगुरा व रोटी पचड़ू" },
      ],
      parcelTitle: "विश्वव्यापी पार्सल और अवसर",
      parcelSub: "वैश्विक अचार व मिठाई निर्यात",
      occasionsList: [
        "चिकन, मटन और झींगा अचार",
        "विवाह और रिसेप्शन भोज",
        "गृहप्रवेश और घर की पूजा",
        "अन्नदानम और पावन समारोह",
        "राजनीतिक रैलियां और सम्मेलन",
      ],
      contactTitle: "डायरेक्ट बुकिंग हॉटलाइन",
      primaryLabel: "मुख्य:",
      altLabel: "वैकल्पिक:",
      whatsappLabel: "व्हाट्सएप:",
      emailLabel: "ईमेल:",
      hqAddress: "गुंटूर (मुख्यालय), आंध्र प्रदेश। पूरे भारत में मोबाइल कैटरिंग सेवा।",
      viewReviewsBtn: "★ हमारी ग्राहक समीक्षाएं देखें",
      copyright: "© 2000 - 2026 कनक दुर्गा कैटरर्स (गुंटूर)। सर्वाधिकार सुरक्षित। संस्थापक: श्री पर्वतीसम विश्वनाधुनी।",
      bottomRating: "4.9★ ग्राहक रेटिंग",
      bottomHotline: "हॉटलाइन 7416122442",
      bottomWhatsapp: "व्हाट्सएप डेस्क",
    },
    floating: {
      whatsapp: "व्हाट्सएप",
      quoteBtn: "इवेंट कोटेशन पाएं",
    },
    modal: {
      kicker: "पावन शुभ अवसर • स्थापना 2000",
      title: "कोटेशन अनुरोध निर्धारित हो गया!",
      refCode: "संदर्भ कोड:",
      transmittedTitle: "संस्थापक डेस्क को प्रेषित",
      transmittedBeforeEmail: "आपकी कार्यक्रम पूछताछ दर्ज कर ली गई है और",
      transmittedAfterEmail: "पर सूचना हेतु भेज दी गई है। श्री पर्वतीसम विश्वनाधुनी और टीम आपके मेन्यू विवरण की समीक्षा करेंगे।",
      clientLabel: "ग्राहक:",
      occasionDateLabel: "अवसर और तिथि:",
      guestsStyleLabel: "अतिथि और शैली:",
      guestsWord: "अतिथि",
      venueLabel: "स्थान / शहर:",
      whatsappBtn: "श्री पर्वतीसम जी को व्हाट्सएप पर विवरण भेजें",
      callBtn: "संस्थापक को सीधे कॉल करें: 7416122442",
      doneBtn: "पूर्ण / विंडो बंद करें",
    },
  },
};
