export interface ClientReview {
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

export const clientReviewsData: ClientReview[] = [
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

import type { Language } from './translations';

interface ReviewI18n {
  author: string;
  timeAgo: string;
  event: string;
  location: string;
  headline: string;
  text: string;
  highlightedDishes: string[];
}

const reviewI18n: Record<'te' | 'hi', Record<string, ReviewI18n>> = {
  te: {
    "rev-501": {
      author: "రావు వెంకట సత్యనారాయణ",
      timeAgo: "2 వారాల క్రితం",
      event: "భారీ వివాహం (1,800 అతిథులు)",
      location: "గుంటూరు కళ్యాణ మండపం",
      headline: "అసలైన ఆంధ్ర సంప్రదాయ రుచులకు సాటిలేని వేదిక. ప్రతి అతిథీ పనసకాయ పలావ్‌ను ప్రశంసించారు!",
      text: "గుంటూరులో మా అబ్బాయి పెళ్లి విందు కోసం కనక దుర్గ క్యాటరర్స్‌ను బుక్ చేశాము. ముహూర్తపు టిఫిన్ నుండి 1,800 మందికి అరటి ఆకుపై వడ్డించిన రాత్రి భోజనం వరకు ప్రతి ఒక్కటీ అత్యద్భుతంగా జరిగింది. పనసకాయ పలావ్ మరియు వేడి నేతి కాజు బొబ్బట్లు వేడుకకే హైలైట్ అయ్యాయి. శ్రీ పర్వతీశం గారు ఉదయం 4 గంటల నుండే స్వయంగా వంటశాలను పర్యవేక్షించారు.",
      highlightedDishes: ["పనసకాయ పలావ్", "వేడి కాజు బొబ్బట్లు", "గుంటూరు సాంబార్", "లైవ్ జిలేబి"],
    },
    "rev-502": {
      author: "సౌమ్య కంచర్ల",
      timeAgo: "1 నెల క్రితం",
      event: "విదేశీ ఎగుమతి పార్సిల్",
      location: "శాన్ జోస్, కాలిఫోర్నియా, USA",
      headline: "లీక్-ప్రూఫ్ ప్యాకింగ్‌తో గుంటూరు ఆవకాయ & స్వీట్లు అమెరికాకు క్షేమంగా చేరాయి!",
      text: "అమెరికాలో ఉంటూ అసలైన ఇంటి ఆంధ్ర పచ్చళ్ళు దొరకడం చాలా కష్టం. మేము బోన్‌లెస్ చికెన్ పచ్చడి, రొయ్యల పచ్చడి, ఆవకాయ మరియు కాజు బొబ్బట్లతో 15 కేజీల పార్సిల్ ఆర్డర్ చేశాము. అంతర్జాతీయ ఎయిర్-టైట్ ప్యాకింగ్ కాలిఫోర్నియాకు చుక్క నూనె లీక్ కాకుండా చేరింది. గుంటూరు మిర్చి మరియు స్వచ్ఛమైన నెయ్యి సువాసన మా అమ్మమ్మ ఇంటిని గుర్తుచేసింది.",
      highlightedDishes: ["చికెన్ పచ్చడి", "రొయ్యల పచ్చడి", "ఆవకాయ", "బొబ్బట్లు స్వీట్ పార్సిల్"],
    },
    "rev-503": {
      author: "డా. మురళీ కృష్ణ వర్మ",
      timeAgo: "2 నెలల క్రితం",
      event: "గృహప్రవేశం & సత్యనారాయణ పూజ",
      location: "విజయవాడ",
      headline: "స్వచ్ఛమైన సాత్విక రుచి, 100% దేశీ నెయ్యి మరియు పారదర్శక ప్లేట్ ధరలు.",
      text: "మా కొత్త ఇంటి గృహప్రవేశానికి పరిశుభ్రతలో రాజీ లేని సంప్రదాయ సాత్విక వంటకాలు కావాలని కోరుకున్నాము. శ్రీ పర్వతీశం గారు దాపరికం లేని న్యాయమైన ప్లేట్ ధర ఇచ్చారు. రోట్లో నూరిన గోంగూర, కంది పొడిపై చిలికిన ఆవు నెయ్యి వేసి వడ్డించడంతో అతిథులు ఎంతో సంతృప్తిగా భోజనం చేశారు. 350 మందికి ఎటువంటి హడావిడి లేకుండా వడ్డించారు.",
      highlightedDishes: ["రోటి గోంగూర", "నేతి కంది పొడి", "స్వచ్ఛమైన జున్ను"],
    },
    "rev-481": {
      author: "చిలుకూరి సుబ్రహ్మణ్యం",
      timeAgo: "3 నెలల క్రితం",
      event: "ఉపనయనం & ఓణీల వేడుక",
      location: "తెనాలి / గుంటూరు రూరల్",
      headline: "వేద సంప్రదాయానికి తగిన పరిశుభ్రతతో కూడిన అద్భుతమైన విందు.",
      text: "మా మనవడి ఉపనయన మహోత్సవం ఘనంగా నిర్వహించాము. పురోహితులు మరియు పెద్దలు సాత్విక వంటలు, బెల్లం జిలేబి మరియు చిక్కని కుండ పెరుగు పట్ల ఎంతో సంతోషించారు. రుచికి 10/10 మార్కులు. చివరి పంక్తిలో వేడి జున్ను అదనంగా అడిగినప్పుడు శ్రీ పర్వతీశం గారు వెంటనే తాజా ట్రేలు తెప్పించి వడ్డించారు.",
      highlightedDishes: ["స్వచ్ఛమైన జున్ను", "కుండ పెరుగు", "బెల్లం జిలేబి"],
    },
    "rev-451": {
      author: "భవాని శంకర్ ప్రసాద్",
      timeAgo: "4 నెలల క్రితం",
      event: "రిసెప్షన్ & నాన్-వెజ్ విందు (900 అతిథులు)",
      location: "హైదరాబాద్ / జూబ్లీ హిల్స్",
      headline: "అసలైన గుంటూరు దమ్ మటన్ బిర్యానీ & చికెన్ ఫ్రై హైదరాబాద్ అతిథులను మంత్రముగ్ధులను చేశాయి.",
      text: "హోటల్ గ్రేవీలు కాకుండా అసలైన ఇంటి మసాలా రుచుల కోసం మా అమ్మాయి రిసెప్షన్‌కు గుంటూరు నుండి కనక దుర్గ క్యాటరర్స్‌ను పిలిపించాము. వారి మొబైల్ కిచెన్ బృందం ఒకరోజు ముందే వచ్చి గుంటూరు దమ్ మటన్ బిర్యానీ, గోంగూర మటన్ అత్యద్భుతంగా వండింది. హాల్ సమన్వయానికి 15 నిమిషాలు పట్టినా, విందు వడ్డింపు మాత్రం అద్భుతం.",
      highlightedDishes: ["గుంటూరు దమ్ మటన్ బిర్యానీ", "గోంగూర మటన్", "ఆవకాయ పలావ్"],
    },
    "rev-431": {
      author: "లక్ష్మీ నారాయణ చింతల",
      timeAgo: "5 నెలల క్రితం",
      event: "నిశ్చితార్థ వేడుక (400 అతిథులు)",
      location: "నరసరావుపేట",
      headline: "న్యాయమైన ధరలు మరియు అసలైన ఇంటి రోటి పచ్చళ్ళ రుచులు.",
      text: "మొత్తం నాణ్యత మరియు రుచితో చాలా సంతృప్తి చెందాము. ఆవకాయ పలావ్, ఉసిరికాయ పలావ్ మరియు రోటి పచ్చళ్ళు పాత పల్లెటూరి పెళ్లిళ్లను గుర్తుచేశాయి. మధ్యతరగతి బడ్జెట్‌కు తగిన న్యాయమైన ధరలో ఎలాంటి అదనపు ఛార్జీలు లేకుండా బిల్లింగ్ చేశారు. వెల్కమ్ జ్యూస్ కౌంటర్ వద్ద రద్దీ కొంత ఉన్నా, భోజనశాలలో సేవ చాలా బాగుంది.",
      highlightedDishes: ["ఆవకాయ పలావ్", "ఉసిరికాయ పలావ్", "రోటి పచ్చళ్ళు"],
    },
    "rev-411": {
      author: "శ్రీనివాస రావు మద్దాలి",
      timeAgo: "7 నెలల క్రితం",
      event: "అన్నదానం & సామూహిక విందు (2,200 అతిథులు)",
      location: "పామూరు / ప్రకాశం",
      headline: "ఆహారం వృథా కాకుండా సమయపాలనతో 2,200 మందికి అద్భుత వడ్డింపు.",
      text: "నిరంతర పంక్తులలో 2,200 మందికి వంట చేయడం సామాన్యమైన విషయం కాదు, కానీ శ్రీ పర్వతీశం గారి బృందం వేడి సాంబార్, పులిహోర మరియు చక్కెర పొంగలిని సరిగ్గా సమయానికి వడ్డించింది. మొదటి పంక్తి నుండి చివరి వరకు ఒకే రుచిని కొనసాగించారు. పెద్దవారికి సీటింగ్ ఏర్పాట్లను సగంలో మరింత మెరుగుపరిచారు.",
      highlightedDishes: ["సంప్రదాయ పెళ్లి భోజనం", "గుంటూరు సాంబార్", "చక్కెర పొంగలి"],
    },
  },
  hi: {
    "rev-501": {
      author: "राव वेंकट सत्यनारायण",
      timeAgo: "2 सप्ताह पहले",
      event: "भव्य विवाह (1,800 अतिथि)",
      location: "गुंटूर कल्याण मंडपम",
      headline: "असली आंध्र विरासती स्वाद का बेजोड़ अनुभव। हर मेहमान ने पनसकाया पुलाव की प्रशंसा की!",
      text: "गुंटूर में मेरे बेटे की शादी के भोज के लिए हमने कनक दुर्गा कैटरर्स को बुक किया। सुबह के नाश्ते से लेकर 1,800 मेहमानों के लिए केले के पत्ते पर रात्रि भोज तक हर व्यवस्था उत्तम रही। पनसकाया (कटहल) पुलाव और देसी घी वाले गर्म काजू बोब्बत्तू सबकी चर्चा का केंद्र बने। श्री पर्वतीसम जी ने सुबह 4 बजे से स्वयं रसोई की निगरानी की।",
      highlightedDishes: ["पनसकाया पुलाव", "गर्म काजू बोब्बत्तू", "गुंटूर सांभर", "लाइव जलेबी"],
    },
    "rev-502": {
      author: "सौम्या कंचरला",
      timeAgo: "1 महीना पहले",
      event: "विश्वव्यापी निर्यात पार्सल",
      location: "सैन जोस, कैलिफ़ोर्निया, USA",
      headline: "अंतर्राष्ट्रीय लीक-प्रूफ पैकेजिंग ने गुंटूर आवकाया व मिठाइयां सुरक्षित अमेरिका पहुंचाईं!",
      text: "अमेरिका में रहते हुए घर जैसा असली आंध्रा अचार मिलना लगभग असंभव है। हमने बोनलेस चिकन अचार, झींगा अचार, आवकाया और काजू बोब्बत्तू का 15 किग्रा पार्सल मंगाया। एयर-टाइट पैकेजिंग बिना किसी रिसाव के कैलिफ़ोर्निया पहुंची। ताजी पिसी गुंटूर मिर्ची और शुद्ध घी की खुशबू ने दादी के आंगन की याद दिला दी।",
      highlightedDishes: ["चिकन अचार", "झींगा अचार", "आवकाया", "बोब्बत्तू स्वीट पार्सल"],
    },
    "rev-503": {
      author: "डॉ. मुरली कृष्ण वर्मा",
      timeAgo: "2 महीने पहले",
      event: "गृहप्रवेश व सत्यनारायण पूजा",
      location: "विजयवाड़ा",
      headline: "शुद्ध सात्विक स्वाद, 100% असली घी और पारदर्शी प्रति-प्लेट मूल्य।",
      text: "हमारे नए घर के गृहप्रवेश के लिए हमें स्वच्छता से बना शुद्ध सात्विक भोजन चाहिए था। श्री पर्वतीसम जी ने बिना किसी छिपे शुल्क के ईमानदार कोटेशन दिया। सिलबट्टे की गोंगुरा और शुद्ध गाय के घी वाली कंदी पोड़ी का स्वाद अतिथियों को बेहद पसंद आया। उनकी टीम ने 350 मेहमानों को बिना किसी अफरातफरी के भोजन कराया।",
      highlightedDishes: ["सिलबट्टा गोंगुरा", "घी के साथ कंदी पोड़ी", "शुद्ध कोलोस्ट्रम जुन्नू"],
    },
    "rev-481": {
      author: "चिलुकुरी सुब्रह्मण्यम",
      timeAgo: "3 महीने पहले",
      event: "उपनयन एवं वोनी समारोह",
      location: "तेनाली / गुंटूर ग्रामीण",
      headline: "वैदिक संस्कार के अनुरूप पवित्रता और असाधारण स्वाद वाला पारंपरिक भोजन।",
      text: "अपने पोते के पावन उपनयन समारोह का आयोजन किया। पुरोहित व बुजुर्ग सात्विक भोजन, गुड़ जलेबी और मटके की मलाईदार दही से अत्यंत प्रसन्न हुए। स्वाद 10/10 था। आखिरी पंगत में मेहमानों ने दोबारा गर्म जुन्नू मांगा, जिस पर श्री पर्वतीसम जी ने तुरंत ताजी ट्रे परोसवाई।",
      highlightedDishes: ["शुद्ध जुन्नू", "कोंडा पेरुगु (मटका दही)", "गुड़ जलेबी"],
    },
    "rev-451": {
      author: "भवानी शंकर प्रसाद",
      timeAgo: "4 महीने पहले",
      event: "रिसेप्शन और नॉन-वेज भोज (900 अतिथि)",
      location: "हैदराबाद / जुबली हिल्स",
      headline: "असली गुंटूर दम मटन बिरयानी और चिकन फ्राई ने हैदराबाद के मेहमानों का दिल जीत लिया।",
      text: "हमने अपनी बेटी के रिसेप्शन के लिए होटल ग्रेवी के बजाय असली घर जैसे मसालों का स्वाद पाने हेतु गुंटूर से कनक दुर्गा कैटरर्स को बुलाया। उनकी मोबाइल किचन टीम एक दिन पहले आ गई और शानदार गुंटूर दम मटन बिरयानी व गोंगुरा मटन परोसा। हॉल समन्वय में 15 मिनट अधिक लगे, पर भोजन सेवा बेजोड़ थी।",
      highlightedDishes: ["गुंटूर दम मटन बिरयानी", "गोंगुरा मटन", "आवकाया पुलाव"],
    },
    "rev-431": {
      author: "लक्ष्मी नारायण चिंतला",
      timeAgo: "5 महीने पहले",
      event: "सगाई समारोह (400 अतिथि)",
      location: "नरसारावपेट",
      headline: "ईमानदार कीमत और असली घर जैसी चटनी व पुलाव का स्वाद।",
      text: "कुल गुणवत्ता और स्वाद से बेहद संतुष्ट हैं। आवकाया पुलाव, उसिरिकाया पुलाव और सिलबट्टे की रोटी पचड़ू ने पारंपरिक गांव की शादियों की याद दिला दी। मध्यम-वर्गीय बजट के अनुसार बिल्कुल उचित मूल्य और अंतिम बिल में कोई अतिरिक्त शुल्क नहीं। वेलकम ड्रिंक काउंटर पर थोड़ी भीड़ थी, लेकिन अंदर भोजन व्यवस्था सुचारू थी।",
      highlightedDishes: ["आवकाया पुलाव", "उसिरिकाया पुलाव", "रोटी पचड़ू"],
    },
    "rev-411": {
      author: "श्रीनिवास राव मद्दाली",
      timeAgo: "7 महीने पहले",
      event: "अन्नदानम व सामुदायिक समारोह (2,200 अतिथि)",
      location: "पामुरु / प्रकाशम",
      headline: "बिना भोजन की बर्बादी के समय पर 2,200 लोगों के लिए शानदार आयोजन।",
      text: "लगातार पंगतों में 2,200 से अधिक लोगों के लिए भोजन संभालना आसान नहीं, पर श्री पर्वतीसम जी की टीम ने गर्म सांभर, पुलिहोरा और मीठा पोंगल ठीक समय पर परोसा। पहली से आखिरी पंगत तक स्वाद एक समान रहा। बुजुर्ग मेहमानों के बैठने की जगह को उन्होंने बीच में और सुगम कर दिया।",
      highlightedDishes: ["पारंपरिक पेलि भोजनम", "गुंटूर सांभर", "मीठा पोंगल"],
    },
  },
};

export function getLocalizedReview(rev: ClientReview, lang: Language): ClientReview {
  if (lang === 'en') return rev;
  const translated = reviewI18n[lang][rev.id];
  if (!translated) return rev;
  return {
    ...rev,
    ...translated,
  };
}

