export type Language = 'en' | 'te' | 'hi' | 'ta' | 'ml';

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
    ourEthos: string;
    faq: string;
    more: string;
    whatsApp: string;
    getQuote: string;
    callLabel: string;
    viewReviewsMobile: string;
  };
  ethos: {
    badge: string;
    title: string;
    para1: string;
    para2: string;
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
    collapseBtn: string;
    expandBtn: string;
    changeCategoryBtn: string;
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
    viewPackagingMenuBtn: string;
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
    callbackReminderHint: string;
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
    storyPara1: string;
    storyPillarsLead: string;
    storyPillars: string[];
    storyPara2: string;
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
  faq: {
    badge: string;
    title: string;
    sub: string;
    expandAll: string;
    collapseAll: string;
    quoteLinkLabel: string;
    items: { question: string; answer: string; hasQuoteLink?: boolean }[];
    bottomPrompt: string;
    callNowBtn: string;
    altCallBtn: string;
    whatsappBtn: string;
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
    selectedItemsLabel: string;
    noSelectedItems: string;
    whatsappBtn: string;
    emailBtn: string;
    calendarReminderBtn: string;
    remindersScheduledTitle: string;
    callBtn: string;
    doneBtn: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    brand: {
      name: "Kanaka Durga Caterers",
      founderLine: "TASTE TRUST TRADITION",
    },
    announcement: {
      est: "Est. Jan 1, 2000 • 26+ Years of Culinary Mastery by Mr. Parvateesam Viswanadhuni",
      worldwide: "Worldwide Sweets & Pickles Export Packaging",
      fssai: "FSSAI Certified & Licensed",
      hotlineLabel: "Hotline:",
      altLabel: "Alt:",
      reviews: "4.8★ Client Reviews",
    },
    nav: {
      home: "Home",
      signatureSpecialities: "Signature Specialities",
      menuList: "Menu",
      worldwideExport: "Worldwide Exports",
      testimonials: "Testimonials",
      allOccasions: "All Occasions",
      founderStory: "Founder Story",
      ourEthos: "Our Ethos",
      faq: "FAQ",
      more: "More",
      whatsApp: "WhatsApp",
      getQuote: "Get Quote",
      callLabel: "Call:",
      viewReviewsMobile: "View 4.8★ Client Reviews",
    },
    ethos: {
      badge: "",
      title: "Our Ethos",
      para1: "",
      para2: "Serving food is never about simply filling plates. When you sit down to feed someone, what you are really offering is an emotion — one of warmth, belonging, and quiet care. Every occasion has its own soul, its own expectation, its own sacred weight, and meeting that begins with understanding what the moment truly asks for. That is why every dish we place before our guests carries our undivided devotion, our respect for the occasion, and the joy of someone being nourished in body and heart. What we offer goes well beyond a meal — it is a gesture of love that stays long after the last morsel is savoured.",
    },
    hero: {
      estBadge: "Established Jan 1, 2000 • 26+ Years of Master Culinary Artistry",
      titlePart1: "Authentic Flavors.",
      titleHighlight: "Pure Ingredients.",
      titlePart2: "Honest Pricing.",
      desc: "From intimate household gatherings to grand weddings and corporate feasts across India, Kanaka Durga Caterers—founded in Guntur by Mr. Parvateesam Viswanadhuni in 1st January 2000. In last 26 years under Parvateesam KDC has done more than 10000+ events. KDC serves unforgettable food made with care. We cook with our own homemade masalas, pure chilli powder, preservative-free ingredients, and pure ghee. KDC is fssai certified.",
      planBudget: "Plan Event Budget",
      whatsappDirect: "WhatsApp 8686865943",
      reviewsLink: "4.8 / 5.0 Client Reviews (67 Reviews)",
      statYears: "26+",
      statYearsSub: "EST. JAN 1, 2000",
      statOccasions: "10,000+",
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
      badge: "Discover KDC Culinary Delights",
      title: "Authentic Catering Menu & Sub-Lists",
      sub: "Explore our traditional delicacies through images and interactive customization. Simply select your preferred add-ons to preview how your curated dish will look before your event.",
      searchPh: "Search dishes, Telugu names, or sub-items (e.g. Minapa Dosa, Pesarattu, Irani Chai, Butter Naan)...",
      allDiet: "All Dishes",
      vegOnly: "Pure Veg",
      nonVegOnly: "Non-Veg",
      allCategories: "All 18 Categories",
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
      collapseBtn: "Collapse",
      expandBtn: "Categories",
      changeCategoryBtn: "Change Category",
    },
    export: {
      badge: "GLOBAL TELUGU TASTE PARCEL",
      title: "Worldwide Sweet, Pickle, Spice & Desi Ghee Delivery with Air-Tight Export Packaging",
      desc: "Craving authentic Guntur flavours abroad? Families across the USA, UK, Canada, Australia, Singapore, and Gulf nations order our preservative-free Guntur Chilli Powder, prior-order Organic Desi Ghee (zero Vanaspati/Dalda), veg & non-veg pickles, powders, and pure ghee sweets in vacuum-sealed leak-proof packs.",
      items: [
        "Guntur Chilli Powder (Preservative-Free)",
        "Organic Desi Ghee (Pre-Order Only · No Vanaspati)",
        "Veg & Non-Veg Guntur Pickles",
        "Artisan Podulu (Spice Powders)",
        "Kaju Bobbattu & Heritage Sweets",
      ],
      cardTitle: "Book National & International Parcel",
      cardSub: "We handle professional airport customs-compliant leak-proof packaging and fast courier dispatch.",
      whatsappBtn: "WhatsApp for Parcel Rates",
      callBtn: "Call Dispatch Desk: 8686865943",
      viewPackagingMenuBtn: "Our Packaging Food Menu",
    },
    testimonials: {
      badge: "VERIFIED CLIENT REVIEWS & TESTIMONIALS",
      title: "Client Experiences & Honest Reviews",
      sub: "Read candid, detailed explanations from families, wedding hosts, and international parcel recipients. Reviews are presented sorted from highest to lower ratings for complete transparency.",
      servedBanner: "Over 10,000+ Celebrations Served Since 2000",
      sortOrder: "Average Rating: 4.8 / 5.0 (67 Reviews)",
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
      desc: "Great celebrations come in every size and budget—and we are here to make yours effortless. Whether you are hosting an intimate 50-guest family gathering or a grand 10,000+ guest celebration, Founder Mr. Parvateesam Viswanadhuni and our master culinary team personally guide you in curating the ideal menu. Together, we handpick a harmonious spread of signature palavs, traditional sweets, authentic podulu, and rich curries tailored precisely to your guests' tastes and your budget.",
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
      callbackReminderHint: "For future dates, two reminders are scheduled for that day: Day-Beginning (7:00 AM IST) & 10 mins before your slot.",
      timeSlots: [
        { value: "Immediate / Any Time", label: "Immediate / Any Time" },
        { value: "08:00 AM - 09:00 AM", label: "08:00 AM - 09:00 AM" },
        { value: "09:00 AM - 10:00 AM", label: "09:00 AM - 10:00 AM" },
        { value: "10:00 AM - 11:00 AM", label: "10:00 AM - 11:00 AM" },
        { value: "11:00 AM - 12:00 PM", label: "11:00 AM - 12:00 PM" },
        { value: "12:00 PM - 01:00 PM", label: "12:00 PM - 01:00 PM" },
        { value: "01:00 PM - 02:00 PM", label: "01:00 PM - 02:00 PM" },
        { value: "02:00 PM - 03:00 PM", label: "02:00 PM - 03:00 PM" },
        { value: "03:00 PM - 04:00 PM", label: "03:00 PM - 04:00 PM" },
        { value: "04:00 PM - 05:00 PM", label: "04:00 PM - 05:00 PM" },
        { value: "05:00 PM - 06:00 PM", label: "05:00 PM - 06:00 PM" },
        { value: "06:00 PM - 07:00 PM", label: "06:00 PM - 07:00 PM" },
        { value: "07:00 PM - 08:00 PM", label: "07:00 PM - 08:00 PM" },
        { value: "08:00 PM - 09:00 PM", label: "08:00 PM - 09:00 PM" },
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
      storyPara1: "Founded on January 1, 2000, by Mr. Parvateesam Viswanadhuni, Kanaka Durga Caterers (KDC) began with a deep love for the art of food. A true gastronomer at heart, Mr. Parvateesam believed that unforgettable cooking doesn’t come from complicated shortcuts—it comes from getting the fundamentals right every single time.",
      storyPillarsLead: "From day one, he established three non-negotiable pillars in the KDC kitchen:",
      storyPillars: [
        "Hygienic surroundings in every stage of preparation",
        "Fresh, farm-picked vegetables sourced daily",
        "Authentic products—from house-ground masalas and pure chilli powder to preservative-free ingredients and pure ghee",
      ],
      storyPara2: "Those simple, steadfast standards made all the difference. Over a span of 26 years, Mr. Parvateesam has personally guided KDC through more than 10,000 events across India—bringing honest pricing, heartfelt hospitality (Atithi Devo Bhava), and authentic Guntur flavors to intimate household ceremonies, grand weddings, and corporate gatherings alike.",
      visionary: "THE VISIONARY CRAFTSMAN",
      founderName: "Mr. Parvateesam Viswanadhuni",
      founderSub: "Founder & Master Chef • Est. January 1, 2000",
      civicTitle: "Civic Felicitations & Honors",
      civicDesc: "Proudly felicitated by the people of Paamuru for successfully orchestrating grand, flawless mega feast events that set the benchmark for Telugu hospitality and punctual service.",
      yearsPurity: "Years of Purity",
      megaFeasts: "Mega Feasts Delivered",
      speakBtn: "Speak with Mr. Parvateesam: 7416122442",
      reviewsBtn: "★ 4.8 Read our clients reviews",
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
    faq: {
      badge: "COMMON QUESTIONS ANSWERED",
      title: "Frequently Asked Questions",
      sub: "Everything families and organizers ask about service areas, guest minimums, tasting sessions, satvik menus, and outstation mobile kitchens.",
      expandAll: "Expand All Answers",
      collapseAll: "Collapse All",
      quoteLinkLabel: "Open Get Quote Form",
      items: [
        {
          question: "Why us?",
          answer: "We love cooking food, we love serving food and we love food.",
        },
        {
          question: "What areas do you serve?",
          answer: "We cater across all districts of Andhra Pradesh, and travel to neighbouring states for large weddings on request.",
        },
        {
          question: "Is there a minimum guest count?",
          answer: "Yes, our standard minimum is 50 guests, though we handle smaller intimate gatherings during off-season.",
        },
        {
          question: "Do you provide serving staff and equipment?",
          answer: "Yes — serving staff, dining tables, chairs, banana leaves, water service, live counters and cleaning crew can all be added to your booking.",
        },
        {
          question: "Can we taste the food before booking?",
          answer: "Depends upon the season. Kindly contact us to schedule a tasting session with us.",
        },
        {
          question: "How do I get a quotation?",
          answer: "Fill in the get quote form, and you can even customize your menu and send it to us through the quotation form. Our team reviews it and calls you with a detailed quotation, usually within 24 hours.",
          hasQuoteLink: true,
        },
        {
          question: "Do you handle pure-veg and satvik requirements?",
          answer: "Yes. We maintain separate vegetarian cooking units and can cook fully satvik menus without onion and garlic.",
        },
        {
          question: "Can you cater bus tours even if there's no proper kitchen along the route?",
          answer: "Yes! Our crew travels ahead in our own support vehicle and sets up a mobile kitchen at your stops, so you won't miss your home-style meals even when you're out of town.",
        },
      ],
      bottomPrompt: "Still unsure about something? Call us any time — we answer 24×7.",
      callNowBtn: "Call 7416122442",
      altCallBtn: "Call 8686865943",
      whatsappBtn: "WhatsApp",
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
      reviewsBtn: "4.8★ Client Testimonials",
    },
    footer: {
      aboutTitle: "Kanaka Durga Caterers",
      aboutDesc: "Founded on January 1, 2000 in Guntur by Mr. Parvateesam Viswanadhuni. Serving 10,000+ satisfied families across India over 26+ glorious years with authentic heritage recipes, self-ground masalas, sun-dried pounded Guntur chillies, and 100% pure ghee.",
      felicitated: "Felicitated by People of Paamuru",
      clientRatingLink: "Rated 4.8/5.0 · 67 Reviews (View Reviews)",
      fssaiBadge: "FSSAI Licensed Kitchen & Food Safety Standards Compliant",
      dishesTitle: "Our Signature Dishes",
      dishes: [
        { key: "Panasakaya Palav", label: "Panasakaya Palav (Jackfruit)" },
        { key: "Avakaya & Usirikaya Palav", label: "Avakaya & Usirikaya Palav" },
        { key: "Eluru Junnu", label: "Eluru Junnu" },
        { key: "Bobbattlu", label: "Bobbattlu" },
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
      viewReviewsBtn: "★ 4.8 Read our clients reviews",
      copyright: "© 2000 - 2026 Kanaka Durga Caterers (Guntur). All rights reserved. Founder: Mr. Parvateesam Viswanadhuni.",
      bottomRating: "4.8★ Client Rating",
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
      selectedItemsLabel: "Selected Menu Items:",
      noSelectedItems: "No specific menu items chosen yet (Full Chef Consultation)",
      whatsappBtn: "Send Quote & Item List via WhatsApp",
      emailBtn: "Send Quote via Email",
      calendarReminderBtn: "Add 2 Callback Reminders to Calendar",
      remindersScheduledTitle: "2 Callback Reminders Scheduled for That Day",
      callBtn: "Call Founder Directly: 7416122442",
      doneBtn: "Done / Close Window",
    },
  },
  te: {
    brand: {
      name: "కనక దుర్గ క్యాటరర్స్",
      founderLine: "రుచి • నమ్మకం • సంప్రదాయం",
    },
    announcement: {
      est: "స్థాపన: జనవరి 1, 2000 • శ్రీ పార్వతీశం విశ్వనాధుని గారి 26+ ఏళ్ల పాక కళా నైపుణ్యం",
      worldwide: "ప్రపంచవ్యాప్తంగా స్వీట్లు & పచ్చళ్ళ ఎగుమతి ప్యాకింగ్",
      fssai: "FSSAI సర్టిఫైడ్ & లైసెన్స్‌డ్ వంటశాల",
      hotlineLabel: "హాట్‌లైన్:",
      altLabel: "ఇతర నంబర్:",
      reviews: "4.8★ కస్టమర్ రివ్యూలు",
    },
    nav: {
      home: "హోమ్",
      signatureSpecialities: "ప్రత్యేక వంటకాలు",
      menuList: "మెనూ",
      worldwideExport: "విదేశీ ఎగుమతులు",
      testimonials: "అభిప్రాయాలు",
      allOccasions: "శుభకార్యాలు",
      founderStory: "వ్యవస్థాపకుని ప్రస్థానం",
      ourEthos: "మా ఆదర్శం (Ethos)",
      faq: "సందేహాలు",
      more: "మరిన్ని",
      whatsApp: "వాట్సాప్",
      getQuote: "కొటేషన్ పొందండి",
      callLabel: "కాల్:",
      viewReviewsMobile: "4.8★ కస్టమర్ రివ్యూలు చూడండి",
    },
    ethos: {
      badge: "",
      title: "మా ఆదర్శం (Our Ethos)",
      para1: "",
      para2: "కానీ అన్నం వడ్డించడం అనేది కేవలం ప్లేట్లు నింపడం మాత్రమే కాదు. మీరు ఒకరికి భోజనం వడ్డిస్తున్నారంటే, మీరు అందిస్తున్నది ఒక అనుభూతి — ఆప్యాయత, అనుబంధం మరియు నిశ్శబ్ద శ్రద్ధ. ప్రతి శుభకార్యానికి ఒక ఆత్మ, ఒక అంచనా, ఒక పవిత్ర బాధ్యత ఉంటాయి; ఆ సందర్భానికి నిజంగా ఏమి అవసరమో అర్థం చేసుకోవడంతోనే అది మొదలవుతుంది. అందుకే మా అతిథుల ముందు ఉంచే ప్రతి వంటకంలో మా అంకితభావం, ఆ వేడుకపై గౌరవం మరియు శరీరాన్ని, మనసును తృప్తిపరచే ఆనందం నిండి ఉంటాయి. మేము అందించేది కేవలం భోజనం మాత్రమే కాదు — చివరి ముద్ద రుచి చూసిన చాలా కాలం తర్వాత కూడా నిలిచిపోయే ప్రేమపూర్వక జ్ఞాపకం.",
    },
    hero: {
      estBadge: "జనవరి 1, 2000 నుండి • 26+ సంవత్సరాల మహోన్నత పాక కళా నైపుణ్యం",
      titlePart1: "అసలైన రుచులు.",
      titleHighlight: "స్వచ్ఛమైన దినుసులు.",
      titlePart2: "న్యాయమైన ధరలు.",
      desc: "చిన్న కుటుంబ వేడుకల నుండి భారతదేశవ్యాప్తంగా జరిగే భారీ వివాహాలు మరియు కార్పొరేట్ విందుల వరకు, గుంటూరులో జనవరి 1, 2000న శ్రీ పార్వతీశం విశ్వనాధుని గారిచే స్థాపించబడిన కనక దుర్గ క్యాటరర్స్, గత 26 సంవత్సరాలలో 10,000+ పైగా వేడుకలను నిర్వహించింది. మేము మా సొంత ఇంట్లో తయారుచేసిన మసాలాలు, స్వచ్ఛమైన మిరప కారం, ప్రిజర్వేటివ్స్ లేని దినుసులు మరియు స్వచ్ఛమైన నెయ్యితో ఎంతో శ్రద్ధతో వంట చేస్తాము. KDC FSSAI సర్టిఫైడ్.",
      planBudget: "ఈవెంట్ బడ్జెట్ ప్లాన్ చేయండి",
      whatsappDirect: "వాట్సాప్ 8686865943",
      reviewsLink: "4.8 / 5.0 కస్టమర్ రివ్యూలు (67)",
      statYears: "26+ ఏళ్లు",
      statYearsSub: "స్థాపన: జనవరి 1, 2000",
      statOccasions: "10,000+",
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
      badge: "KDC పాక కళా రుచులను ఆస్వాదించండి • 18 విభాగాలు",
      title: "మా పూర్తి తెలుగు విందు మెనూ & వంటకాల సబ్-లిస్ట్",
      sub: "చిత్రాలు మరియు ఇంటరాక్టివ్ కస్టమైజేషన్‌తో మా సంప్రదాయ వంటకాలను అన్వేషించండి. మీ వేడుకకు ముందే మీ వంటకం ఎలా ఉంటుందో చూడటానికి మీకు ఇష్టమైన యాడ్-ఆన్లను ఎంచుకోండి.",
      searchPh: "వంటకాలు లేదా విభాగాలు వెతకండి (ఉదా. మినప దోస, ఇరానీ ఛాయ్, బటర్ నాన్, ఆవకాయ)...",
      allDiet: "అన్నీ",
      vegOnly: "శాకాహారం",
      nonVegOnly: "మాంసాహారం",
      allCategories: "అన్ని 18 విభాగాలు",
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
      collapseBtn: "కుదించు",
      expandBtn: "విభాగాలు",
      changeCategoryBtn: "విభాగం మార్చండి",
    },
    export: {
      badge: "ప్రపంచవ్యాప్తంగా తెలుగు రుచుల పార్సిల్",
      title: "అంతర్జాతీయ ఎయిర్-టైట్ ప్యాకింగ్‌తో మిర్చి పొడి, దేశీ నెయ్యి, పచ్చళ్ళు & స్వీట్ల డెలివరీ",
      desc: "విదేశాల్లో అసలైన గుంటూరు రుచులను కోరుకుంటున్నారా? ప్రిజర్వేటివ్స్ లేని గుంటూరు మిర్చి పొడి, వనస్పతి/డాల్డా లేని స్వచ్ఛమైన దేశీ నెయ్యి (ముందస్తు ఆర్డర్‌పై మాత్రమే), వెజ్ & నాన్-వెజ్ పచ్చళ్ళు, పొడులు మరియు స్వీట్లను 100% లీక్-ప్రూఫ్ ప్యాకింగ్‌లో పంపిస్తాము.",
      items: [
        "గుంటూరు మిర్చి పొడి (ప్రిజర్వేటివ్స్ లేనిది)",
        "ఆర్గానిక్ దేశీ నెయ్యి (ముందస్తు ఆర్డర్‌పై మాత్రమే)",
        "వెజ్ & నాన్-వెజ్ గుంటూరు పచ్చళ్ళు",
        "సంప్రదాయ పొడులు & మసాలాలు",
        "కాజు బొబ్బట్లు & తెలుగు స్వీట్లు",
      ],
      cardTitle: "జాతీయ & అంతర్జాతీయ పార్సిల్ బుక్ చేయండి",
      cardSub: "విమానాశ్రయ కస్టమ్స్ నిబంధనలకు అనుగుణంగా లీక్-ప్రూఫ్ ప్యాకింగ్ మరియు వేగవంతమైన కొరియర్ పంపిణీ మా బాధ్యత.",
      whatsappBtn: "పార్సిల్ ధరల కోసం వాట్సాప్ చేయండి",
      callBtn: "పార్సిల్ డెస్క్‌కు కాల్: 8686865943",
      viewPackagingMenuBtn: "మా ప్యాకేజింగ్ ఫుడ్ మెనూ",
    },
    testimonials: {
      badge: "ధృవీకరించబడిన కస్టమర్ల అభిప్రాయాలు",
      title: "కస్టమర్ల అనుభవాలు & నిజమైన అభిప్రాయాలు",
      sub: "కుటుంబాలు, వివాహ ఆతిథ్యకర్తలు మరియు విదేశీ పార్సిల్ వినియోగదారుల నిజాయితీగల వివరణలు. పూర్తి పారదర్శకత కోసం అత్యధిక రేటింగ్ నుండి క్రమంలో చూపబడినవి.",
      servedBanner: "2000 నుండి 10,000+ పైగా శుభకార్యాలకు సేవలు",
      sortOrder: "సగటు రేటింగ్: 4.8 / 5.0 (67 రివ్యూలు)",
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
      desc: "ప్రతి వేడుకకూ తగిన బడ్జెట్ మరియు స్థాయిలో మేము మీ ప్రయాణాన్ని సులభతరం చేస్తాము. 50 మంది కుటుంబ వేడుక అయినా, 10,000+ మంది అతిథుల మహా వేడుక అయినా, వ్యవస్థాపకులు శ్రీ పార్వతీశం విశ్వనాధుని గారు మరియు మా ప్రధాన బృందం మీ అతిథుల అభిరుచికి, బడ్జెట్‌కు తగిన పలావ్‌లు, స్వీట్లు, పొడులు మరియు కూరలను వ్యక్తిగతంగా ఎంపిక చేయడంలో సహాయపడతారు.",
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
      sub: "మీ వేడుక వివరాలను తెలియజేయండి. శ్రీ పార్వతీశం విశ్వనాధుని గారి బృందం సరైన మెనూ మరియు అందుబాటు బడ్జెట్ అంచనాను అందిస్తుంది.",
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
      callbackReminderHint: "భవిష్యత్ తేదీ అయితే ఆ రోజు 2 రిమైండర్లు పంపబడతాయి: ఉదయం 7:00 గంటలకు & కాల్ సమయానికి 10 నిమిషాల ముందు.",
      timeSlots: [
        { value: "Immediate / Any Time", label: "వెంటనే / ఎప్పుడైనా" },
        { value: "08:00 AM - 09:00 AM", label: "08:00 AM - 09:00 AM" },
        { value: "09:00 AM - 10:00 AM", label: "09:00 AM - 10:00 AM" },
        { value: "10:00 AM - 11:00 AM", label: "10:00 AM - 11:00 AM" },
        { value: "11:00 AM - 12:00 PM", label: "11:00 AM - 12:00 PM" },
        { value: "12:00 PM - 01:00 PM", label: "12:00 PM - 01:00 PM" },
        { value: "01:00 PM - 02:00 PM", label: "01:00 PM - 02:00 PM" },
        { value: "02:00 PM - 03:00 PM", label: "02:00 PM - 03:00 PM" },
        { value: "03:00 PM - 04:00 PM", label: "03:00 PM - 04:00 PM" },
        { value: "04:00 PM - 05:00 PM", label: "04:00 PM - 05:00 PM" },
        { value: "05:00 PM - 06:00 PM", label: "05:00 PM - 06:00 PM" },
        { value: "06:00 PM - 07:00 PM", label: "06:00 PM - 07:00 PM" },
        { value: "07:00 PM - 08:00 PM", label: "07:00 PM - 08:00 PM" },
        { value: "08:00 PM - 09:00 PM", label: "08:00 PM - 09:00 PM" },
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
      next1Desc: "శ్రీ పార్వతీశం విశ్వనాధుని గారు మీ అవసరాలను స్వయంగా పరిశీలిస్తారు.",
      next2Title: "పారదర్శక వివరమైన ధర:",
      next2Desc: "ఎలాంటి దాచిన హోటల్ కమీషన్లు లేకుండా ప్లేట్ వారీగా స్పష్టమైన అంచనా.",
      next3Title: "100% స్వచ్ఛమైన నెయ్యి & మసాలాలు:",
      next3Desc: "ప్రతి విందుకు ఇంట్లో నూరిన మసాలాలు మరియు స్వచ్ఛమైన చిలికిన నెయ్యితో వంట.",
      privacyNote: "FSSAI లైసెన్స్‌డ్ వంటశాల. స్పామ్ ఉండదు, కేవలం గౌరవప్రదమైన పాకశాస్త్ర మార్గదర్శనం మాత్రమే.",
    },
    founder: {
      badge: "సంప్రదాయం & స్వచ్ఛతే ప్రథమం",
      title: "26 ఏళ్ల రాజీలేని రుచి, ఇంట్లో దంచిన మసాలాలు & మనస్ఫూర్తి ఆతిథ్యం",
      desc: "జనవరి 1, 2000న గుంటూరులో శ్రీ పార్వతీశం విశ్వనాధుని గారు ఒకే ఒక ప్రతిజ్ఞతో కనక దుర్గ క్యాటరర్స్‌ను స్థాపించారు: \"ముడిసరుకుల్లో ఎన్నడూ రాజీ పడకూడదు, కృత్రిమ రంగులు లేదా రసాయనాలు కలపకూడదు, ప్రతి వేడుకనూ మన సొంత ఇంట్లో పెళ్లిలా భావించి వండాలి.\"",
      storyPara1: "జనవరి 1, 2000న శ్రీ పార్వతీశం విశ్వనాధుని గారిచే స్థాపించబడిన కనక దుర్గ క్యాటరర్స్ (KDC), వంట కళపై ఉన్న అపారమైన ప్రేమతో మొదలైంది. హృదయపూర్వకమైన భోజన ప్రియుడైన శ్రీ పార్వతీశం గారు, మరపురాని వంట ఎప్పుడూ కృత్రిమ షార్ట్‌కట్లతో రాదని — ప్రతిసారీ మూల సూత్రాలను సరిగ్గా పాటించడం ద్వారానే వస్తుందని గట్టిగా నమ్మారు.",
      storyPillarsLead: "మొదటి రోజు నుండే ఆయన KDC వంటశాలలో మూడు రాజీలేని మూలస్తంభాలను నెలకొల్పారు:",
      storyPillars: [
        "వంట తయారీలోని ప్రతి దశలోనూ పరిశుభ్రమైన వాతావరణం",
        "ప్రతిరోజూ పొలాల నుండి సేకరించిన తాజా కూరగాయలు",
        "అసలైన ఉత్పత్తులు — ఇంట్లో దంచిన మసాలాలు మరియు స్వచ్ఛమైన మిరప కారం నుండి ప్రిజర్వేటివ్స్ లేని దినుసులు మరియు స్వచ్ఛమైన నెయ్యి వరకు",
      ],
      storyPara2: "ఆ సరళమైన, దృఢమైన ప్రమాణాలే గొప్ప మార్పును తీసుకువచ్చాయి. 26 సంవత్సరాల సుదీర్ఘ ప్రయాణంలో, శ్రీ పార్వతీశం గారు భారతదేశవ్యాప్తంగా 10,000కు పైగా శుభకార్యాలను స్వయంగా నడిపించారు — చిన్న కుటుంబ వేడుకల నుండి భారీ వివాహాలు మరియు కార్పొరేట్ విందుల వరకు న్యాయమైన ధరలు, హృదయపూర్వక ఆతిథ్యం (అతిథి దేవో భవ), మరియు అసలైన గుంటూరు రుచులను అందించారు.",
      visionary: "దార్శనిక పాక కళా తపస్వి",
      founderName: "శ్రీ పార్వతీశం విశ్వనాధుని",
      founderSub: "వ్యవస్థాపకులు & ప్రధాన చెఫ్ • స్థాపన: జనవరి 1, 2000",
      civicTitle: "పౌర సన్మానాలు & పురస్కారాలు",
      civicDesc: "తెలుగు ఆతిథ్యానికి మరియు సమయపాలనకు నిదర్శనంగా నిలిచిన భవ్యమైన మహా విందులను అద్భుతంగా నిర్వహించినందుకు పామూరు ప్రజలచే గర్వంగా సత్కరించబడ్డారు.",
      yearsPurity: "సంవత్సరాల నాణ్యత",
      megaFeasts: "విజయవంతమైన మహా విందులు",
      speakBtn: "శ్రీ పార్వతీశం గారితో మాట్లాడండి: 7416122442",
      reviewsBtn: "★ 4.8 మా కస్టమర్ల రివ్యూలు చదవండి",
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
    faq: {
      badge: "సాధారణ సందేహాలకు సమాధానాలు",
      title: "తరచుగా అడిగే ప్రశ్నలు (FAQ)",
      sub: "సేవా ప్రాంతాలు, కనీస అతిథుల సంఖ్య, రుచి పరీక్ష, సాత్విక వంటకాలు మరియు ప్రయాణ మొబైల్ కిచెన్ గురించి పూర్తి వివరాలు.",
      expandAll: "అన్ని సమాధానాలు చూడండి",
      collapseAll: "అన్నీ మూయండి",
      quoteLinkLabel: "కొటేషన్ ఫారం తెరవండి",
      items: [
        {
          question: "మమ్మల్నే ఎందుకు ఎంచుకోవాలి? (Why us?)",
          answer: "మాకు వంట చేయడం అంటే ఇష్టం, అతిథులకు ప్రేమతో వడ్డించడం అంటే ఇష్టం, మరియు స్వచ్ఛమైన ఆహారం అంటే ప్రాణం.",
        },
        {
          question: "మీరు ఏయే ప్రాంతాల్లో క్యాటరింగ్ సేవలు అందిస్తారు?",
          answer: "మేము ఆంధ్రప్రదేశ్‌లోని అన్ని జిల్లాలలో క్యాటరింగ్ సేవలు అందిస్తాము, అలాగే అభ్యర్థన మేరకు పొరుగు రాష్ట్రాలలో జరిగే పెద్ద వివాహాలకు కూడా వస్తాము.",
        },
        {
          question: "కనీస అతిథుల సంఖ్య ఎంత ఉండాలి?",
          answer: "మా సాధారణ కనీస పరిమితి 50 మంది అతిథులు, అయితే ఆఫ్-సీజన్ సమయాల్లో అంతకంటే తక్కువ మంది చిన్న కుటుంబ వేడుకలకు కూడా సేవలు అందిస్తాము.",
        },
        {
          question: "వడ్డించే సిబ్బంది మరియు సామాగ్రిని మీరే ఏర్పాటు చేస్తారా?",
          answer: "అవును — వడ్డించే సిబ్బంది, డైనింగ్ టేబుల్స్, కుర్చీలు, అరిటాకులు, త్రాగునీటి సేవ, లైవ్ కౌంటర్లు మరియు శుభ్రపరిచే బృందాన్ని మీ బుకింగ్‌లో చేర్చవచ్చు.",
        },
        {
          question: "బుకింగ్ చేసుకునే ముందు భోజనం రుచి చూడవచ్చా?",
          answer: "అది సీజన్‌పై ఆధారపడి ఉంటుంది. టేస్టింగ్ సెషన్ షెడ్యూల్ చేయడానికి దయచేసి మమ్మల్ని సంప్రదించండి.",
        },
        {
          question: "కొటేషన్ (ధర అంచనా) ఎలా పొందాలి?",
          answer: "వెబ్‌సైట్‌లోని గెట్ కొటేషన్ ఫారం పూర్తి చేయండి; మీకు ఇష్టమైన మెనూను కూడా కస్టమైజ్ చేసి ఫారం ద్వారా మాకు పంపవచ్చు. మా బృందం దానిని పరిశీలించి సాధారణంగా 24 గంటల్లోపు పూర్తి కొటేషన్ వివరాలతో మీకు కాల్ చేస్తుంది.",
          hasQuoteLink: true,
        },
        {
          question: "పూర్తి శాకాహార మరియు సాత్విక నియమాలను పాటిస్తారా?",
          answer: "అవును. మేము శాకాహార వంట కోసం ప్రత్యేక వంట విభాగాలను నిర్వహిస్తాము మరియు ఉల్లి, వెల్లుల్లి లేకుండా పూర్తి సాత్విక మెనూను సిద్ధం చేస్తాము.",
        },
        {
          question: "మార్గమధ్యలో సరైన వంటశాల లేకపోయినా బస్సు యాత్రలకు క్యాటరింగ్ చేస్తారా?",
          answer: "అవును! మా బృందం మా సొంత సహాయ వాహనంలో ముందుగానే ప్రయాణించి మీ ఆగే ప్రదేశాలలో మొబైల్ కిచెన్‌ను ఏర్పాటు చేస్తుంది, కాబట్టి మీరు ఊరి బయట ఉన్నా ఇంటి తరహా భోజనాన్ని మిస్ అవ్వరు.",
        },
      ],
      bottomPrompt: "ఇంకా ఏదైనా సందేహం ఉందా? ఎప్పుడైనా మాకు కాల్ చేయండి — మేము 24×7 అందుబాటులో ఉంటాము.",
      callNowBtn: "కాల్ 7416122442",
      altCallBtn: "కాల్ 8686865943",
      whatsappBtn: "వాట్సాప్",
    },
    reserveBanner: {
      badge: "శుభముహూర్త తేదీలను ముందే రిజర్వ్ చేసుకోండి",
      title: "కనక దుర్గ క్యాటరర్స్ — గుంటూరు నుండి భారతదేశం అంతటా అసలైన రుచులు",
      desc: "2000 నుండి వ్యవస్థాపకులు శ్రీ పార్వతీశం విశ్వనాధుని గారి సారథ్యంలో. తక్షణ తేదీల నిర్ధారణ మరియు మెనూ వివరాల కోసం మా హాట్‌లైన్లకు కాల్ చేయండి లేదా వాట్సాప్ చేయండి.",
      primaryLabel: "ప్రధాన నంబర్:",
      altLabel: "ప్రత్యామ్నాయ నంబర్:",
      exportLabel: "ప్రపంచవ్యాప్త స్వీట్ & పచ్చళ్ళ పార్సిల్స్",
      emailLabel: "ఇమెయిల్:",
      callBtn: "కాల్ చేయండి: 7416122442",
      whatsappBtn: "వాట్సాప్ చాట్",
      reviewsBtn: "4.8★ కస్టమర్ల అభిప్రాయాలు",
    },
    footer: {
      aboutTitle: "కనక దుర్గ క్యాటరర్స్",
      aboutDesc: "జనవరి 1, 2000న గుంటూరులో శ్రీ పార్వతీశం విశ్వనాధుని గారిచే స్థాపించబడింది. 26+ సంవత్సరాలుగా 10,000+ పైగా సంతృప్తికర కుటుంబాలకు ఇంటి మసాలాలు, గుంటూరు మిర్చి మరియు 100% స్వచ్ఛమైన నెయ్యితో సంప్రదాయ ఆతిథ్యం అందిస్తున్నాము.",
      felicitated: "పామూరు ప్రజలచే ఘన సన్మానం",
      clientRatingLink: "4.8/5.0 రేటింగ్ · 67 రివ్యూలు (చూడండి)",
      fssaiBadge: "FSSAI లైసెన్స్‌డ్ కిచెన్ & ఆహార భద్రతా ప్రమాణాలు",
      dishesTitle: "మా ప్రత్యేక వంటకాలు",
      dishes: [
        { key: "Panasakaya Palav", label: "పనసకాయ పలావ్" },
        { key: "Avakaya & Usirikaya Palav", label: "ఆవకాయ & ఉసిరికాయ పలావ్" },
        { key: "Eluru Junnu", label: "ఏలూరు జున్ను" },
        { key: "Bobbattlu", label: "బొబ్బట్లు" },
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
      viewReviewsBtn: "★ 4.8 మా కస్టమర్ల రివ్యూలు చదవండి",
      copyright: "© 2000 - 2026 కనక దుర్గ క్యాటరర్స్ (గుంటూరు). సర్వ హక్కులు ప్రత్యేకించబడినవి. వ్యవస్థాపకులు: శ్రీ పార్వతీశం విశ్వనాధుని.",
      bottomRating: "4.8★ కస్టమర్ రేటింగ్",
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
      transmittedAfterEmail: "కు పంపబడ్డాయి. శ్రీ పార్వతీశం విశ్వనాధుని గారు మరియు బృందం మీ మెనూ వివరాలను పరిశీలిస్తారు.",
      clientLabel: "పేరు:",
      occasionDateLabel: "వేడుక & తేదీ:",
      guestsStyleLabel: "అతిథులు & మెనూ:",
      guestsWord: "మంది అతిథులు",
      venueLabel: "ప్రాంతం / నగరం:",
      selectedItemsLabel: "ఎంచుకున్న మెనూ వంటకాలు:",
      noSelectedItems: "ప్రత్యేక వంటకాలు ఎంచుకోలేదు (పూర్తి చెఫ్ సలహా)",
      whatsappBtn: "వంటకాల జాబితాతో వాట్సాప్ ద్వారా పంపండి",
      emailBtn: "ఇమెయిల్ ద్వారా కొటేషన్ పంపండి",
      calendarReminderBtn: "క్యాలెండర్‌లో 2 కాల్ రిమైండర్లు జోడించండి",
      remindersScheduledTitle: "ఆ రోజు కోసం 2 కాల్‌బ్యాక్ రిమైండర్లు షెడ్యూల్ అయ్యాయి",
      callBtn: "నేరుగా కాల్ చేయండి: 7416122442",
      doneBtn: "పూర్తయింది / మూసివేయండి",
    },
  },
  hi: {
    brand: {
      name: "कनक दुर्गा कैटरर्स",
      founderLine: "स्वाद • विश्वास • परंपरा",
    },
    announcement: {
      est: "स्थापना: 1 जनवरी 2000 • श्री पार्वतीसम विश्वनाधुनी द्वारा 26+ वर्षों की पाक कला उत्कृष्टता",
      worldwide: "दुनिया भर में मिठाई व अचार की निर्यात पैकेजिंग",
      fssai: "FSSAI प्रमाणित और लाइसेंस प्राप्त रसोई",
      hotlineLabel: "हॉटलाइन:",
      altLabel: "वैकल्पिक:",
      reviews: "4.8★ ग्राहक समीक्षाएं",
    },
    nav: {
      home: "होम",
      signatureSpecialities: "प्रमुख व्यंजन",
      menuList: "मेन्यू",
      worldwideExport: "विश्वव्यापी निर्यात",
      testimonials: "ग्राहक समीक्षाएं",
      allOccasions: "सभी शुभ अवसर",
      founderStory: "संस्थापक की कहानी",
      ourEthos: "हमारा आदर्श (Our Ethos)",
      faq: "सवाल-जवाब",
      more: "और अधिक",
      whatsApp: "व्हाट्सएप",
      getQuote: "कोटेशन प्राप्त करें",
      callLabel: "कॉल:",
      viewReviewsMobile: "4.8★ ग्राहक समीक्षाएं देखें",
    },
    ethos: {
      badge: "",
      title: "हमारा आदर्श (Our Ethos)",
      para1: "",
      para2: "भोजन परोसना केवल थालियां भरने के बारे में कभी नहीं होता। जब आप किसी को भोजन कराने बैठते हैं, तो वास्तव में आप एक भावना अर्पित करते हैं — अपनापन, आत्मीयता और शांत देखभाल की भावना। हर अवसर की अपनी आत्मा, अपनी अपेक्षा और अपनी पवित्र गरिमा होती है, और उसे निभाने की शुरुआत यह समझने से होती है कि वह क्षण वास्तव में क्या चाहता है। इसीलिए हम अपने मेहमानों के सामने जो भी व्यंजन रखते हैं, उसमें हमारी अटूट निष्ठा, अवसर के प्रति सम्मान और किसी के तन-मन को तृप्त करने का आनंद समाहित होता है। हम जो अर्पित करते हैं वह केवल भोजन से कहीं बढ़कर है — यह प्रेम का एक ऐसा भाव है जो आखिरी निवाले का स्वाद लेने के बहुत बाद तक भी मन में बसा रहता है।",
    },
    hero: {
      estBadge: "1 जनवरी 2000 से स्थापित • 26+ वर्षों की पाक कला उत्कृष्टता",
      titlePart1: "प्रामाणिक स्वाद.",
      titleHighlight: "शुद्ध सामग्री.",
      titlePart2: "ईमानदार मूल्य.",
      desc: "छोटे पारिवारिक मिलन से लेकर पूरे भारत में भव्य विवाहों और कॉर्पोरेट भोजों तक, गुंटूर में 1 जनवरी 2000 को श्री पार्वतीसम विश्वनाधुनी द्वारा स्थापित कनक दुर्गा कैटरर्स ने पिछले 26 वर्षों में 10,000+ से अधिक कार्यक्रम किए हैं। हम अपने घर के बने मसालों, शुद्ध मिर्च पाउडर, बिना प्रिज़र्वेटिव सामग्री और शुद्ध देसी घी से पूरे प्रेम के साथ अविस्मरणीय भोजन पकाते हैं। KDC FSSAI प्रमाणित है।",
      planBudget: "इवेंट बजट प्लान करें",
      whatsappDirect: "व्हाट्सएप 8686865943",
      reviewsLink: "4.8 / 5.0 ग्राहक समीक्षाएं (67)",
      statYears: "26+",
      statYearsSub: "स्थापना 1 जन 2000",
      statOccasions: "10,000+",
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
      badge: "KDC के प्रामाणिक व्यंजनों की खोज करें • 18 श्रेणियां",
      title: "संपूर्ण कैटरिंग मेन्यू और सब-लिस्ट",
      sub: "हाई-रिज़ॉल्यूशन फोटो और इंटरैक्टिव विकल्पों के साथ हमारे पारंपरिक व्यंजनों को देखें। अपने आयोजन से पहले व्यंजन का स्वरूप देखने के लिए बस अपनी पसंद के ऐड-ऑन चुनें।",
      searchPh: "व्यंजन या उप-आइटम खोजें (जैसे मिनपा दोसा, ईरानी चाय, बटर नान, आवकाया)...",
      allDiet: "सभी व्यंजन",
      vegOnly: "शुद्ध शाकाहारी",
      nonVegOnly: "मांसाहारी",
      allCategories: "सभी 18 श्रेणियां",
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
      collapseBtn: "समेटें",
      expandBtn: "श्रेणियां",
      changeCategoryBtn: "श्रेणी बदलें",
    },
    export: {
      badge: "विश्वव्यापी तेलुगु स्वाद पार्सल",
      title: "प्रमाणित एयर-टाइट पैकेजिंग के साथ मिर्च पाउडर, देसी घी, अचार व मिठाइयों का विश्वव्यापी निर्यात",
      desc: "विदेश में असली गुंटूर स्वाद चाहते हैं? हम अमेरिका, ब्रिटेन, कनाडा, ऑस्ट्रेलिया, सिंगापुर और खाड़ी देशों में बिना प्रिज़र्वेटिव गुंटूर मिर्च पाउडर, वनस्पति/डालडा रहित शुद्ध देसी घी (केवल अग्रिम ऑर्डर पर), वेज व नॉन-वेज अचार, पोड़ी पाउडर और देसी घी की मिठाइयां भेजते हैं।",
      items: [
        "गुंटूर मिर्च पाउडर (बिना प्रिज़र्वेटिव)",
        "शुद्ध देसी घी (केवल अग्रिम ऑर्डर • कोई डालडा नहीं)",
        "वेज और नॉन-वेज गुंटूर अचार",
        "पारंपरिक पोड़ी (मसाला पाउडर)",
        "काजू बोब्बत्तू व शुद्ध घी मिठाइयां",
      ],
      cardTitle: "राष्ट्रीय व अंतर्राष्ट्रीय पार्सल बुक करें",
      cardSub: "हम एयरपोर्ट कस्टम नियमों के अनुरूप पेशेवर लीक-प्रूफ पैकेजिंग और तेज़ कूरियर डिस्पैच की पूरी व्यवस्था करते हैं।",
      whatsappBtn: "पार्सल दरों के लिए व्हाट्सएप करें",
      callBtn: "डिस्पैच डेस्क पर कॉल: 8686865943",
      viewPackagingMenuBtn: "हमारा पैकेजिंग फ़ूड मेन्यू",
    },
    testimonials: {
      badge: "सत्यापित ग्राहक समीक्षाएं और अनुभव",
      title: "ग्राहकों के अनुभव और सच्ची समीक्षाएं",
      sub: "परिवारों, विवाह आयोजकों और अंतर्राष्ट्रीय पार्सल ग्राहकों के विस्तृत अनुभव पढ़ें। पूर्ण पारदर्शिता के लिए समीक्षाएं उच्चतम से निम्नतम रेटिंग के क्रम में दी गई हैं।",
      servedBanner: "सन 2000 से 10,000+ से अधिक उत्सवों में सेवा",
      sortOrder: "औसत रेटिंग: 4.8 / 5.0 (67 समीक्षाएं)",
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
      desc: "हर आकार और बजट का उत्सव खास होता है—और हम इसे आपके लिए सहज बनाते हैं। चाहे 50 मेहमानों का पारिवारिक मिलन हो या 10,000+ मेहमानों का भव्य उत्सव, संस्थापक श्री पार्वतीसम विश्वनाधुनी और हमारी पाक टीम आपके मेहमानों के स्वाद व बजट के अनुरूप सिग्नेचर पुलाव, पारंपरिक मिठाइयां, पोड़ी और करियों का श्रेष्ठ मेन्यू चुनने में व्यक्तिगत मार्गदर्शन करती है।",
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
      sub: "अपने उत्सव के बारे में बताएं। श्री पार्वतीसम विश्वनाधुनी और टीम आपके लिए सही मेन्यू और ईमानदार, बजट-अनुकूल अनुमान तैयार करेगी।",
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
      callbackReminderHint: "आगे की तिथि होने पर उस दिन 2 रिमाइंडर भेजे जाएंगे: सुबह 7:00 बजे और कॉल स्लॉट से 10 मिनट पहले।",
      timeSlots: [
        { value: "Immediate / Any Time", label: "तुरंत / किसी भी समय" },
        { value: "08:00 AM - 09:00 AM", label: "08:00 AM - 09:00 AM" },
        { value: "09:00 AM - 10:00 AM", label: "09:00 AM - 10:00 AM" },
        { value: "10:00 AM - 11:00 AM", label: "10:00 AM - 11:00 AM" },
        { value: "11:00 AM - 12:00 PM", label: "11:00 AM - 12:00 PM" },
        { value: "12:00 PM - 01:00 PM", label: "12:00 PM - 01:00 PM" },
        { value: "01:00 PM - 02:00 PM", label: "01:00 PM - 02:00 PM" },
        { value: "02:00 PM - 03:00 PM", label: "02:00 PM - 03:00 PM" },
        { value: "03:00 PM - 04:00 PM", label: "03:00 PM - 04:00 PM" },
        { value: "04:00 PM - 05:00 PM", label: "04:00 PM - 05:00 PM" },
        { value: "05:00 PM - 06:00 PM", label: "05:00 PM - 06:00 PM" },
        { value: "06:00 PM - 07:00 PM", label: "06:00 PM - 07:00 PM" },
        { value: "07:00 PM - 08:00 PM", label: "07:00 PM - 08:00 PM" },
        { value: "08:00 PM - 09:00 PM", label: "08:00 PM - 09:00 PM" },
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
      next1Desc: "श्री पार्वतीसम विश्वनाधुनी जी स्वयं आपकी आवश्यकताओं की समीक्षा करते हैं।",
      next2Title: "पारदर्शी विस्तृत मूल्य:",
      next2Desc: "बिना किसी छिपे होटल कमीशन के प्रति-प्लेट स्पष्ट विवरण।",
      next3Title: "100% शुद्ध घी और मसाले:",
      next3Desc: "हर भोज के लिए ताजे पिसे मसाले और प्रमाणित मथा हुआ घी।",
      privacyNote: "FSSAI लाइसेंस प्राप्त रसोई। कोई स्पैम नहीं, केवल सम्मानजनक पाक मार्गदर्शन।",
    },
    founder: {
      badge: "विरासत और पवित्रता सर्वप्रथम",
      title: "26 वर्षों का अटूट स्वाद, घर के मसाले और सच्चा आतिथ्य",
      desc: "1 जनवरी 2000 को श्री पार्वतीसम विश्वनाधुनी जी ने गुंटूर में एक ही संकल्प के साथ कनक दुर्गा कैटरर्स की नींव रखी: \"कच्ची सामग्री में कभी समझौता नहीं करना, कृत्रिम रंग या रसायन नहीं डालना और हर उत्सव को अपने परिवार के विवाह की तरह पकाना।\"",
      storyPara1: "1 जनवरी 2000 को श्री पार्वतीसम विश्वनाधुनी जी द्वारा स्थापित कनक दुर्गा कैटरर्स (KDC) की शुरुआत भोजन की कला के प्रति गहरे प्रेम के साथ हुई। दिल से सच्चे पाक-प्रेमी श्री पार्वतीसम जी का मानना था कि अविस्मरणीय भोजन जटिल शॉर्टकट से नहीं बनता—बल्कि हर बार बुनियादी सिद्धांतों को पूरी निष्ठा से निभाने से बनता है।",
      storyPillarsLead: "पहले दिन से ही उन्होंने KDC रसोई में तीन अटल स्तंभ स्थापित किए:",
      storyPillars: [
        "तैयारी के प्रत्येक चरण में पूर्णतः स्वच्छ वातावरण",
        "प्रतिदिन खेतों से लाई गई ताजी सब्जियां",
        "प्रामाणिक सामग्री — घर में पिसे मसालों और शुद्ध मिर्च पाउडर से लेकर बिना प्रिज़र्वेटिव सामग्री और शुद्ध देसी घी तक",
      ],
      storyPara2: "इन्हीं सरल और अडिग मानकों ने सारा अंतर पैदा किया। 26 वर्षों की अवधि में, श्री पार्वतीसम जी ने पूरे भारत में 10,000 से अधिक आयोजनों का व्यक्तिगत रूप से मार्गदर्शन किया है—घरेलू पारिवारिक संस्कारों से लेकर भव्य विवाहों और कॉर्पोरेट समारोहों तक ईमानदार मूल्य, आत्मीय आतिथ्य (अतिथि देवो भव) और प्रामाणिक गुंटूर स्वाद पहुंचाते हुए।",
      visionary: "दूरदर्शी पाक शिल्पकार",
      founderName: "श्री पार्वतीसम विश्वनाधुनी",
      founderSub: "संस्थापक और मुख्य शेफ • स्थापना: 1 जनवरी 2000",
      civicTitle: "नागरिक अभिनंदन और सम्मान",
      civicDesc: "तेलुगु आतिथ्य और समयबद्ध सेवा का मानक स्थापित करने वाले भव्य महाभोजों के सफल आयोजन के लिए पामुरु के नागरिकों द्वारा गौरवपूर्वक सम्मानित।",
      yearsPurity: "वर्षों की शुद्धता",
      megaFeasts: "महाभोज सफलतापूर्वक संपन्न",
      speakBtn: "श्री पार्वतीसम जी से बात करें: 7416122442",
      reviewsBtn: "★ 4.8 हमारे ग्राहकों की समीक्षाएं पढ़ें",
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
    faq: {
      badge: "सामान्य प्रश्नों के उत्तर",
      title: "अक्सर पूछे जाने वाले प्रश्न (FAQ)",
      sub: "सेवा क्षेत्र, न्यूनतम मेहमान संख्या, फूड टेस्टिंग, सात्विक मेन्यू और आउटस्टेशन मोबाइल किचन से जुड़े सभी मुख्य सवाल।",
      expandAll: "सभी उत्तर देखें",
      collapseAll: "सभी बंद करें",
      quoteLinkLabel: "कोटेशन फॉर्म खोलें",
      items: [
        {
          question: "हम ही क्यों? (Why us?)",
          answer: "हमें खाना पकाना पसंद है, हमें प्रेम से भोजन परोसना पसंद है और हमें अच्छे भोजन से लगाव है।",
        },
        {
          question: "आप किन क्षेत्रों में कैटरिंग सेवाएं देते हैं?",
          answer: "हम आंध्र प्रदेश के सभी जिलों में सेवा प्रदान करते हैं, और अनुरोध पर बड़े विवाह समारोहों के लिए पड़ोसी राज्यों में भी यात्रा करते हैं।",
        },
        {
          question: "क्या अतिथियों की कोई न्यूनतम संख्या आवश्यक है?",
          answer: "हां, हमारी मानक न्यूनतम संख्या 50 अतिथि है, हालांकि ऑफ-सीज़न के दौरान हम इससे छोटे पारिवारिक समारोह भी संभालते हैं।",
        },
        {
          question: "क्या आप परोसने वाला स्टाफ और उपकरण भी प्रदान करते हैं?",
          answer: "जी हां — परोसने वाला स्टाफ, डाइनिंग टेबल, कुर्सियां, केले के पत्ते, पेयजल सेवा, लाइव काउंटर और सफाई दल सभी आपकी बुकिंग में जोड़े जा सकते हैं।",
        },
        {
          question: "क्या हम बुकिंग से पहले भोजन का स्वाद चख सकते हैं?",
          answer: "यह सीज़न पर निर्भर करता है। टेस्टिंग सेशन तय करने के लिए कृपया हमसे संपर्क करें।",
        },
        {
          question: "मुझे कोटेशन (मूल्य अनुमान) कैसे मिलेगा?",
          answer: "गेट कोट फॉर्म भरें; आप अपना मेन्यू कस्टमाइज़ करके भी कोटेशन फॉर्म के माध्यम से हमें भेज सकते हैं। हमारी टीम इसकी समीक्षा करके आमतौर पर 24 घंटे के भीतर विस्तृत कोटेशन के साथ आपको कॉल करती है।",
          hasQuoteLink: true,
        },
        {
          question: "क्या आप शुद्ध शाकाहारी और सात्विक आवश्यकताओं की व्यवस्था करते हैं?",
          answer: "हां। हम शाकाहारी भोजन के लिए अलग रसोई इकाइयां रखते हैं और बिना प्याज व लहसुन के पूर्णतः सात्विक मेन्यू बना सकते हैं।",
        },
        {
          question: "यदि रास्ते में उचित रसोई न हो, तो क्या आप बस टूर के लिए भी कैटरिंग कर सकते हैं?",
          answer: "जी हां! हमारी टीम अपने सहयोगी वाहन में पहले ही यात्रा करती है और आपके ठहराव स्थलों पर मोबाइल किचन तैयार करती है, ताकि शहर से बाहर होने पर भी आपको घर जैसा स्वाद मिलता रहे।",
        },
      ],
      bottomPrompt: "अभी भी कुछ पूछना चाहते हैं? हमें कभी भी कॉल करें — हम 24×7 उपलब्ध हैं।",
      callNowBtn: "कॉल 7416122442",
      altCallBtn: "कॉल 8686865943",
      whatsappBtn: "व्हाट्सएप",
    },
    reserveBanner: {
      badge: "शुभ तिथियां पहले से आरक्षित करें",
      title: "कनक दुर्गा कैटरर्स — गुंटूर से पूरे भारत तक प्रामाणिक स्वाद",
      desc: "सन 2000 से संस्थापक श्री पार्वतीसम विश्वनाधुनी के नेतृत्व में। तिथि की तुरंत पुष्टि और नमूना मेन्यू के लिए हमारी डायरेक्ट हेल्पलाइन या व्हाट्सएप पर संपर्क करें।",
      primaryLabel: "मुख्य:",
      altLabel: "वैकल्पिक:",
      exportLabel: "विश्वव्यापी मिठाई व अचार पार्सल",
      emailLabel: "ईमेल:",
      callBtn: "कॉल: 7416122442",
      whatsappBtn: "व्हाट्सएप चैट",
      reviewsBtn: "4.8★ ग्राहक समीक्षाएं",
    },
    footer: {
      aboutTitle: "कनक दुर्गा कैटरर्स",
      aboutDesc: "1 जनवरी 2000 को गुंटूर में श्री पार्वतीसम विश्वनाधुनी द्वारा स्थापित। 26+ गौरवशाली वर्षों से पूरे भारत में 10,000+ संतुष्ट परिवारों को पारंपरिक व्यंजनों, घर के मसालों, गुंटूर मिर्ची और 100% शुद्ध घी से सेवा प्रदान कर रहे हैं।",
      felicitated: "पामुरु के नागरिकों द्वारा सम्मानित",
      clientRatingLink: "4.8/5.0 रेटिंग · 67 समीक्षाएं (देखें)",
      fssaiBadge: "FSSAI लाइसेंस प्राप्त रसोई और खाद्य सुरक्षा मानक अनुपालित",
      dishesTitle: "हमारे प्रमुख व्यंजन",
      dishes: [
        { key: "Panasakaya Palav", label: "पनसकाया पुलाव (कटहल)" },
        { key: "Avakaya & Usirikaya Palav", label: "आवकाया और उसिरिकाया पुलाव" },
        { key: "Eluru Junnu", label: "एलुरु जुन्नू" },
        { key: "Bobbattlu", label: "बोब्बत्लू" },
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
      viewReviewsBtn: "★ 4.8 हमारे ग्राहकों की समीक्षाएं पढ़ें",
      copyright: "© 2000 - 2026 कनक दुर्गा कैटरर्स (गुंटूर)। सर्वाधिकार सुरक्षित। संस्थापक: श्री पार्वतीसम विश्वनाधुनी।",
      bottomRating: "4.8★ ग्राहक रेटिंग",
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
      transmittedAfterEmail: "पर सूचना हेतु भेज दी गई है। श्री पार्वतीसम विश्वनाधुनी और टीम आपके मेन्यू विवरण की समीक्षा करेंगे।",
      clientLabel: "ग्राहक:",
      occasionDateLabel: "अवसर और तिथि:",
      guestsStyleLabel: "अतिथि और शैली:",
      guestsWord: "अतिथि",
      venueLabel: "स्थान / शहर:",
      selectedItemsLabel: "चयनित मेन्यू व्यंजन:",
      noSelectedItems: "अभी कोई विशेष व्यंजन नहीं चुना गया (पूर्ण शेफ परामर्श)",
      whatsappBtn: "व्यंजन सूची के साथ व्हाट्सएप पर भेजें",
      emailBtn: "ईमेल द्वारा कोटेशन भेजें",
      calendarReminderBtn: "कैलेंडर में 2 कॉल रिमाइंडर जोड़ें",
      remindersScheduledTitle: "उस दिन के लिए 2 कॉलबैक रिमाइंडर शेड्यूल किए गए हैं",
      callBtn: "संस्थापक को सीधे कॉल करें: 7416122442",
      doneBtn: "पूर्ण / विंडो बंद करें",
    },
  },
  ta: {
    brand: {
      name: "கனக துர்கா கேட்டரர்ஸ்",
      founderLine: "சுவை • நம்பிக்கை • பாரம்பரியம்",
    },
    announcement: {
      est: "நிறுவப்பட்டது: ஜன 1, 2000 • திரு. பார்வதீசம் விஸ்வநாதுனி அவர்களின் 26+ ஆண்டு கால சமையல் கலை",
      worldwide: "உலகம் முழுவதும் இனிப்பு & ஊறுகாய் ஏற்றுமதி பேக்கேஜிங்",
      fssai: "FSSAI சான்றளிக்கப்பட்ட & உரிமம் பெற்ற சமையலறை",
      hotlineLabel: "ஹாட்லைன்:",
      altLabel: "மாற்று எண்:",
      reviews: "4.8★ வாடிக்கையாளர் மதிப்புரைகள்",
    },
    nav: {
      home: "முகப்பு",
      signatureSpecialities: "சிறப்பு உணவுகள்",
      menuList: "மெனு",
      worldwideExport: "உலகளாவிய ஏற்றுமதி",
      testimonials: "வாடிக்கையாளர் கருத்துகள்",
      allOccasions: "அனைத்து நிகழ்வுகளும்",
      founderStory: "நிறுவனர் வரலாறு",
      ourEthos: "எமது கொள்கை",
      faq: "கேள்வி-பதில்",
      more: "மேலும்",
      whatsApp: "வாட்ஸ்அப்",
      getQuote: "விலைப்பட்டியல் பெற",
      callLabel: "அழைப்பு:",
      viewReviewsMobile: "4.8★ மதிப்புரைகளைப் பார்க்க",
    },
    ethos: {
      badge: "",
      title: "எமது கொள்கை (Our Ethos)",
      para1: "",
      para2: "ஆனால் உணவு பரிமாறுவது என்பது வெறும் தட்டுகளை நிரப்புவது மட்டுமல்ல. ஒருவருக்கு அன்புடன் உணவளிக்க அமரும்போது, நீங்கள் உண்மையில் அளிப்பது ஒரு உணர்வை — அரவணைப்பு, பாசம் மற்றும் அமைதியான அக்கறையின் வெளிப்பாடு. ஒவ்வொரு நிகழ்வுக்கும் அதற்கே உரிய ஆன்மா, எதிர்பார்ப்பு மற்றும் புனிதத்தன்மை உண்டு; அந்தத் தருணத்தின் உண்மையான தேவையைப் புரிந்துகொள்வதிலிருந்தே எமது பணி தொடங்குகிறது. அதனால்தான் விருந்தினர்கள் முன் நாங்கள் வைக்கும் ஒவ்வொரு உணவும் எமது முழுமையான அர்ப்பணிப்பையும், நிகழ்வின் மீதான மரியாதையையும், உடலையும் உள்ளத்தையும் நிறைவு செய்யும் மகிழ்ச்சியையும் தாங்கி வருகிறது. நாங்கள் வழங்குவது வெறும் உணவல்ல — கடைசி வாய் சுவைத்த நீண்ட காலத்திற்குப் பிறகும் மனதில் நிற்கும் அன்பின் அடையாளம்.",
    },
    hero: {
      estBadge: "ஜனவரி 1, 2000 முதல் • 26+ ஆண்டு கால பாரம்பரிய சமையல் கலை",
      titlePart1: "அசல் சுவை.",
      titleHighlight: "தூய பொருட்கள்.",
      titlePart2: "நியாயமான விலை.",
      desc: "குடும்பத்தின் சிறிய நிகழ்வுகள் முதல் இந்தியா முழுவதும் நடைபெறும் பிரம்மாண்ட திருமணங்கள் மற்றும் கார்ப்பரேட் விருந்துகள் வரை, குண்டூரில் ஜனவரி 1, 2000 அன்று திரு. பார்வதீசம் விஸ்வநாதுனி அவர்களால் நிறுவப்பட்ட கனக துர்கா கேட்டரர்ஸ், கடந்த 26 ஆண்டுகளில் 10,000+ நிகழ்வுகளைச் செய்துள்ளது. எங்கள் சொந்த வீட்டு மசாலாக்கள், சுத்தமான மிளகாய்த்தூள், பதப்படுத்திகள் இல்லாத பொருட்கள் மற்றும் தூய நெய் கொண்டு அக்கறையுடன் சமைக்கிறோம். KDC FSSAI சான்றளிக்கப்பட்டது.",
      planBudget: "நிகழ்வு பட்ஜெட்டைத் திட்டமிடுங்கள்",
      whatsappDirect: "வாட்ஸ்அப் 8686865943",
      reviewsLink: "4.8 / 5.0 வாடிக்கையாளர் மதிப்புரைகள் (67)",
      statYears: "26+",
      statYearsSub: "நிறுவப்பட்டது ஜன 1, 2000",
      statOccasions: "10,000+",
      statOccasionsSub: "மகிழ்ச்சியான நிகழ்வுகள்",
      statPure: "100% தூய",
      statPureSub: "சுத்தமான தேசி நெய்",
      statFssai: "FSSAI",
      statFssaiSub: "அரசு உணவுப் பாதுகாப்பு சான்றிதழ்",
      statExport: "உலகளாவிய",
      statExportSub: "பார்சல் ஏற்றுமதி",
      directDesk: "நேரடி தொடர்பு:",
      heroCardTitle: "ராயல் பெல்லி போஜனம்",
      heroCardSub: "அம்மியில் அரைத்த துவையல் மற்றும் தூய நெய்யுடன் கூடிய பாரம்பரிய திருமண விருந்து",
      feat1Title: "100% நெய்",
      feat1Sub: "தூய பசு நெய்",
      feat2Title: "நேரடி கவுண்டர்கள்",
      feat2Sub: "சூடான பொப்பற்று & ஜுன்னு",
      feat3Title: "FSSAI சான்றிதழ்",
      feat3Sub: "சுகாதாரப் பரிசோதனை",
      pauseVideo: "வீடியோவை நிறுத்து",
      playVideo: "வீடியோவை இயக்கு",
    },
    specialities: {
      badge: "புகழ்பெற்ற பாரம்பரிய உணவுகள்",
      title: "எமது புகழ்பெற்ற சிறப்பு உணவுகள்",
      sub: "இந்தியா முழுவதும் கனக துர்கா கேட்டரர்ஸை இல்லந்தோறும் கொண்டாடும் பெயராக மாற்றிய பாரம்பரிய சுவைகள்.",
      exploreLabel: "சிறப்பு மெனுவைப் பார்க்க",
      dishesWord: "உணவுகள்",
      selectedForQuote: "விலைப்பட்டியலுக்குத் தேர்ந்தெடுக்கப்பட்டவை",
      allTab: "அனைத்து உணவுகளும்",
      palavsTab: "புலாவ் & பிரியாணி",
      sweetsTab: "இனிப்புகள் & ஜுன்னு",
      bhojanamTab: "திருமண விருந்து",
      showingWord: "காண்பிக்கப்படுபவை:",
      ofWord: "/",
      signatureDishesWord: "சிறப்பு உணவுகள்",
      pureVeg: "சுத்த சைவம்",
      nonVeg: "அசைவம்",
      selectBtn: "தேர்ந்தெடு",
      addedBtn: "சேர்க்கப்பட்டது",
      cat1Title: "சிறப்பு புலாவ்கள் & தம் பிரியாணிகள்",
      cat2Title: "பாரம்பரிய இனிப்புகள் & பாயசம்",
      cat3Title: "திருமண விருந்து & அம்மி துவையல்கள்",
    },
    menuList: {
      badge: "KDC சமையல் சுவைகளைக் கண்டறியுங்கள் • 18 பிரிவுகள்",
      title: "முழுமையான கேட்டரிங் மெனு & துணைப் பட்டியல்",
      sub: "படங்கள் மற்றும் நேரடித் தேர்வுகளுடன் எமது பாரம்பரிய உணவுகளைப் பாருங்கள். உங்கள் நிகழ்வுக்கு முன்பே உணவின் தோற்றத்தைப் பார்க்க விருப்பமான கூடுதல் பொருட்களைத் தேர்ந்தெடுங்கள்.",
      searchPh: "உணவுகள் அல்லது பிரிவுகளைத் தேடுங்கள் (எ.கா. மினப தோசை, ஈரானி சாய், பட்டர் நான்)...",
      allDiet: "அனைத்தும்",
      vegOnly: "சுத்த சைவம்",
      nonVegOnly: "அசைவம்",
      allCategories: "அனைத்து 18 பிரிவுகளும்",
      expandAll: "அனைத்தையும் திற",
      collapseAll: "அனைத்தையும் மூடு",
      subListLabel: "உணவுப் பட்டியல் & படங்கள்",
      selectBtn: "தேர்ந்தெடு",
      addedBtn: "சேர்க்கப்பட்டது",
      groupsWord: "பிரிவுகள்",
      dishesWord: "உணவுகள்",
      selectedWord: "தேர்ந்தெடுக்கப்பட்டவை",
      noResults: "உங்கள் தேடலுக்குப் பொருத்தமான உணவுகள் இல்லை.",
      clearFilters: "வடிகட்டிகளை நீக்கு",
      selectGroupBtn: "பிரிவைத் தேர்ந்தெடு",
      allAddedBtn: "பிரிவு சேர்க்கப்பட்டது",
      customizePrefix: "விருப்பங்களைத் தேர்ந்தெடுக்கவும்:",
      addonsAvailableHint: "கூடுதல் தேர்வுகள் உள்ளன",
      addSambarBtn: "+ சூடான சாம்பார் சேர்க்க",
      sambarAddedBtn: "✓ சாம்பார் சேர்க்கப்பட்டது",
      allCategoriesShort: "அனைத்து பிரிவுகளும்",
      pairSambarPrompt: "சட்னிகளுடன் சூடான டிபன் சாம்பார் சேர்க்கவும்",
      previewDishAria: "உணவுப் படத்தையும் மெனுவையும் காண்க",
      previewingAddonPrefix: "இணைப்பு:",
      addonsPreviewTitle: "கூடுதல் தேர்வுகள் (நேரடிப் படம்)",
      sectionMenuTitle: "பிரிவு மெனு",
      closeModalLabel: "மூடு",
      hoverMobileHint: "அட்டை மீது நகர்த்தவும் · பெரிய படத்திற்கு கிளிக் செய்யவும்",
      tempAll: "அனைத்தும்",
      tempHot: "சூடானவை",
      tempCold: "குளிர்ச்சியானவை",
      beveragesTempAria: "பான வெப்பநிலை வடிகட்டி",
      exitMenuBtn: "மெனுவிலிருந்து வெளியே -> உலகளாவிய ஏற்றுமதி",
      nextCategoryPrefix: "அடுத்த மெனு:",
      autoAdvanceHint: "அடுத்த பிரிவைத் திறக்க கிளிக் செய்யவும்:",
      collapseBtn: "சுருக்கு",
      expandBtn: "பிரிவுகள்",
      changeCategoryBtn: "பிரிவை மாற்று",
    },
    export: {
      badge: "உலகளாவிய தெலுங்கு சுவை பார்சல்",
      title: "காற்று புகாத ஏற்றுமதி பேக்கேஜிங்குடன் உலகம் முழுவதும் இனிப்பு, ஊறுகாய், மசாலா & தேசி நெய் டெலிவரி",
      desc: "வெளிநாட்டில் அசல் குண்டூர் சுவையைத் தேடுகிறீர்களா? அமெரிக்கா, இங்கிலாந்து, கனடா, ஆஸ்திரேலியா, சிங்கப்பூர் மற்றும் வளைகுடா நாடுகளில் உள்ள குடும்பங்கள் எமது பதப்படுத்தி இல்லாத குண்டூர் மிளகாய்த்தூள், முன்-ஆர்டர் ஆர்கானிக் தேசி நெய், சைவ & அசைவ ஊறுகாய்கள், பொடிகள் மற்றும் தூய நெய் இனிப்புகளை ஆர்டர் செய்கின்றனர்.",
      items: [
        "குண்டூர் மிளகாய்த்தூள் (பதப்படுத்தி இல்லாதது)",
        "ஆர்கானிக் தேசி நெய் (முன்-ஆர்டர் மட்டும் • வனஸ்பதி இல்லை)",
        "சைவ & அசைவ குண்டூர் ஊறுகாய்கள்",
        "பாரம்பரிய பொடிகள் (மசாலா தூள்)",
        "காஜு பொப்பற்று & பாரம்பரிய இனிப்புகள்",
      ],
      cardTitle: "உள்நாட்டு & வெளிநாட்டு பார்சல் முன்பதிவு",
      cardSub: "விமான நிலைய சுங்க விதிமுறைகளுக்கு ஏற்ப கசிவு இல்லாத பேக்கேஜிங் மற்றும் விரைவான கூரியர் அனுப்புதலை நாங்கள் கையாளுகிறோம்.",
      whatsappBtn: "பார்சல் கட்டணங்களுக்கு வாட்ஸ்அப் செய்யவும்",
      callBtn: "அழைப்பு: 8686865943",
      viewPackagingMenuBtn: "எங்கள் பேக்கேஜிங் உணவு மெனு",
    },
    testimonials: {
      badge: "சரிபார்க்கப்பட்ட வாடிக்கையாளர் மதிப்புரைகள்",
      title: "வாடிக்கையாளர் அனுபவங்கள் & நேர்மையான கருத்துகள்",
      sub: "குடும்பங்கள், திருமண ஏற்பாட்டாளர்கள் மற்றும் வெளிநாட்டுப் பார்சல் வாடிக்கையாளர்களின் விரிவான அனுபவங்கள். முழுமையான வெளிப்படைத்தன்மைக்காக உயர்ந்த மதிப்பீட்டிலிருந்து வரிசைப்படுத்தப்பட்டுள்ளன.",
      servedBanner: "2000 முதல் 10,000+ நிகழ்வுகளுக்குச் சேவை செய்துள்ளோம்",
      sortOrder: "சராசரி மதிப்பீடு: 4.8 / 5.0 (67 மதிப்புரைகள்)",
      allRatings: "அனைத்து மதிப்பீடுகளும்",
      fiveStarOnly: "5.0 ★ மட்டும்",
      showingWord: "காண்பிக்கப்படுபவை:",
      ofWord: "/",
      reviewsWord: "மதிப்புரைகள்",
      praisedLabel: "பாராட்டப்பட்டது:",
      verifiedLabel: "சரிபார்க்கப்பட்ட மதிப்புரை",
      helpfulLabel: "பயனுள்ளது",
    },
    occasions: {
      badge: "முழுமையான விருந்தோம்பல் சேவை",
      title: "வாழ்வின் ஒவ்வொரு சுப நிகழ்வுக்கும் சிறப்பான கேட்டரிங்",
      sub: "50 முதல் 10,000+ விருந்தினர்கள் வரையிலான நிகழ்வுகளைத் தடையின்றி நடத்த நடமாடும் சமையலறைகள், தலைமை சமையல் கலைஞர்கள் மற்றும் பயிற்சி பெற்ற பணியாளர்கள்.",
      planBtn: "இந்த நிகழ்வுக்கு மெனு திட்டமிடுங்கள்",
    },
    menuHelp: {
      badge: "பிரத்யேக மெனு ஆலோசனை",
      titleMain: "உங்கள் மெனுவைத் தேர்வு செய்வதில் குழப்பமா?",
      titleAccent: "கவலைப்பட வேண்டாம், நாங்கள் உதவத் தயாராக உள்ளோம்.",
      quote: "\"சிறியதோ பெரியதோ, கனக துர்கா கேட்டரர்ஸ் உணவுடன் ஒவ்வொரு கொண்டாட்டமும் சிறப்பாக அமையும்.\"",
      desc: "50 விருந்தினர்கள் கொண்ட குடும்ப விழாவாக இருந்தாலும் சரி, 10,000+ விருந்தினர்கள் பங்கேற்கும் பிரம்மாண்ட நிகழ்வாக இருந்தாலும் சரி, நிறுவனர் திரு. பார்வதீசம் விஸ்வநாதுனி மற்றும் எங்கள் சமையல் குழு உங்கள் விருந்தினர்களின் சுவைக்கும் பட்ஜெட்டுக்கும் ஏற்ற சிறந்த மெனுவைத் தேர்வு செய்ய உதவுவார்கள்.",
      card1Title: "100% உங்கள் சுவை & பாரம்பரியத்திற்கு ஏற்ப",
      card1Desc: "கட்டாயப் பேக்கேஜ்கள் இல்லை. காரமான குண்டூர் ஸ்டார்ட்டர்கள் முதல் சூடான பொப்பற்று மற்றும் ஊறுகாய்கள் வரை அனைத்தையும் நீங்களே தேர்ந்தெடுக்கலாம்.",
      card2Title: "நியாயமான விலையில் உயர்ந்த தரம்",
      card2Desc: "இடைத்தரகர் கமிஷன்கள் இல்லாத வெளிப்படையான விலை, சுத்தமான மூலப்பொருட்கள் மற்றும் 100% தூய நெய்.",
      card3Title: "இலவச நிபுணர் ஆலோசனை",
      card3Desc: "எங்கள் நிறுவனரின் குழுவிடமிருந்து நேரடியாக இலவச சமையல் ஆலோசனையைப் பெறுங்கள். தொலைபேசி அல்லது வாட்ஸ்அப்பில் உடனே இணையுங்கள்.",
      whatsappBtn: "வாட்ஸ்அப் மெனு உதவி",
      callBtn: "அழைப்பு: 7416122442",
    },
    quote: {
      badge: "நிறுவனர் பிரிவிலிருந்து நேரடியாக • நிகழ்வு விலை மதிப்பீடு",
      title: "உங்கள் சிறப்பு நிகழ்வுக்கான விலைப்பட்டியலைப் பெறுங்கள்",
      sub: "உங்கள் நிகழ்வு விவரங்களைப் பகிருங்கள். திரு. பார்வதீசம் விஸ்வநாதுனி மற்றும் குழுவினர் சிறந்த மெனுவையும் நியாயமான மதிப்பீட்டையும் வழங்குவார்கள்.",
      directHelpline: "நேரடி உதவி எண்",
      sec1Title: "1. தொடர்பு விவரங்கள்",
      fullNameLabel: "முழுப் பெயர்",
      fullNamePh: "உங்கள் முழுப் பெயரை உள்ளிடவும்",
      mobileLabel: "மொபைல் எண்",
      mobilePh: "10 இலக்க எண்",
      emailLabel: "மின்னஞ்சல் முகவரி",
      emailOptional: "(விருப்பத்தேர்வு)",
      emailPh: "எ.கா. name@example.com",
      sec2Title: "2. நிகழ்வு விவரங்கள்",
      occasionLabel: "நிகழ்வு வகை",
      occasionsOptions: [
        { value: "Marriages & Reception Banquets", label: "திருமணம் & வரவேற்பு விருந்து" },
        { value: "Gruhapravesam & Housewarming", label: "கிரகப்பிரவேசம் & வீட்டுப் பூஜை" },
        { value: "Sreemantham & Cradle Ceremony", label: "வளைகாப்பு & தொட்டில் விழா" },
        { value: "Upanayanam & Dhoti / Half-Saree", label: "உபநயனம் & வேட்டி / பாவாடை தாவணி விழா" },
        { value: "Birthday & Engagement", label: "பிறந்தநாள் & நிச்சயதார்த்தம்" },
        { value: "Annadanam & Sacred Mahotsavam", label: "அன்னதானம் & ஆலயத் திருவிழா" },
        { value: "Corporate & Political Conclave", label: "கார்ப்பரேட் & மாநாடுகள்" },
        { value: "Other", label: "மற்ற சுப நிகழ்வுகள்" },
      ],
      eventDateLabel: "நிகழ்வு தேதி",
      eventDateHint: "வரவிருக்கும் நிகழ்வு தேதியைத் தேர்ந்தெடுக்கவும்.",
      menuStyleLabel: "உணவு வகை",
      styleVeg: "சுத்த சைவம்",
      styleNonVeg: "அசைவம்",
      styleMixed: "சைவம் & அசைவம் கலந்தது",
      guestCountLabel: "எதிர்பார்க்கப்படும் விருந்தினர்கள்",
      guestCountHint: "விரைவு எண்ணிக்கையைத் தட்டவும் அல்லது உள்ளிடவும்",
      locationLabel: "நிகழ்வு இடம் / மண்டபம் முகவரி",
      gpsBtn: "தற்போதைய இடம் / GPS பயன்படுத்து",
      gpsLoading: "கண்டறிகிறது...",
      locationPh: "நகரம், ஊர் அல்லது மண்டபத்தின் பெயரை உள்ளிடவும்...",
      locationHint: "GPS பயன்படுத்தவும் அல்லது உங்கள் ஊர்/மண்டப முகவரியை உள்ளிடவும்.",
      sec3Title: "3. உங்கள் மெனு குறித்து எங்கள் குழு எப்போது அழைக்க வேண்டும்?",
      callbackDateLabel: "அழைக்க வேண்டிய தேதி",
      callbackTimeLabel: "அழைக்க வேண்டிய நேர இடைவெளி",
      callbackReminderHint: "எதிர்கால தேதியாக இருந்தால் அன்று 2 நினைவூட்டல்கள் அனுப்பப்படும்: காலை 7:00 மணி & நேரத்திற்கு 10 நிமிடங்களுக்கு முன்.",
      timeSlots: [
        { value: "Immediate / Any Time", label: "உடனடியாக / எந்த நேரமும்" },
        { value: "08:00 AM - 09:00 AM", label: "08:00 AM - 09:00 AM" },
        { value: "09:00 AM - 10:00 AM", label: "09:00 AM - 10:00 AM" },
        { value: "10:00 AM - 11:00 AM", label: "10:00 AM - 11:00 AM" },
        { value: "11:00 AM - 12:00 PM", label: "11:00 AM - 12:00 PM" },
        { value: "12:00 PM - 01:00 PM", label: "12:00 PM - 01:00 PM" },
        { value: "01:00 PM - 02:00 PM", label: "01:00 PM - 02:00 PM" },
        { value: "02:00 PM - 03:00 PM", label: "02:00 PM - 03:00 PM" },
        { value: "03:00 PM - 04:00 PM", label: "03:00 PM - 04:00 PM" },
        { value: "04:00 PM - 05:00 PM", label: "04:00 PM - 05:00 PM" },
        { value: "05:00 PM - 06:00 PM", label: "05:00 PM - 06:00 PM" },
        { value: "06:00 PM - 07:00 PM", label: "06:00 PM - 07:00 PM" },
        { value: "07:00 PM - 08:00 PM", label: "07:00 PM - 08:00 PM" },
        { value: "08:00 PM - 09:00 PM", label: "08:00 PM - 09:00 PM" },
      ],
      notesLabel: "சிறப்புக் குறிப்புகள் / மெனு விருப்பங்கள்",
      notesPh: "பனசகாயா புலாவ், காஜு பொப்பற்று போன்ற சிறப்பு உணவுகள் அல்லது சைவத் தேவைகளைக் குறிப்பிடவும்...",
      includedFromSpec: "சிறப்பு உணவுகளிலிருந்து சேர்க்கப்பட்டவை:",
      submitBtn: "விலைப்பட்டியல் கோருங்கள் & அழைப்பைப் பதிவு செய்யுங்கள்",
      submittingBtn: "சமர்ப்பிக்கிறது...",
      submittingShort: "அனுப்புகிறது...",
      whatsappSendBtn: "வாட்ஸ்அப் வழியாக அனுப்பு (8686865943)",
      whatsNextTitle: "அடுத்து என்ன நடக்கும்?",
      instantGuarantee: "உடனடி பதில் உத்தரவாதம்",
      next1Title: "நேரடி நிறுவனர் ஆலோசனை:",
      next1Desc: "திரு. பார்வதீசம் விஸ்வநாதுனி உங்கள் தேவைகளை நேரடியாகப் பரிசீலிப்பார்.",
      next2Title: "வெளிப்படையான விலைப்பட்டியல்:",
      next2Desc: "மறைமுகக் கட்டணங்கள் இன்றி ஒரு தட்டுக்கான தெளிவான விலை விவரம்.",
      next3Title: "100% தூய நெய் & மசாலாக்கள்:",
      next3Desc: "ஒவ்வொரு விருந்துக்கும் அரைத்த மசாலாக்கள் மற்றும் தூய பசு நெய் கொண்டு சமையல்.",
      privacyNote: "FSSAI உரிமம் பெற்ற சமையலறை. தேவையற்ற அழைப்புகள் இல்லை, மரியாதையான ஆலோசனை மட்டுமே.",
    },
    founder: {
      badge: "பாரம்பரியம் & தூய்மை முதன்மை",
      title: "26 ஆண்டு கால சமரசமற்ற சுவை, வீட்டு மசாலாக்கள் & உண்மையான உபசரிப்பு",
      desc: "ஜனவரி 1, 2000 அன்று குண்டூரில் திரு. பார்வதீசம் விஸ்வநாதுனி ஒரே உறுதிமொழியுடன் கனக துர்கா கேட்டரர்ஸை நிறுவினார்: \"மூலப்பொருட்களில் ஒருபோதும் சமரசம் செய்யக்கூடாது, செயற்கை நிறங்கள் சேர்க்கக்கூடாது, ஒவ்வொரு நிகழ்வையும் நம் சொந்த வீட்டுத் திருமணம் போல் சமைக்க வேண்டும்.\"",
      storyPara1: "ஜனவரி 1, 2000 அன்று திரு. பார்வதீசம் விஸ்வநாதுனி அவர்களால் நிறுவப்பட்ட கனக துர்கா கேட்டரர்ஸ் (KDC), சமையல் கலையின் மீதான ஆழ்ந்த அன்புடன் தொடங்கியது. உண்மையான உணவுப் பிரியரான திரு. பார்வதீசம், மறக்க முடியாத சமையல் குறுக்குவழிகளில் இருந்து வருவதில்லை — ஒவ்வொரு முறையும் அடிப்படை விஷயங்களைச் சரியாகச் செய்வதிலிருந்தே வருகிறது என நம்பினார்.",
      storyPillarsLead: "முதல் நாளிலிருந்தே அவர் KDC சமையலறையில் மூன்று சமரசமற்ற தூண்களை நிறுவினார்:",
      storyPillars: [
        "சமையலின் ஒவ்வொரு நிலையிலும் தூய்மையான சுகாதாரச் சூழல்",
        "தினமும் தோட்டத்திலிருந்து கொண்டுவரப்படும் புதிய காய்கறிகள்",
        "தூய அசல் பொருட்கள் — வீட்டில் அரைத்த மசாலாக்கள் மற்றும் சுத்தமான மிளகாய்த்தூள் முதல் பதப்படுத்திகள் இல்லாத பொருட்கள் மற்றும் தூய நெய் வரை",
      ],
      storyPara2: "அந்த எளிய, உறுதியான தரநிலைகளே எல்லா மாற்றத்தையும் ஏற்படுத்தின. 26 ஆண்டுகளில், திரு. பார்வதீசம் இந்தியா முழுவதும் 10,000-க்கும் மேற்பட்ட நிகழ்வுகளைத் தனிப்பட்ட முறையில் வழிநடத்தியுள்ளார் — குடும்பத்தின் சிறிய சடங்குகள் முதல் பிரம்மாண்ட திருமணங்கள் மற்றும் கார்ப்பரேட் விருந்துகள் வரை நியாயமான விலை, மனமார்ந்த விருந்தோம்பல் (அதிதி தேவோ பவ), மற்றும் அசல் குண்டூர் சுவைகளை வழங்கி வருகிறார்.",
      visionary: "தொலைநோக்குச் சமையல் கலைஞர்",
      founderName: "திரு. பார்வதீசம் விஸ்வநாதுனி",
      founderSub: "நிறுவனர் & தலைமை சமையல் கலைஞர் • ஜனவரி 1, 2000",
      civicTitle: "மக்கள் பாராட்டு & கௌரவம்",
      civicDesc: "தெலுங்கு விருந்தோம்பலுக்கும் நேரந்தவறாமைக்கும் முன்மாதிரியாகத் திகழ்ந்த பிரம்மாண்ட விருந்துகளைச் சிறப்பாக நடத்தியதற்காக பாமுரு மக்களால் பெருமையுடன் கௌரவிக்கப்பட்டார்.",
      yearsPurity: "ஆண்டு கால தூய்மை",
      megaFeasts: "பிரம்மாண்ட விருந்துகள்",
      speakBtn: "திரு. பார்வதீசத்துடன் பேச: 7416122442",
      reviewsBtn: "★ 4.8 எமது வாடிக்கையாளர் மதிப்புரைகளைப் படிக்கவும்",
      masalaTitle: "சுயமாகத் தயாரித்த மசாலாக்கள்",
      masalaDesc: "கடைகளில் விற்கப்படும் பொடிகளை நாங்கள் பயன்படுத்துவதில்லை. கரம் மசாலா, பிரியாணி மசாலா அனைத்தும் எமது குழுவால் வறுத்து அரைக்கப்படுகின்றன.",
      chilliesTitle: "வெயிலில் உலர்த்தி இடித்த குண்டூர் மிளகாய்",
      chilliesDesc: "குண்டூர் மிளகாய் சந்தையில் விவசாயிகளிடம் நேரடியாகப் பெற்று வெயிலில் உலர்த்தி இயற்கையான நிறம் மற்றும் மணத்துடன் இடிக்கப்படுகிறது.",
      gheeTitle: "100% சான்றளிக்கப்பட்ட தூய நெய்",
      gheeDesc: "சூடான சாதம், காஜு பொப்பற்று, ஜுன்னு மற்றும் புலாவ்களில் சுத்தமான பசு மற்றும் எருமை நெய் மட்டுமே தாராளமாகச் சேர்க்கப்படுகிறது.",
      pricingTitle: "நியாயமான நடுத்தர வர்க்க விலை",
      pricingDesc: "அதிகப்படியான ஹோட்டல் கமிஷன்கள் இல்லாமல் ராஜ விருந்துத் தரம். நீங்கள் செலுத்தும் ஒவ்வொரு ரூபாயும் விருந்தினர்களின் தட்டில் பிரதிபலிக்கும்.",
      fssaiTitle: "FSSAI உரிமம் பெற்ற சமையலறை",
      govtApproved: "· அரசு அங்கீகாரம் பெற்றது",
      fssaiDesc: "100% உணவுப் பாதுகாப்பு விதிகள், RO குடிநீர் சமையல், கலப்படமற்ற மூலப்பொருட்கள் மற்றும் சுத்தமான பணியாளர் பராமரிப்பு.",
    },
    faq: {
      badge: "பொதுவான கேள்விகளுக்கான பதில்கள்",
      title: "அடிக்கடி கேட்கப்படும் கேள்விகள் (FAQ)",
      sub: "சேவைப் பகுதிகள், குறைந்தபட்ச விருந்தினர் எண்ணிக்கை, சுவை பரிசோதனை, சாத்வீக உணவுகள் மற்றும் நடமாடும் சமையலறை குறித்த விவரங்கள்.",
      expandAll: "அனைத்து பதில்களையும் திற",
      collapseAll: "அனைத்தையும் மூடு",
      quoteLinkLabel: "விலைப்பட்டியல் படிவத்தைத் திற",
      items: [
        {
          question: "ஏன் எங்களைத் தேர்ந்தெடுக்க வேண்டும்? (Why us?)",
          answer: "எங்களுக்கு சமைப்பது மிகவும் பிடிக்கும், அன்புடன் பரிமாறுவது பிடிக்கும், மேலும் உணவை நாங்கள் மனதார நேசிக்கிறோம்.",
        },
        {
          question: "நீங்கள் எந்தப் பகுதிகளுக்கு கேட்டரிங் சேவை வழங்குகிறீர்கள்?",
          answer: "ஆந்திரப் பிரதேசத்தின் அனைத்து மாவட்டங்களிலும் நாங்கள் சேவை செய்கிறோம், மேலும் கோரிக்கையின் பேரில் அண்டை மாநிலங்களில் நடைபெறும் பெரிய திருமணங்களுக்கும் வருகிறோம்.",
        },
        {
          question: "குறைந்தபட்ச விருந்தினர் எண்ணிக்கை உள்ளதா?",
          answer: "ஆம், எங்கள் வழக்கமான குறைந்தபட்ச அளவு 50 விருந்தினர்கள்; இருப்பினும் கூடுதல் நெரிசலற்ற காலங்களில் சிறிய குடும்ப நிகழ்வுகளையும் செய்கிறோம்.",
        },
        {
          question: "பரிமாறும் பணியாளர்கள் மற்றும் உபகரணங்களை வழங்குகிறீர்களா?",
          answer: "ஆம் — பரிமாறும் பணியாளர்கள், சாப்பாட்டு மேசைகள், நாற்காலிகள், வாழை இலைகள், குடிநீர் சேவை, நேரடி கவுண்டர்கள் மற்றும் சுத்தம் செய்யும் குழு அனைத்தையும் சேர்த்துக்கொள்ளலாம்.",
        },
        {
          question: "முன்பதிவு செய்வதற்கு முன் உணவை ருசி பார்க்க முடியுமா?",
          answer: "அது பருவத்தைப் பொறுத்தது. சுவை பரிசோதனை நேரத்தைத் திட்டமிட தயவுசெய்து எங்களைத் தொடர்பு கொள்ளவும்.",
        },
        {
          question: "விலைப்பட்டியல் (Quotation) எவ்வாறு பெறுவது?",
          answer: "விலைப்பட்டியல் படிவத்தை நிரப்பவும்; உங்கள் மெனுவை நீங்களே வடிவமைத்து படிவம் வழியாக அனுப்பலாம். எங்கள் குழு அதைப் பரிசீலித்து பொதுவாக 24 மணி நேரத்திற்குள் விரிவான விலைப்பட்டியலுடன் உங்களை அழைக்கும்.",
          hasQuoteLink: true,
        },
        {
          question: "சுத்த சைவம் மற்றும் சாத்வீக உணவுத் தேவைகளைச் செய்கிறீர்களா?",
          answer: "ஆம். சைவ உணவுக்கென தனிச் சமையல் பிரிவுகளைப் பராமரிக்கிறோம்; வெங்காயம் மற்றும் பூண்டு இல்லாமல் முழுமையான சாத்வீக மெனுவையும் சமைத்துத் தருவோம்.",
        },
        {
          question: "பயண வழியில் சரியான சமையலறை இல்லாவிட்டாலும் பஸ் சுற்றுலாக்களுக்கு கேட்டரிங் செய்வீர்களா?",
          answer: "ஆம்! எங்கள் குழு எங்கள் சொந்த வாகனத்தில் முன்னதாகச் சென்று நீங்கள் தங்கும் இடங்களில் நடமாடும் சமையலறையை அமைக்கும்; எனவே வெளியூர்ப் பயணத்திலும் வீட்டுச் சமையலை இழக்க மாட்டீர்கள்.",
        },
      ],
      bottomPrompt: "இன்னும் சந்தேகங்கள் உள்ளதா? எப்போது வேண்டுமானாலும் அழையுங்கள் — நாங்கள் 24×7 உதவத் தயாராக உள்ளோம்.",
      callNowBtn: "அழைப்பு 7416122442",
      altCallBtn: "அழைப்பு 8686865943",
      whatsappBtn: "வாட்ஸ்அப்",
    },
    reserveBanner: {
      badge: "சுப முகூர்த்த தேதிகளை முன்கூட்டியே பதிவு செய்யுங்கள்",
      title: "கனக துர்கா கேட்டரர்ஸ் — குண்டூரிலிருந்து இந்தியா முழுவதும் அசல் சுவை",
      desc: "2000 முதல் நிறுவனர் திரு. பார்வதீசம் விஸ்வநாதுனி தலைமையில். உடனடி தேதி உறுதிப்படுத்தலுக்கு எங்கள் நேரடி எண்களில் அழைக்கவும் அல்லது வாட்ஸ்அப் செய்யவும்.",
      primaryLabel: "முதன்மை:",
      altLabel: "மாற்று:",
      exportLabel: "உலகளாவிய இனிப்பு & ஊறுகாய் பார்சல்கள்",
      emailLabel: "மின்னஞ்சல்:",
      callBtn: "அழைப்பு: 7416122442",
      whatsappBtn: "வாட்ஸ்அப் உரையாடல்",
      reviewsBtn: "4.8★ வாடிக்கையாளர் கருத்துகள்",
    },
    footer: {
      aboutTitle: "கனக துர்கா கேட்டரர்ஸ்",
      aboutDesc: "ஜனவரி 1, 2000 அன்று குண்டூரில் திரு. பார்வதீசம் விஸ்வநாதுனி அவர்களால் நிறுவப்பட்டது. 26+ ஆண்டுகளாக இந்தியா முழுவதும் 10,000+ குடும்பங்களுக்கு வீட்டு மசாலாக்கள் மற்றும் 100% தூய நெய்யுடன் சேவை செய்கிறோம்.",
      felicitated: "பாமுரு மக்களால் கௌரவிக்கப்பட்டது",
      clientRatingLink: "4.8/5.0 மதிப்பீடு · 67 மதிப்புரைகள்",
      fssaiBadge: "FSSAI உரிமம் பெற்ற சமையலறை & உணவுப் பாதுகாப்புத் தரச்சான்று",
      dishesTitle: "எங்கள் சிறப்பு உணவுகள்",
      dishes: [
        { key: "Panasakaya Palav", label: "பனசகாயா புலாவ் (பலாக்காய்)" },
        { key: "Avakaya & Usirikaya Palav", label: "ஆவக்காய் & நெல்லிக்காய் புலாவ்" },
        { key: "Eluru Junnu", label: "ஏலூரு ஜுன்னு" },
        { key: "Bobbattlu", label: "பொப்பற்று" },
        { key: "Guntur Dum Mutton Biryani", label: "குண்டூர் தம் மட்டன் பிரியாணி" },
        { key: "Palleturu & Pelli Bhojanam", label: "பாரம்பரிய கிராமியத் திருமண விருந்து" },
        { key: "Konda Perugu (Thick Earthen Curd)", label: "மண்பானை கெட்டித் தயிர்" },
        { key: "Authentic Stone-Ground Roti Pachallu & Karapodulu", label: "அம்மி கோங்குரா & ரோட்டி துவையல்கள்" },
      ],
      parcelTitle: "உலகளாவிய பார்சல் & நிகழ்வுகள்",
      parcelSub: "உலகளாவிய ஊறுகாய் & இனிப்பு ஏற்றுமதி",
      occasionsList: [
        "சிக்கன், மட்டன் & இறால் ஊறுகாய்",
        "திருமணம் & வரவேற்பு விருந்துகள்",
        "கிரகப்பிரவேசம் & வீட்டுப் பூஜைகள்",
        "அன்னதானம் & புனித நிகழ்வுகள்",
        "மாநாடுகள் & பொது நிகழ்வுகள்",
      ],
      contactTitle: "நேரடி முன்பதிவு எண்",
      primaryLabel: "முதன்மை:",
      altLabel: "மாற்று:",
      whatsappLabel: "வாட்ஸ்அப்:",
      emailLabel: "மின்னஞ்சல்:",
      hqAddress: "குண்டூர் (தலைமையகம்), ஆந்திரப் பிரதேசம். இந்தியா முழுவதும் நடமாடும் கேட்டரிங் சேவை.",
      viewReviewsBtn: "★ 4.8 எமது வாடிக்கையாளர் மதிப்புரைகளைப் படிக்கவும்",
      copyright: "© 2000 - 2026 கனக துர்கா கேட்டரர்ஸ் (குண்டூர்). அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை. நிறுவனர்: திரு. பார்வதீசம் விஸ்வநாதுனி.",
      bottomRating: "4.8★ வாடிக்கையாளர் மதிப்பீடு",
      bottomHotline: "ஹாட்லைன் 7416122442",
      bottomWhatsapp: "வாட்ஸ்அப் டெஸ்க்",
    },
    floating: {
      whatsapp: "வாட்ஸ்அப்",
      quoteBtn: "விலைப்பட்டியல் பெற",
    },
    modal: {
      kicker: "சுப நிகழ்வுகள் • நிறுவப்பட்டது 2000",
      title: "விலைப்பட்டியல் கோரிக்கை பதிவு செய்யப்பட்டது!",
      refCode: "குறிப்பு எண்:",
      transmittedTitle: "நிறுவனர் பிரிவுக்கு அனுப்பப்பட்டது",
      transmittedBeforeEmail: "உங்கள் நிகழ்வு விவரங்கள் பதிவு செய்யப்பட்டு",
      transmittedAfterEmail: "க்கு அனுப்பப்பட்டுள்ளன. திரு. பார்வதீசம் விஸ்வநாதுனி மற்றும் குழுவினர் உங்கள் மெனு தேவைகளைப் பரிசீலிப்பார்கள்.",
      clientLabel: "வாடிக்கையாளர்:",
      occasionDateLabel: "நிகழ்வு & தேதி:",
      guestsStyleLabel: "விருந்தினர்கள் & வகை:",
      guestsWord: "விருந்தினர்கள்",
      venueLabel: "இடம் / நகரம்:",
      selectedItemsLabel: "தேர்ந்தெடுத்த மெனு உணவுகள்:",
      noSelectedItems: "குறிப்பிட்ட உணவுகள் தேர்ந்தெடுக்கப்படவில்லை (முழு சமையல் கலைஞர் ஆலோசனை)",
      whatsappBtn: "உணவுப் பட்டியலுடன் வாட்ஸ்அப்பில் அனுப்பு",
      emailBtn: "மின்னஞ்சல் வழியாக அனுப்பு",
      calendarReminderBtn: "நாட்காட்டியில் 2 அழைப்பு நினைவூட்டல்களைச் சேர்",
      remindersScheduledTitle: "அந்த நாளுக்காக 2 நினைவூட்டல்கள் திட்டமிடப்பட்டுள்ளன",
      callBtn: "நிறுவனரை நேரடியாக அழைக்க: 7416122442",
      doneBtn: "முடிந்தது / சாளரத்தை மூடு",
    },
  },
  ml: {
    brand: {
      name: "കനക ദുർഗ കാറ്ററേഴ്സ്",
      founderLine: "രുചി • വിശ്വാസം • പാരമ്പര്യം",
    },
    announcement: {
      est: "സ്ഥാപിതം: ജനുവരി 1, 2000 • ശ്രീ. പാർവതീശം വിശ്വനാഥുനിയുടെ 26+ വർഷത്തെ പാചക പാരമ്പര്യം",
      worldwide: "ലോകമെമ്പാടും മധുരപലഹാരങ്ങളുടെയും അച്ചാറുകളുടെയും എക്സ്പോർട്ട് പാക്കിംഗ്",
      fssai: "FSSAI സർട്ടിഫൈഡ് & ലൈസൻസുള്ള അടുക്കള",
      hotlineLabel: "ഹോട്ട്‌ലൈൻ:",
      altLabel: "മറ്റൊരു നമ്പർ:",
      reviews: "4.8★ ഉപഭോക്തൃ റിവ്യൂകൾ",
    },
    nav: {
      home: "ഹോം",
      signatureSpecialities: "പ്രത്യേക വിഭവങ്ങൾ",
      menuList: "മെനു",
      worldwideExport: "ലോകമെമ്പാടുമുള്ള കയറ്റുമതി",
      testimonials: "അഭിപ്രായങ്ങൾ",
      allOccasions: "എല്ലാ ചടങ്ങുകളും",
      founderStory: "സ്ഥാപകന്റെ കഥ",
      ourEthos: "ഞങ്ങളുടെ ആദർശം",
      faq: "ചോദ്യോത്തരങ്ങൾ",
      more: "കൂടുതൽ",
      whatsApp: "വാട്സ്ആപ്പ്",
      getQuote: "കൊട്ടേഷൻ നേടുക",
      callLabel: "വിളിക്കുക:",
      viewReviewsMobile: "4.8★ റിവ്യൂകൾ കാണുക",
    },
    ethos: {
      badge: "",
      title: "ഞങ്ങളുടെ ആദർശം (Our Ethos)",
      para1: "",
      para2: "എന്നാൽ ഭക്ഷണം വിളമ്പുന്നത് ഒരിക്കലും വെറും ഇലകളോ പ്ലേറ്റുകളോ നിറയ്ക്കുന്നത് മാത്രമല്ല. ഒരാൾക്ക് ആഹാരം നൽകാൻ ഇരിക്കുമ്പോൾ, നിങ്ങൾ യഥാർത്ഥത്തിൽ നൽകുന്നത് ഒരു വികാരമാണ് — സ്നേഹത്തിന്റെയും കരുതലിന്റെയും ഊഷ്മളതയുടെയും വികാരം. ഓരോ ചടങ്ങിനും അതിന്റേതായ ആത്മാവും പ്രതീക്ഷയും പവിത്രമായ പ്രാധാന്യവുമുണ്ട്; ആ നിമിഷം യഥാർത്ഥത്തിൽ എന്താണ് ആവശ്യപ്പെടുന്നതെന്ന് മനസ്സിലാക്കുന്നതിലൂടെയാണ് അത് നിറവേറ്റുന്നത്. അതിനാലാണ് അതിഥികൾക്ക് മുന്നിൽ ഞങ്ങൾ വിളമ്പുന്ന ഓരോ വിഭവത്തിലും ഞങ്ങളുടെ പൂർണ്ണമായ സമർപ്പണവും ആ ചടങ്ങിനോടുള്ള ബഹുമാനവും ഒരാളുടെ ശരീരവും മനസ്സും നിറയുന്നതിന്റെ സന്തോഷവും അടങ്ങിയിരിക്കുന്നത്. ഞങ്ങൾ നൽകുന്നത് വെറും ഭക്ഷണമല്ല — അവസാന ഉരുള ആസ്വദിച്ച ശേഷവും ഏറെക്കാലം മനസ്സിൽ തങ്ങിനിൽക്കുന്ന സ്നേഹത്തിന്റെ അടയാളമാണ്.",
    },
    hero: {
      estBadge: "ജനുവരി 1, 2000 മുതൽ • 26+ വർഷത്തെ പാചക കലാ പാരമ്പര്യം",
      titlePart1: "തനതായ രുചികൾ.",
      titleHighlight: "ശുദ്ധമായ ചേരുവകൾ.",
      titlePart2: "ന്യായമായ വില.",
      desc: "ചെറിയ കുടുംബ സംഗമങ്ങൾ മുതൽ ഇന്ത്യയിലുടനീളമുള്ള വലിയ വിവാഹങ്ങളും കോർപ്പറേറ്റ് സദ്യകളും വരെ, ഗുണ്ടൂരിൽ 2000 ജനുവരി 1-ന് ശ്രീ. പാർവതീശം വിശ്വനാഥുനി സ്ഥാപിച്ച കനക ദുർഗ കാറ്ററേഴ്സ് കഴിഞ്ഞ 26 വർഷത്തിനിടെ 10,000+ ചടങ്ങുകൾ നടത്തിയിട്ടുണ്ട്. ഞങ്ങളുടെ സ്വന്തം വീട്ടിലുണ്ടാക്കിയ മസാലകൾ, ശുദ്ധമായ മുളകുപൊടി, പ്രിസർവേറ്റീവുകളില്ലാത്ത ചേരുവകൾ, ശുദ്ധമായ നെയ്യ് എന്നിവ ഉപയോഗിച്ച് ശ്രദ്ധയോടെ ഭക്ഷണം തയ്യാറാക്കുന്നു. KDC FSSAI സർട്ടിഫൈഡ് ആണ്.",
      planBudget: "ബജറ്റ് പ്ലാൻ ചെയ്യുക",
      whatsappDirect: "വാട്സ്ആപ്പ് 8686865943",
      reviewsLink: "4.8 / 5.0 ഉപഭോക്തൃ റിവ്യൂകൾ (67)",
      statYears: "26+",
      statYearsSub: "സ്ഥാപിതം ജനു 1, 2000",
      statOccasions: "10,000+",
      statOccasionsSub: "സന്തോഷകരമായ ചടങ്ങുകൾ",
      statPure: "100% ശുദ്ധം",
      statPureSub: "തനി നാടൻ നെയ്യ്",
      statFssai: "FSSAI",
      statFssaiSub: "ഭക്ഷ്യ സുരക്ഷാ സർട്ടിഫിക്കറ്റ്",
      statExport: "ലോകമെമ്പാടും",
      statExportSub: "പാർസൽ കയറ്റുമതി",
      directDesk: "നേരിട്ടുള്ള സഹായം:",
      heroCardTitle: "റോയൽ പെല്ലി ഭോജനം",
      heroCardSub: "അമ്മിയിലരച്ച ചമ്മന്തിയും ശുദ്ധമായ നെയ്യും ചേർന്ന പരമ്പരാഗത വിവാഹ സദ്യ",
      feat1Title: "100% നെയ്യ്",
      feat1Sub: "ശുദ്ധമായ പശു നെയ്യ്",
      feat2Title: "ലൈവ് കൗണ്ടറുകൾ",
      feat2Sub: "ചൂടുള്ള ബൊബ്ബട്ടു & ജുന്നു",
      feat3Title: "FSSAI സർട്ടിഫൈഡ്",
      feat3Sub: "ശുചിത്വ പരിശോധന",
      pauseVideo: "വീഡിയോ നിർത്തുക",
      playVideo: "വീഡിയോ പ്ലേ ചെയ്യുക",
    },
    specialities: {
      badge: "പ്രസിദ്ധമായ പരമ്പരാഗത വിഭവങ്ങൾ",
      title: "ഞങ്ങളുടെ പ്രശസ്തമായ പ്രത്യേക വിഭവങ്ങൾ",
      sub: "ഇന്ത്യയിലുടനീളം കനക ദുർഗ കാറ്ററേഴ്സിനെ വീടുകളിൽ പ്രിയപ്പെട്ട പേരാക്കി മാറ്റിയ പരമ്പരാഗത രുചികൾ.",
      exploreLabel: "പ്രത്യേക മെനു കാണുക",
      dishesWord: "വിഭവങ്ങൾ",
      selectedForQuote: "കൊട്ടേഷനായി തിരഞ്ഞെടുത്തവ",
      allTab: "എല്ലാ വിഭവങ്ങളും",
      palavsTab: "പുലാവ് & ബിരിയാണി",
      sweetsTab: "മധുരപലഹാരങ്ങൾ & ജുന്നു",
      bhojanamTab: "വിവാഹ സദ്യ",
      showingWord: "കാണിക്കുന്നത്:",
      ofWord: "/",
      signatureDishesWord: "പ്രത്യേക വിഭവങ്ങൾ",
      pureVeg: "സസ്യാഹാരം",
      nonVeg: "മാംസാഹാരം",
      selectBtn: "തിരഞ്ഞെടുക്കുക",
      addedBtn: "ചേർത്തു",
      cat1Title: "പ്രത്യേക പുലാവുകളും ദം ബിരിയാണികളും",
      cat2Title: "പരമ്പരാഗത മധുരപലഹാരങ്ങളും ജുന്നുവും",
      cat3Title: "വിവാഹ സദ്യയും അമ്മി ചമ്മന്തികളും",
    },
    menuList: {
      badge: "KDC പാചക രുചികൾ ആസ്വദിക്കൂ • 18 വിഭാഗങ്ങൾ",
      title: "സമ്പൂർണ്ണ കാറ്ററിംഗ് മെനു & വിഭവങ്ങളുടെ പട്ടിക",
      sub: "ചിത്രങ്ങളും ലൈവ് കസ്റ്റമൈസേഷനും വഴി ഞങ്ങളുടെ പരമ്പരാഗത വിഭവങ്ങൾ പരിശോധിക്കൂ. നിങ്ങളുടെ ചടങ്ങിന് മുമ്പായി വിഭവത്തിന്റെ രൂപം കാണാൻ ഇഷ്ടമുള്ള ആഡ്-ഓണുകൾ തിരഞ്ഞെടുക്കൂ.",
      searchPh: "വിഭവങ്ങളോ വിഭാഗങ്ങളോ തിരയുക (ഉദാ. മിനപ ദോശ, ഇറാനി ചായ, ബട്ടർ നാൻ)...",
      allDiet: "എല്ലാം",
      vegOnly: "സസ്യാഹാരം മാത്രം",
      nonVegOnly: "മാംസാഹാരം മാത്രം",
      allCategories: "എല്ലാ 18 വിഭാഗങ്ങളും",
      expandAll: "എല്ലാം തുറക്കുക",
      collapseAll: "എല്ലാം അടയ്ക്കുക",
      subListLabel: "വിഭവങ്ങളുടെ പട്ടിക & ഫോട്ടോകൾ",
      selectBtn: "തിരഞ്ഞെടുക്കുക",
      addedBtn: "ചേർത്തു",
      groupsWord: "വിഭാഗങ്ങൾ",
      dishesWord: "വിഭവങ്ങൾ",
      selectedWord: "തിരഞ്ഞെടുത്തവ",
      noResults: "നിങ്ങളുടെ തിരയലിന് അനുയോജ്യമായ വിഭവങ്ങൾ കണ്ടെത്തിയില്ല.",
      clearFilters: "ഫിൽട്ടറുകൾ നീക്കുക",
      selectGroupBtn: "വിഭാഗം തിരഞ്ഞെടുക്കുക",
      allAddedBtn: "വിഭാഗം ചേർത്തു",
      customizePrefix: "ഓപ്ഷനുകൾ തിരഞ്ഞെടുക്കുക:",
      addonsAvailableHint: "അധിക ചേരുവകൾ ലഭ്യമാണ്",
      addSambarBtn: "+ ചൂടുള്ള സാമ്പാർ ചേർക്കുക",
      sambarAddedBtn: "✓ സാമ്പാർ ചേർത്തു",
      allCategoriesShort: "എല്ലാ വിഭാഗങ്ങളും",
      pairSambarPrompt: "ചട്ണികൾക്കൊപ്പം ചൂടുള്ള ടിഫിൻ സാമ്പാർ ചേർക്കുക",
      previewDishAria: "വിഭവത്തിന്റെ ചിത്രവും മെനുവും കാണുക",
      previewingAddonPrefix: "ചേർത്തത്:",
      addonsPreviewTitle: "അധിക ചേരുവകൾ തിരഞ്ഞെടുക്കുക (ലൈവ് ചിത്രം)",
      sectionMenuTitle: "ഈ വിഭാഗം മെനു",
      closeModalLabel: "അടയ്ക്കുക",
      hoverMobileHint: "കാർഡിൽ ഹോവർ ചെയ്യുക · വലിയ ചിത്രത്തിന് ക്ലിക്ക് ചെയ്യുക",
      tempAll: "എല്ലാം",
      tempHot: "ചൂടുള്ളവ",
      tempCold: "തണുത്തവ",
      beveragesTempAria: "പാനീയ താപനില ഫിൽട്ടർ",
      exitMenuBtn: "മെനുവിൽ നിന്ന് പുറത്തേക്ക് -> ലോകമെമ്പാടുമുള്ള കയറ്റുമതി",
      nextCategoryPrefix: "അടുത്ത മെനു:",
      autoAdvanceHint: "അടുത്ത വിഭാഗത്തിലേക്ക് പോകാൻ ക്ലിക്ക് ചെയ്യുക:",
      collapseBtn: "ചുരുക്കുക",
      expandBtn: "വിഭാഗങ്ങൾ",
      changeCategoryBtn: "വിഭാഗം മാറ്റുക",
    },
    export: {
      badge: "ആഗോള തെലുങ്ക് രുചി പാർസൽ",
      title: "എയർ-ടൈറ്റ് എക്സ്പോർട്ട് പാക്കിംഗോടെ ലോകമെമ്പാടും മധുരപലഹാരങ്ങൾ, അച്ചാറുകൾ, മസാലകൾ & നെയ്യ് ഡെലിവറി",
      desc: "വിദേശത്ത് തനതായ ഗുണ്ടൂർ രുചി കൊതിക്കുന്നുണ്ടോ? അമേരിക്ക, യുകെ, കാനഡ, ഓസ്‌ട്രേലിയ, സിംഗപ്പൂർ, ഗൾഫ് രാജ്യങ്ങൾ എന്നിവിടങ്ങളിലേക്ക് പ്രിസർവേറ്റീവുകളില്ലാത്ത ഗുണ്ടൂർ മുളകുപൊടി, മുൻകൂർ ഓർഡർ പ്രകാരമുള്ള ഓർഗാനിക് നെയ്യ്, വെജ് & നോൺ-വെജ് അച്ചാറുകൾ, പൊടികൾ, മധുരപലഹാരങ്ങൾ എന്നിവ സുരക്ഷിതമായി അയക്കുന്നു.",
      items: [
        "ഗുണ്ടൂർ മുളകുപൊടി (പ്രിസർവേറ്റീവുകളില്ലാത്തത്)",
        "ഓർഗാനിക് നാടൻ നെയ്യ് (പ്രീ-ഓർഡർ മാത്രം • ഡാൽഡ ഇല്ല)",
        "വെജ് & നോൺ-വെജ് ഗുണ്ടൂർ അച്ചാറുകൾ",
        "പരമ്പരാഗത പൊടികൾ (മസാലപ്പൊടികൾ)",
        "കാജു ബൊബ്ബട്ടു & പരമ്പരാഗത മധുരപലഹാരങ്ങൾ",
      ],
      cardTitle: "ദേശീയ & അന്തർദേശീയ പാർസൽ ബുക്ക് ചെയ്യുക",
      cardSub: "എയർപോർട്ട് കസ്റ്റംസ് മാനദണ്ഡങ്ങൾക്കനുസൃതമായ ലീക്ക്-പ്രൂഫ് പാക്കിംഗും വേഗത്തിലുള്ള കൊറിയർ സേവനവും ഞങ്ങൾ ഉറപ്പാക്കുന്നു.",
      whatsappBtn: "പാർസൽ നിരക്കുകൾക്കായി വാട്സ്ആപ്പ് ചെയ്യുക",
      callBtn: "വിളിക്കുക: 8686865943",
      viewPackagingMenuBtn: "ഞങ്ങളുടെ പാക്കേജിംഗ് ഫുഡ് മെനു",
    },
    testimonials: {
      badge: "സാക്ഷ്യപ്പെടുത്തിയ ഉപഭോക്തൃ അഭിപ്രായങ്ങൾ",
      title: "ഉപഭോക്തൃ അനുഭവങ്ങളും സത്യസന്ധമായ അഭിപ്രായങ്ങളും",
      sub: "കുടുംബങ്ങൾ, വിവാഹ സംഘാടകർ, വിദേശ പാർസൽ സ്വീകർത്താക്കൾ എന്നിവരുടെ വിശദമായ അനുഭവങ്ങൾ. പൂർണ്ണ സുതാര്യതയ്ക്കായി ഉയർന്ന റേറ്റിംഗ് മുതൽ ക്രമീകരിച്ചിരിക്കുന്നു.",
      servedBanner: "2000 മുതൽ 10,000+ ചടങ്ങുകളിൽ സേവനം നൽകി",
      sortOrder: "ശരാശരി റേറ്റിംഗ്: 4.8 / 5.0 (67 റിവ്യൂകൾ)",
      allRatings: "എല്ലാ റേറ്റിംഗുകളും",
      fiveStarOnly: "5.0 ★ മാത്രം",
      showingWord: "കാണിക്കുന്നത്:",
      ofWord: "/",
      reviewsWord: "റിവ്യൂകൾ",
      praisedLabel: "പ്രശംസിച്ചത്:",
      verifiedLabel: "സാക്ഷ്യപ്പെടുത്തിയ റിവ്യൂ",
      helpfulLabel: "സഹായകരം",
    },
    occasions: {
      badge: "സമ്പൂർണ്ണ ആതിഥ്യ സേവനം",
      title: "ജീവിതത്തിലെ എല്ലാ ശുഭമുഹൂർത്തങ്ങൾക്കും മികച്ച കാറ്ററിംഗ്",
      sub: "50 മുതൽ 10,000+ അതിഥികൾ വരെയുള്ള ചടങ്ങുകൾ അനായാസം നടത്തുന്നതിന് മൊബൈൽ അടുക്കളകൾ, പ്രധാന പാചകക്കാർ, പരിശീലനം ലഭിച്ച സേവന സംഘം എന്നിവ സജ്ജമാണ്.",
      planBtn: "ഈ ചടങ്ങിനായി മെനു പ്ലാൻ ചെയ്യുക",
    },
    menuHelp: {
      badge: "പ്രത്യേക മെനു ഉപദേശക സേവനം",
      titleMain: "മെനു തിരഞ്ഞെടുക്കുന്നതിൽ ആശയക്കുഴപ്പമുണ്ടോ?",
      titleAccent: "വിഷമിക്കേണ്ട, നിങ്ങളെ സഹായിക്കാൻ ഞങ്ങൾ ഒപ്പമുണ്ട്.",
      quote: "\"ചെറുതായാലും വലുതായാലും, കനക ദുർഗ കാറ്ററേഴ്സ് ഭക്ഷണത്തോടൊപ്പം ഏതൊരു ആഘോഷവും അവിസ്മരണീയമാകുന്നു.\"",
      desc: "50 അതിഥികളുള്ള ചെറിയ കുടുംബ ചടങ്ങായാലും 10,000+ അതിഥികളുള്ള വലിയ ആഘോഷമായാലും, സ്ഥാപകൻ ശ്രീ. പാർവതീശം വിശ്വനാഥുനിയും ഞങ്ങളുടെ പാചക സംഘവും നിങ്ങളുടെ ബജറ്റിനും അഭിരുചിക്കും അനുയോജ്യമായ മെനു തയ്യാറാക്കാൻ വ്യക്തിപരമായി സഹായിക്കുന്നു.",
      card1Title: "100% നിങ്ങളുടെ അഭിരുചിക്കും പാരമ്പര്യത്തിനും അനുസൃതം",
      card1Desc: "നിർബന്ധിത പാക്കേജുകളില്ല. ഗുണ്ടൂർ സ്റ്റാർട്ടറുകൾ മുതൽ ലൈവ് തവ ബൊബ്ബട്ടുവും അച്ചാറുകളും വരെ ഓരോ വിഭവവും നിങ്ങൾക്ക് തിരഞ്ഞെടുക്കാം.",
      card2Title: "മിതമായ നിരക്കിൽ ഉയർന്ന ഗുണമേന്മ",
      card2Desc: "ഇടനിലക്കാരില്ലാത്ത സുതാര്യമായ നിരക്കുകൾ, ശുദ്ധമായ ചേരുവകൾ, 100% ശുദ്ധമായ നെയ്യ്.",
      card3Title: "സൗജന്യ വിദഗ്ദ്ധ ഉപദേശം",
      card3Desc: "ഞങ്ങളുടെ സ്ഥാപകന്റെ ഡെസ്കിൽ നിന്ന് നേരിട്ട് സൗജന്യ പാചക ഉപദേശം നേടൂ. ഫോൺ അല്ലെങ്കിൽ വാട്സ്ആപ്പ് വഴി ഉടൻ ബന്ധപ്പെടൂ.",
      whatsappBtn: "വാട്സ്ആപ്പ് മെനു സഹായം",
      callBtn: "വിളിക്കുക: 7416122442",
    },
    quote: {
      badge: "സ്ഥാപക ഡെസ്കിൽ നിന്ന് നേരിട്ട് • ഇവന്റ് എസ്റ്റിമേറ്റ്",
      title: "നിങ്ങളുടെ പ്രത്യേക ചടങ്ങിനായി കൊട്ടേഷൻ നേടൂ",
      sub: "നിങ്ങളുടെ ചടങ്ങിനെക്കുറിച്ച് പറയൂ. ശ്രീ. പാർവതീശം വിശ്വനാഥുനിയും സംഘവും മികച്ച മെനുവും ന്യായമായ ബജറ്റ് എസ്റ്റിമേറ്റും നൽകുന്നതാണ്.",
      directHelpline: "നേരിട്ടുള്ള ഹെൽപ്പ്‌ലൈൻ",
      sec1Title: "1. ബന്ധപ്പെടാനുള്ള വിവരങ്ങൾ",
      fullNameLabel: "പൂർണ്ണ നാമം",
      fullNamePh: "നിങ്ങളുടെ പേര് നൽകുക",
      mobileLabel: "മൊബൈൽ നമ്പർ",
      mobilePh: "10 അക്ക നമ്പർ",
      emailLabel: "ഇമെയിൽ വിലാസം",
      emailOptional: "(നിർബന്ധമില്ല)",
      emailPh: "ഉദാ. name@example.com",
      sec2Title: "2. ചടങ്ങിന്റെ വിവരങ്ങൾ",
      occasionLabel: "ചടങ്ങിന്റെ തരം",
      occasionsOptions: [
        { value: "Marriages & Reception Banquets", label: "വിവാഹം & റിസപ്ഷൻ സദ്യ" },
        { value: "Gruhapravesam & Housewarming", label: "ഗൃഹപ്രവേശം & വാസ്തു പൂജ" },
        { value: "Sreemantham & Cradle Ceremony", label: "സീമന്തം & പേരിടൽ ചടങ്ങ്" },
        { value: "Upanayanam & Dhoti / Half-Saree", label: "ഉപനയനം & മുണ്ട് / ദാവണി ചടങ്ങ്" },
        { value: "Birthday & Engagement", label: "ജന്മദിനം & വിവാഹനിശ്ചയം" },
        { value: "Annadanam & Sacred Mahotsavam", label: "അന്നദാനം & ക്ഷേത്ര മഹോത്സവം" },
        { value: "Corporate & Political Conclave", label: "കോർപ്പറേറ്റ് & സമ്മേളനങ്ങൾ" },
        { value: "Other", label: "മറ്റു ചടങ്ങുകൾ" },
      ],
      eventDateLabel: "ചടങ്ങിന്റെ തീയതി",
      eventDateHint: "വരാനിരിക്കുന്ന തീയതി തിരഞ്ഞെടുക്കുക.",
      menuStyleLabel: "ഭക്ഷണ രീതി",
      styleVeg: "ശുദ്ധ സസ്യാഹാരം",
      styleNonVeg: "മാംസാഹാരം",
      styleMixed: "സസ്യാഹാരവും മാംസാഹാരവും ചേർന്നത്",
      guestCountLabel: "പ്രതീക്ഷിക്കുന്ന അതിഥികൾ",
      guestCountHint: "എണ്ണം തിരഞ്ഞെടുക്കുക അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യുക",
      locationLabel: "സ്ഥലം / ഓഡിറ്റോറിയം വിലാസം",
      gpsBtn: "നിലവിലെ ലൊക്കേഷൻ / GPS ഉപയോഗിക്കുക",
      gpsLoading: "കണ്ടെത്തുന്നു...",
      locationPh: "നഗരം, സ്ഥലം അല്ലെങ്കിൽ ഓഡിറ്റോറിയത്തിന്റെ പേര് നൽകുക...",
      locationHint: "GPS ഉപയോഗിക്കുക അല്ലെങ്കിൽ നിങ്ങളുടെ സ്ഥലപ്പേര് നൽകുക.",
      sec3Title: "3. മെനു ചർച്ച ചെയ്യാൻ ഞങ്ങളുടെ ടീം എപ്പോൾ വിളിക്കണം?",
      callbackDateLabel: "വിളിക്കേണ്ട തീയതി",
      callbackTimeLabel: "അനുയോജ്യമായ സമയം",
      callbackReminderHint: "ഭാവി തീയതിയാണെങ്കിൽ അന്ന് 2 റിമൈൻഡറുകൾ ഷെഡ്യൂൾ ചെയ്യും: രാവിലെ 7:00-നും സ്ലോട്ടിന് 10 മിനിറ്റ് മുമ്പും.",
      timeSlots: [
        { value: "Immediate / Any Time", label: "ഉടൻ / ഏത് സമയത്തും" },
        { value: "08:00 AM - 09:00 AM", label: "08:00 AM - 09:00 AM" },
        { value: "09:00 AM - 10:00 AM", label: "09:00 AM - 10:00 AM" },
        { value: "10:00 AM - 11:00 AM", label: "10:00 AM - 11:00 AM" },
        { value: "11:00 AM - 12:00 PM", label: "11:00 AM - 12:00 PM" },
        { value: "12:00 PM - 01:00 PM", label: "12:00 PM - 01:00 PM" },
        { value: "01:00 PM - 02:00 PM", label: "01:00 PM - 02:00 PM" },
        { value: "02:00 PM - 03:00 PM", label: "02:00 PM - 03:00 PM" },
        { value: "03:00 PM - 04:00 PM", label: "03:00 PM - 04:00 PM" },
        { value: "04:00 PM - 05:00 PM", label: "04:00 PM - 05:00 PM" },
        { value: "05:00 PM - 06:00 PM", label: "05:00 PM - 06:00 PM" },
        { value: "06:00 PM - 07:00 PM", label: "06:00 PM - 07:00 PM" },
        { value: "07:00 PM - 08:00 PM", label: "07:00 PM - 08:00 PM" },
        { value: "08:00 PM - 09:00 PM", label: "08:00 PM - 09:00 PM" },
      ],
      notesLabel: "പ്രത്യേക കുറിപ്പുകൾ / മെനു താല്പര്യങ്ങൾ",
      notesPh: "പനസകായ പുലാവ്, കാജു ബൊബ്ബട്ടു പോലുള്ള പ്രത്യേക വിഭവങ്ങളോ ആവശ്യങ്ങളോ രേഖപ്പെടുത്തുക...",
      includedFromSpec: "പ്രത്യേക വിഭവങ്ങളിൽ നിന്ന് ചേർത്തവ:",
      submitBtn: "കൊട്ടേഷൻ സമർപ്പിക്കുക & കോൾ ഷെഡ്യൂൾ ചെയ്യുക",
      submittingBtn: "സമർപ്പിക്കുന്നു...",
      submittingShort: "അയക്കുന്നു...",
      whatsappSendBtn: "വാട്സ്ആപ്പ് വഴി അയക്കുക (8686865943)",
      whatsNextTitle: "അടുത്തതായി എന്ത് സംഭവിക്കും?",
      instantGuarantee: "വേഗത്തിലുള്ള മറുപടി ഉറപ്പ്",
      next1Title: "നേരിട്ടുള്ള സ്ഥാപക ഉപദേശം:",
      next1Desc: "ശ്രീ. പാർവതീശം വിശ്വനാഥുനി നിങ്ങളുടെ ആവശ്യങ്ങൾ നേരിട്ട് പരിശോധിക്കും.",
      next2Title: "സുതാര്യമായ നിരക്കുകൾ:",
      next2Desc: "മറഞ്ഞിരിക്കുന്ന നിരക്കുകളില്ലാതെ ഓരോ പ്ലേറ്റിനും വ്യക്തമായ തുക.",
      next3Title: "100% ശുദ്ധമായ നെയ്യും മസാലകളും:",
      next3Desc: "ഓരോ സദ്യയ്ക്കും പൊടിച്ച മസാലകളും ശുദ്ധമായ നെയ്യും ഉപയോഗിച്ചുള്ള പാചകം.",
      privacyNote: "FSSAI ലൈസൻസുള്ള അടുക്കള. അനാവശ്യ കോളുകളില്ല, മാന്യമായ ഉപദേശം മാത്രം.",
    },
    founder: {
      badge: "പാരമ്പര്യവും ശുദ്ധിയും ഒന്നാമത്",
      title: "26 വർഷത്തെ വിട്ടുവീഴ്ചയില്ലാത്ത രുചി, വീട്ടിലുണ്ടാക്കിയ മസാലകൾ & ആത്മാർത്ഥമായ ആതിഥ്യം",
      desc: "2000 ജനുവരി 1-ന് ഗുണ്ടൂരിൽ ശ്രീ. പാർവതീശം വിശ്വനാഥുനി ഒരൊറ്റ പ്രതിജ്ഞയോടെ കനക ദുർഗ കാറ്ററേഴ്സ് സ്ഥാപിച്ചു: \"ചേരുവകളിൽ ഒരിക്കലും വിട്ടുവീഴ്ച ചെയ്യരുത്, കൃത്രിമ നിറങ്ങളോ രാസവസ്തുക്കളോ ചേർക്കരുത്, ഓരോ ചടങ്ങും നമ്മുടെ സ്വന്തം വീട്ടിലെ കല്യാണം പോലെ പാചകം ചെയ്യണം.\"",
      storyPara1: "2000 ജനുവരി 1-ന് ശ്രീ. പാർവതീശം വിശ്വനാഥുനി സ്ഥാപിച്ച കനക ദുർഗ കാറ്ററേഴ്സ് (KDC), പാചകകലയോടുള്ള ആഴമേറിയ സ്നേഹത്തോടെയാണ് ആരംഭിച്ചത്. ഹൃദയം കൊണ്ട് തികഞ്ഞ ഭക്ഷണപ്രിയനായ ശ്രീ. പാർവതീശം വിശ്വസിച്ചിരുന്നത് അവിസ്മരണീയമായ പാചകം കുറുക്കുവഴികളിലൂടെയല്ല—ഓരോ തവണയും അടിസ്ഥാന തത്വങ്ങൾ ശരിയായി പാലിക്കുന്നതിലൂടെയാണ് ഉണ്ടാകുന്നതെന്നാണ്.",
      storyPillarsLead: "ആദ്യ ദിനം മുതൽ തന്നെ അദ്ദേഹം KDC അടുക്കളയിൽ വിട്ടുവീഴ്ചയില്ലാത്ത മൂന്ന് തൂണുകൾ സ്ഥാപിച്ചു:",
      storyPillars: [
        "പാചകത്തിന്റെ ഓരോ ഘട്ടത്തിലും ശുചിത്വമുള്ള ചുറ്റുപാടുകൾ",
        "ദിവസവും കൃഷിയിടങ്ങളിൽ നിന്ന് ശേഖരിക്കുന്ന പുതിയ പച്ചക്കറികൾ",
        "തനതായ ചേരുവകൾ — വീട്ടിൽ പൊടിച്ച മസാലകളും ശുദ്ധമായ മുളകുപൊടിയും മുതൽ പ്രിസർവേറ്റീവുകളില്ലാത്ത ചേരുവകളും ശുദ്ധമായ നെയ്യും വരെ",
      ],
      storyPara2: "ആ ലളിതവും ഉറച്ചതുമായ നിലവാരമാണ് എല്ലാ മാറ്റങ്ങൾക്കും കാരണമായത്. 26 വർഷത്തിനിടയിൽ, ശ്രീ. പാർവതീശം ഇന്ത്യയിലുടനീളം 10,000-ത്തിലധികം ചടങ്ങുകൾക്ക് നേരിട്ട് നേതൃത്വം നൽകി — ചെറിയ കുടുംബ ചടങ്ങുകൾ മുതൽ വലിയ വിവാഹങ്ങൾക്കും കോർപ്പറേറ്റ് സദ്യകൾക്കും വരെ ന്യായമായ വിലയും ഹൃദ്യമായ ആതിഥേയത്വവും (അതിഥി ദേവോ ഭവ) തനതായ ഗുണ്ടൂർ രുചികളും എത്തിച്ചു.",
      visionary: "ദീർഘദർശിയായ പാചക കലാകാരൻ",
      founderName: "ശ്രീ. പാർവതീശം വിശ്വനാഥുനി",
      founderSub: "സ്ഥാപകൻ & മുഖ്യ ഷെഫ് • ജനുവരി 1, 2000",
      civicTitle: "പൗര സ്വീകരണങ്ങളും ബഹുമതികളും",
      civicDesc: "തെലുങ്ക് ആതിഥ്യത്തിനും സമയനിഷ്ഠയ്ക്കും മാതൃകയായ മഹാസദ്യകൾ വിജയകരമായി നടത്തിയതിന് പാമുരു ജനതയുടെ ആദരവ് ഏറ്റുവാങ്ങി.",
      yearsPurity: "വർഷത്തെ ശുദ്ധി",
      megaFeasts: "മഹാസദ്യകൾ",
      speakBtn: "ശ്രീ. പാർവതീശവുമായി സംസാരിക്കുക: 7416122442",
      reviewsBtn: "★ 4.8 ഞങ്ങളുടെ ഉപഭോക്താക്കളുടെ റിവ്യൂകൾ വായിക്കുക",
      masalaTitle: "സ്വന്തമായി തയ്യാറാക്കുന്ന മസാലകൾ",
      masalaDesc: "കടകളിലെ റെഡിമെയ്ഡ് പൊടികൾ ഞങ്ങൾ ഉപയോഗിക്കാറില്ല. ഗരം മസാലയും ബിരിയാണി മസാലയും ഞങ്ങളുടെ സംഘം സ്വയം വറുത്തു പൊടിക്കുന്നു.",
      chilliesTitle: "വെയിലിൽ ഉണക്കി ഇടിച്ച് പൊടിച്ച ഗുണ്ടൂർ മുളക്",
      chilliesDesc: "ഗുണ്ടൂർ മുളക് ചന്തയിൽ നിന്ന് നേരിട്ട് വാങ്ങി വെയിലിൽ ഉണക്കി സ്വാഭാവിക നിറവും സുഗന്ധവും നിലനിർത്തി പൊടിക്കുന്നു.",
      gheeTitle: "100% ശുദ്ധമായ നാടൻ നെയ്യ്",
      gheeDesc: "ചൂടുള്ള ചോറിലും ബൊബ്ബട്ടു, ജുന്നു, പുലാവുകളിലും ശുദ്ധമായ പശു, എരുമ നെയ്യ് മാത്രം ധാരാളമായി ഉപയോഗിക്കുന്നു.",
      pricingTitle: "ന്യായമായ ഇടത്തരം നിരക്കുകൾ",
      pricingDesc: "വൻ ഹോട്ടൽ കമ്മീഷനുകളില്ലാതെ രാജകീയ നിലവാരം. നിങ്ങളുടെ ഓരോ രൂപയും അതിഥികളുടെ ഇലയിൽ പ്രതിഫലിക്കും.",
      fssaiTitle: "FSSAI ലൈസൻസുള്ള അടുക്കള",
      govtApproved: "· സർക്കാർ അംഗീകൃതം",
      fssaiDesc: "100% ഭക്ഷ്യ സുരക്ഷാ മാനദണ്ഡങ്ങൾ, RO കുടിവെള്ള പാചകം, ശുദ്ധമായ ചേരുവകൾ, കർശന ശുചിത്വം.",
    },
    faq: {
      badge: "പൊതുവായ ചോദ്യങ്ങൾക്കുള്ള ഉത്തരങ്ങൾ",
      title: "പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ (FAQ)",
      sub: "സേവന മേഖലകൾ, കുറഞ്ഞ അതിഥി എണ്ണം, രുചി പരിശോധന, സാത്വിക മെനു, മൊബൈൽ അടുക്കള എന്നിവയെക്കുറിച്ചുള്ള വിവരങ്ങൾ.",
      expandAll: "എല്ലാ ഉത്തരങ്ങളും തുറക്കുക",
      collapseAll: "എല്ലാം അടയ്ക്കുക",
      quoteLinkLabel: "കൊട്ടേഷൻ ഫോം തുറക്കുക",
      items: [
        {
          question: "എന്തുകൊണ്ട് ഞങ്ങളെ തിരഞ്ഞെടുക്കണം? (Why us?)",
          answer: "ഭക്ഷണം പാചകം ചെയ്യുന്നത് ഞങ്ങൾക്ക് ഇഷ്ടമാണ്, സ്നേഹത്തോടെ വിളമ്പുന്നത് ഇഷ്ടമാണ്, നല്ല ഭക്ഷണത്തെ ഞങ്ങൾ ഹൃദയപൂർവ്വം സ്നേഹിക്കുന്നു.",
        },
        {
          question: "ഏതൊക്കെ പ്രദേശങ്ങളിലാണ് നിങ്ങൾ കാറ്ററിംഗ് സേവനം നൽകുന്നത്?",
          answer: "ആന്ധ്രാപ്രദേശിലെ എല്ലാ ജില്ലകളിലും ഞങ്ങൾ സേവനം നൽകുന്നു, കൂടാതെ അഭ്യർത്ഥന പ്രകാരം അയൽ സംസ്ഥാനങ്ങളിലെ വലിയ വിവാഹങ്ങൾക്കും ഞങ്ങൾ എത്താറുണ്ട്.",
        },
        {
          question: "കുറഞ്ഞ അതിഥി എണ്ണത്തിന് പരിധിയുണ്ടോ?",
          answer: "ഉണ്ട്, ഞങ്ങളുടെ സാധാരണ പരിധി 50 അതിഥികളാണ്; എങ്കിലും തിരക്കില്ലാത്ത സീസണുകളിൽ അതിൽ കുറഞ്ഞ ചെറിയ കുടുംബ ചടങ്ങുകളും ഏറ്റെടുക്കാറുണ്ട്.",
        },
        {
          question: "വിളമ്പുന്ന ജീവനക്കാരെയും ഉപകരണങ്ങളെയും നൽകാറുണ്ടോ?",
          answer: "ഉണ്ട് — വിളമ്പുന്ന ജീവനക്കാർ, ഡൈനിംഗ് ടേബിളുകൾ, കസേരകൾ, വാഴയിലകൾ, കുടിവെള്ള സേവനം, ലൈവ് കൗണ്ടറുകൾ, ശുചീകരണ സംഘം എന്നിവയെല്ലാം നിങ്ങളുടെ ബുക്കിംഗിൽ ഉൾപ്പെടുത്താം.",
        },
        {
          question: "ബുക്ക് ചെയ്യുന്നതിന് മുമ്പ് ഭക്ഷണം രുചിച്ചു നോക്കാൻ കഴിയുമോ?",
          answer: "അത് സീസണിനെ ആശ്രയിച്ചിരിക്കുന്നു. ടേസ്റ്റിംഗ് സെഷൻ ഷെഡ്യൂൾ ചെയ്യുന്നതിനായി ദയവായി ഞങ്ങളെ ബന്ധപ്പെടുക.",
        },
        {
          question: "കൊട്ടേഷൻ എങ്ങനെ ലഭിക്കും?",
          answer: "കൊട്ടേഷൻ ഫോം പൂരിപ്പിക്കുക; നിങ്ങളുടെ മെനു സ്വയം തിരഞ്ഞെടുത്ത് കൊട്ടേഷൻ ഫോം വഴി ഞങ്ങൾക്ക് അയക്കാനും സാധിക്കും. ഞങ്ങളുടെ ടീം അത് പരിശോധിച്ച് സാധാരണയായി 24 മണിക്കൂറിനുള്ളിൽ വിശദമായ കൊട്ടേഷനുമായി നിങ്ങളെ വിളിക്കുന്നതാണ്.",
          hasQuoteLink: true,
        },
        {
          question: "ശുദ്ധ സസ്യാഹാരവും സാത്വിക ഭക്ഷണ രീതികളും കൈകാര്യം ചെയ്യാറുണ്ടോ?",
          answer: "ഉണ്ട്. സസ്യാഹാര പാചകത്തിനായി ഞങ്ങൾ പ്രത്യേക അടുക്കള വിഭാഗങ്ങൾ സൂക്ഷിക്കുന്നു, ഉള്ളിയും വെളുത്തുള്ളിയും ഇല്ലാതെ പൂർണ്ണമായ സാത്വിക മെനുവും തയ്യാറാക്കി നൽകും.",
        },
        {
          question: "യാത്രാവഴിയിൽ ശരിയായ അടുക്കള ഇല്ലെങ്കിലും ബസ് യാത്രകൾക്ക് ഭക്ഷണം ഒരുക്കാമോ?",
          answer: "തീർച്ചയായും! ഞങ്ങളുടെ സംഘം സ്വന്തം വാഹനത്തിൽ മുന്നേ യാത്ര ചെയ്ത് നിങ്ങൾ നിർത്തുന്ന സ്ഥലങ്ങളിൽ മൊബൈൽ അടുക്കള സജ്ജമാക്കുന്നു, അതിനാൽ യാത്രയിലും വീട്ടിലുണ്ടാക്കിയതുപോലുള്ള ഭക്ഷണം ആസ്വദിക്കാം.",
        },
      ],
      bottomPrompt: "ഇനിയും സംശയങ്ങളുണ്ടോ? ഏത് സമയത്തും വിളിക്കൂ — ഞങ്ങൾ 24×7 ലഭ്യമാണ്.",
      callNowBtn: "വിളിക്കുക 7416122442",
      altCallBtn: "വിളിക്കുക 8686865943",
      whatsappBtn: "വാട്സ്ആപ്പ്",
    },
    reserveBanner: {
      badge: "ശുഭമുഹൂർത്ത തീയതികൾ നേരത്തെ ബുക്ക് ചെയ്യൂ",
      title: "കനക ദുർഗ കാറ്ററേഴ്സ് — ഗുണ്ടൂരിൽ നിന്ന് ഇന്ത്യയിലുടനീളം തനതായ രുചി",
      desc: "2000 മുതൽ സ്ഥാപകൻ ശ്രീ. പാർവതീശം വിശ്വനാഥുനിയുടെ നേതൃത്വത്തിൽ. തീയതി ഉറപ്പാക്കുന്നതിനും മെനു വിവരങ്ങൾക്കും നേരിട്ടുള്ള ഹോട്ട്‌ലൈനുകളിലോ വാട്സ്ആപ്പിലോ ബന്ധപ്പെടുക.",
      primaryLabel: "പ്രധാന നമ്പർ:",
      altLabel: "മറ്റൊരു നമ്പർ:",
      exportLabel: "ലോകമെമ്പാടുമുള്ള മധുര & അച്ചാർ പാർസലുകൾ",
      emailLabel: "ഇമെയിൽ:",
      callBtn: "വിളിക്കുക: 7416122442",
      whatsappBtn: "വാട്സ്ആപ്പ് ചാറ്റ്",
      reviewsBtn: "4.8★ ഉപഭോക്തൃ അഭിപ്രായങ്ങൾ",
    },
    footer: {
      aboutTitle: "കനക ദുർഗ കാറ്ററേഴ്സ്",
      aboutDesc: "2000 ജനുവരി 1-ന് ഗുണ്ടൂരിൽ ശ്രീ. പാർവതീശം വിശ്വനാഥുനി സ്ഥാപിച്ചു. 26+ വർഷങ്ങളായി ഇന്ത്യയിലുടനീളമുള്ള 10,000+ കുടുംബങ്ങൾക്ക് വീട്ടിലുണ്ടാക്കിയ മസാലകളും 100% ശുദ്ധമായ നെയ്യും ഉപയോഗിച്ച് സേവനം നൽകുന്നു.",
      felicitated: "പാമുരു ജനതയുടെ ആദരവ് ലഭിച്ചത്",
      clientRatingLink: "4.8/5.0 റേറ്റിംഗ് · 67 റിവ്യൂകൾ",
      fssaiBadge: "FSSAI ലൈസൻസുള്ള അടുക്കള & ഭക്ഷ്യ സുരക്ഷാ മാനദണ്ഡങ്ങൾ",
      dishesTitle: "ഞങ്ങളുടെ പ്രത്യേക വിഭവങ്ങൾ",
      dishes: [
        { key: "Panasakaya Palav", label: "പനസകായ പുലാവ് (ചക്ക)" },
        { key: "Avakaya & Usirikaya Palav", label: "ആവക്കായ & നെല്ലിക്ക പുലാവ്" },
        { key: "Eluru Junnu", label: "ഏലൂരു ജുന്നു" },
        { key: "Bobbattlu", label: "ബൊബ്ബട്ടു" },
        { key: "Guntur Dum Mutton Biryani", label: "ഗുണ്ടൂർ ദം മട്ടൺ ബിരിയാണി" },
        { key: "Palleturu & Pelli Bhojanam", label: "പരമ്പരാഗത നാടൻ വിവാഹ സദ്യ" },
        { key: "Konda Perugu (Thick Earthen Curd)", label: "മൺകലത്തിലെ കട്ടത്തൈര്" },
        { key: "Authentic Stone-Ground Roti Pachallu & Karapodulu", label: "അമ്മി ഗോംഗൂര & രോട്ടി ചമ്മന്തികൾ" },
      ],
      parcelTitle: "ലോകമെമ്പാടുമുള്ള പാർസൽ & ചടങ്ങുകൾ",
      parcelSub: "ആഗോള അച്ചാർ & മധുര കയറ്റുമതി",
      occasionsList: [
        "ചിക്കൻ, മട്ടൺ & ചെമ്മീൻ അച്ചാറുകൾ",
        "വിവാഹങ്ങളും റിസപ്ഷൻ സദ്യകളും",
        "ഗൃഹപ്രവേശവും വീട്ടുപൂജകളും",
        "അന്നദാനവും പുണ്യ ചടങ്ങുകളും",
        "സമ്മേളനങ്ങളും പൊതുപരിപാടികളും",
      ],
      contactTitle: "നേരിട്ടുള്ള ബുക്കിംഗ് ഹോട്ട്‌ലൈൻ",
      primaryLabel: "പ്രധാന നമ്പർ:",
      altLabel: "മറ്റൊരു നമ്പർ:",
      whatsappLabel: "വാട്സ്ആപ്പ്:",
      emailLabel: "ഇമെയിൽ:",
      hqAddress: "ഗുണ്ടൂർ (ആസ്ഥാനം), ആന്ധ്രാപ്രദേശ്. ഇന്ത്യയിലുടനീളം മൊബൈൽ കാറ്ററിംഗ് സേവനം.",
      viewReviewsBtn: "★ 4.8 ഞങ്ങളുടെ ഉപഭോക്താക്കളുടെ റിവ്യൂകൾ വായിക്കുക",
      copyright: "© 2000 - 2026 കനക ദുർഗ കാറ്ററേഴ്സ് (ഗുണ്ടൂർ). എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം. സ്ഥാപകൻ: ശ്രീ. പാർവതീശം വിശ്വനാഥുനി.",
      bottomRating: "4.8★ ഉപഭോക്തൃ റേറ്റിംഗ്",
      bottomHotline: "ഹോട്ട്‌ലൈൻ 7416122442",
      bottomWhatsapp: "വാട്സ്ആപ്പ് ഡെസ്ക്",
    },
    floating: {
      whatsapp: "വാട്സ്ആപ്പ്",
      quoteBtn: "കൊട്ടേഷൻ നേടുക",
    },
    modal: {
      kicker: "ശുഭ ആഘോഷങ്ങൾ • സ്ഥാപിതം 2000",
      title: "കൊട്ടേഷൻ അഭ്യർത്ഥന രേഖപ്പെടുത്തി!",
      refCode: "റഫറൻസ് കോഡ്:",
      transmittedTitle: "സ്ഥാപകന്റെ ഡെസ്കിലേക്ക് അയച്ചു",
      transmittedBeforeEmail: "നിങ്ങളുടെ ചടങ്ങിന്റെ വിവരങ്ങൾ രേഖപ്പെടുത്തി",
      transmittedAfterEmail: "ലേക്ക് അയച്ചിരിക്കുന്നു. ശ്രീ. പാർവതീശം വിശ്വനാഥുനിയും സംഘവും നിങ്ങളുടെ മെനു ആവശ്യങ്ങൾ പരിശോധിക്കും.",
      clientLabel: "ഉപഭോക്താവ്:",
      occasionDateLabel: "ചടങ്ങും തീയതിയും:",
      guestsStyleLabel: "അതിഥികളും രീതിയും:",
      guestsWord: "അതിഥികൾ",
      venueLabel: "സ്ഥലം / നഗരം:",
      selectedItemsLabel: "തിരഞ്ഞെടുത്ത മെനു വിഭവങ്ങൾ:",
      noSelectedItems: "പ്രത്യേക വിഭവങ്ങൾ തിരഞ്ഞെടുത്തിട്ടില്ല (മുഴുവൻ ഷെഫ് ഉപദേശം)",
      whatsappBtn: "വിഭവ പട്ടിക സഹിതം വാട്സ്ആപ്പിൽ അയക്കുക",
      emailBtn: "ഇമെയിൽ വഴി അയക്കുക",
      calendarReminderBtn: "കലണ്ടറിൽ 2 കോൾ റിമൈൻഡറുകൾ ചേർക്കുക",
      remindersScheduledTitle: "അന്നത്തേക്ക് 2 കോൾബാക്ക് റിമൈൻഡറുകൾ ഷെഡ്യൂൾ ചെയ്തു",
      callBtn: "സ്ഥാപകനെ നേരിട്ട് വിളിക്കുക: 7416122442",
      doneBtn: "പൂർത്തിയായി / ജാലകം അടയ്ക്കുക",
    },
  },
};
