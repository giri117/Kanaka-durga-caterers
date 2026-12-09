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

import type { Language } from './translations';
import { getLocalizedMenuItemName } from './menuCatalog';

interface DishI18n {
  name: string;
  badge: string;
  tag: string;
  description: string;
}

interface OccasionI18n {
  title: string;
  desc: string;
  guests: string;
}

const categoryTitleI18n: Record<'te' | 'hi', Record<string, string>> = {
  te: {
    "palavs-biryani": "ప్రత్యేక పలావ్‌లు & దమ్ బిర్యానీలు",
    "sweets-desserts": "సంప్రదాయ స్వీట్లు & జున్ను",
    "pelli-bhojanam": "పెళ్లి భోజనం & రోటి పచ్చళ్ళు",
  },
  hi: {
    "palavs-biryani": "विशेष पुलाव और दम बिरयानी",
    "sweets-desserts": "पारंपरिक मिठाइयां और जुन्नू",
    "pelli-bhojanam": "विवाह भोजन और सिलबट्टे की चटनी",
  },
};

const dishI18n: Record<'te' | 'hi', Record<string, DishI18n>> = {
  te: {
    "panasakaya-palav": {
      name: "పనసకాయ పలావ్",
      badge: "ప్రసిద్ధ ప్రత్యేకత",
      tag: "ప్రత్యేక గుంటూరు వంటకం",
      description: "లేత పనసకాయ ముక్కలను ఇంట్లో దంచిన మసాలాలలో ఊరబెట్టి, నాణ్యమైన బాస్మతి బియ్యంతో దమ్ చేసి వండినది. తెలుగు పెళ్లి భోజనాల్లో శాకాహార మణిహారం.",
    },
    "avakaya-usirikaya-palav": {
      name: "ఆవకాయ & ఉసిరికాయ పలావ్",
      badge: "ఆంధ్ర సంప్రదాయం",
      tag: "పుల్లగా & సువాసనభరితం",
      description: "సంప్రదాయ మామిడి ఆవకాయ నూనె మరియు సుగంధ మసాలా బియ్యాన్ని కలగలిపి, అడవి ఉసిరికాయ పలావ్‌తో అందించే అపురూప సంప్రదాయ వంటకం.",
    },
    "guntur-mutton-biryani": {
      name: "గుంటూరు దమ్ మటన్ బిర్యానీ",
      badge: "భారీ విందు ప్రత్యేకత",
      tag: "సంప్రదాయ బాస్మతి / జీరక సాంబ",
      description: "తాజా పుదీనా, పెరుగు, చేతితో దంచిన మసాలాలతో రాత్రంతా ఊరబెట్టిన లేత మటన్‌ను కుంకుమపువ్వు మరియు పిండి సీల్‌తో దమ్ చేసిన రాయల్ బిర్యానీ.",
    },
    "coastal-prawns-biryani": {
      name: "కోస్తా రొయ్యల బిర్యానీ",
      badge: "కోస్తా ప్రత్యేకత",
      tag: "తాజా రొయ్యలతో తయారీ",
      description: "తాజా సముద్రపు రొయ్యలను వేయించిన ఉల్లిపాయలు, పచ్చిమిర్చి మరియు కోస్తా కొబ్బరి-మిరియాల మసాలాతో కలిపి పొడవైన బాస్మతి అన్నంతో వండినది.",
    },
    "traditional-chicken-dum-biryani": {
      name: "సంప్రదాయ చికెన్ దమ్ బిర్యానీ",
      badge: "ఎప్పటికీ అగ్రగామి",
      tag: "మిర్చి కా సాలన్ & రైతాతో వడ్డింపు",
      description: "లేత చికెన్‌ను అసలైన గుంటూరు మసాలాలు, వేయించిన ఉల్లిపాయలు మరియు స్వచ్ఛమైన దేశీ నెయ్యితో నిప్పులపై నిదానంగా దమ్ చేసినది.",
    },
    "chinthapandu-pulihora": {
      name: "చింతపండు పులిహోర & దద్దోజనం",
      badge: "దివ్య ప్రసాదం",
      tag: "శుభ పూజలు & వివాహాలకు ప్రత్యేకం",
      description: "చిక్కని పాత చింతపండు గుజ్జును నువ్వుల నూనె, పచ్చిమిర్చి, వేరుశనగలతో ఉడికించి, ఆలయ శైలి క్రీమీ దద్దోజనంతో వడ్డిస్తాము.",
    },
    "colostrum-junnu": {
      name: "స్వచ్ఛమైన జున్ను",
      badge: "అతిథుల ఫేవరెట్",
      tag: "స్వచ్ఛమైన జున్ను పాలు & మిరియాలు",
      description: "కేవలం స్వచ్ఛమైన ఆవు జున్ను పాలు, దంచిన నల్ల మిరియాలు మరియు ఆర్గానిక్ బెల్లంతో తయారుచేసిన నోట్లో కరిగిపోయే మధురమైన జున్ను.",
    },
    "kaju-bobbattu": {
      name: "కాజు బొబ్బట్లు (లైవ్ తవా)",
      badge: "వేడిగా తవాపై",
      tag: "తాటి/ఆర్గానిక్ బెల్లం & జీడిపప్పు",
      description: "జీడిపప్పు మరియు ఆర్గానిక్ బెల్లం పూర్ణంతో అతి పలుచగా చేసిన బొబ్బట్లను అతిథుల కళ్లముందే వేడి స్వచ్ఛమైన ఆవు నెయ్యితో కాల్చి వడ్డిస్తాము.",
    },
    "poornam-boorelu": {
      name: "పూర్ణం బూరెలు & బెల్లం జిలేబి",
      badge: "సంప్రదాయం",
      tag: "లైవ్ కౌంటర్ వేడి వడ్డింపు",
      description: "శనగపప్పు, బెల్లం పూర్ణంతో బంగారు వర్ణంలో వేయించిన బూరెలు మరియు లైవ్ కౌంటర్లో కరకరలాడే వేడి బెల్లం జిలేబి.",
    },
    "palleturu-bhojanam": {
      name: "పల్లెటూరు & పెళ్లి భోజనం",
      badge: "అరటి ఆకు విందు",
      tag: "సంపూర్ణ సంప్రదాయ భోజనం",
      description: "ఆంధ్ర ఆతిథ్యపు ఆత్మ: వేడి సోనా మసూరి అన్నం, ములక్కాడ గుంటూరు సాంబార్, బెండకాయ వేపుడు మరియు తాజా ఆవకాయతో సంపూర్ణ విందు.",
    },
    "stone-ground-pachallu": {
      name: "రోటి పచ్చళ్ళు & కారప్పొడులు",
      badge: "అసలైన రుచి",
      tag: "గోంగూర & కంది పొడి",
      description: "సంప్రదాయ గోంగూర పచ్చడి, టమోటా-మిర్చి పచ్చడి, బీరకాయ తొక్కుతో పాటు కమ్మని కంది పొడి, నల్ల కారం మరియు కరివేపాకు పొడి.",
    },
    "konda-perugu": {
      name: "కొండ పెరుగు (కుండ పెరుగు)",
      badge: "మట్టి కుండలో తోడు",
      tag: "చిక్కని స్వచ్ఛమైన గేదె పెరుగు",
      description: "మట్టి కుండలలో తోడుపెట్టిన స్వచ్ఛమైన చిక్కని గేదె పెరుగు—పులుపు లేకుండా క్రీమీ రుచితో భోజనానికి మధురమైన ముగింపునిస్తుంది.",
    },
  },
  hi: {
    "panasakaya-palav": {
      name: "पनसकाया पुलाव (कटहल पुलाव)",
      badge: "प्रसिद्ध विशेषता",
      tag: "विशेष गुंटूर रेसिपी",
      description: "कच्चे कटहल के कोमल टुकड़ों को घर के कुटे मसालों में मैरीनेट कर पुराने बासमती चावल के साथ दम पकाया जाता है। तेलुगु विवाह भोज का शाकाहारी गौरव।",
    },
    "avakaya-usirikaya-palav": {
      name: "आवकाया और उसिरिकाया पुलाव",
      badge: "आंध्र परंपरा",
      tag: "चटपटा व सुगंधित",
      description: "असली आम आवकाया अचार के तेल और सुगंधित मसालों को चावल के साथ पकाकर, जंगली आंवला (उसिरिकाया) पुलाव के संग परोसा जाने वाला अद्वितीय व्यंजन।",
    },
    "guntur-mutton-biryani": {
      name: "गुंटूर दम मटन बिरयानी",
      badge: "भव्य भोज विशेष",
      tag: "पारंपरिक बासमती / जीरा सांबा",
      description: "ताजे पुदीने, दही और हाथ से कुटे मसालों में रात भर मैरीनेट किए गए कोमल मटन को केसर के साथ आटे की सील में धीमी आंच पर दम किया जाता है।",
    },
    "coastal-prawns-biryani": {
      name: "तटीय झींगा (रोय्याला) बिरयानी",
      badge: "तटीय व्यंजन",
      tag: "ताजी समुद्री झींगा तैयारी",
      description: "ताजे झींगों को भुने प्याज, हरी मिर्च और तटीय नारियल-काली मिर्च मसाले में भूनकर लंबे दाने वाले पुलाव के साथ परतदार पकाया जाता है।",
    },
    "traditional-chicken-dum-biryani": {
      name: "पारंपरिक चिकन दम बिरयानी",
      badge: "सदाबहार क्लासिक",
      tag: "मिर्ची का सालन और रायता के साथ",
      description: "असली गुंटूर मसालों, तले प्याज और शुद्ध देसी घी के साथ धीमी कोयले की आंच पर पकाया गया कोमल दम चिकन बिरयानी।",
    },
    "chinthapandu-pulihora": {
      name: "चिंतापांडू पुलिहोरा और दद्दोजनम",
      badge: "दिव्य प्रसादम",
      tag: "शुभ पूजा व विवाह विशेष",
      description: "गाढ़ी इमली के गूदे को तिल के तेल, हरी मिर्च व भुनी मूंगफली के साथ पकाकर, मंदिर शैली के क्रीमी दही चावल के संग परोसा जाता है।",
    },
    "colostrum-junnu": {
      name: "शुद्ध कोलोस्ट्रम जुन्नू (खरीस)",
      badge: "ग्राहक पसंदीदा",
      tag: "ताजे गाय के दूध व काली मिर्च से",
      description: "केवल शुद्ध गाय के कोलोस्ट्रम दूध, कुटी काली मिर्च और प्राकृतिक गुड़ से निर्मित। मुंह में घुल जाने वाला मखमली और पारंपरिक स्वाद।",
    },
    "kaju-bobbattu": {
      name: "काजू बोब्बत्तू (लाइव तवा)",
      badge: "तवे पर ताजा गर्म",
      tag: "जैविक गुड़ और काजू",
      description: "काजू और शुद्ध गुड़ की भरावन वाली बेहद पतली मीठी रोटियां, जिन्हें मेहमानों के सामने शुद्ध देसी घी डालकर लाइव तवे पर सेका जाता है।",
    },
    "poornam-boorelu": {
      name: "पूर्णम बूरेलु और गुड़ जलेबी",
      badge: "पारंपरिक",
      tag: "लाइव काउंटर गर्मागर्म सेवा",
      description: "चना दाल और गुड़ की भरावन वाले सुनहरे तले बूरेलु, साथ में लाइव काउंटर पर तैयार कुरकुरी गुड़ की जलेबियां।",
    },
    "palleturu-bhojanam": {
      name: "पल्लेतूरू और पेलि भोजनम",
      badge: "केले के पत्ते की दावत",
      tag: "संपूर्ण पारंपरिक भोज",
      description: "आंध्र भोजन की आत्मा: भाप निकलता सोना मसूरी चावल, सहजन वाला गुंटूर सांभर, भिंडी फ्राई और ताजा आवकाया अचार।",
    },
    "stone-ground-pachallu": {
      name: "सिलबट्टे की चटनी (रोटी पचड़ू) व पोड़ी",
      badge: "असली स्वाद",
      tag: "गोंगुरा और कंदी पोड़ी",
      description: "पारंपरिक गोंगुरा पचड़ी, टमाटर-मिर्च चटनी, तुरई पचड़ी के साथ स्वादिष्ट कंदी पोड़ी, नल्ला कारम और करी पत्ता पोड़ी।",
    },
    "konda-perugu": {
      name: "कोंडा पेरुगु (मिट्टी के घड़े की दही)",
      badge: "मटके में जमी",
      tag: "गाढ़ी मलाईदार भैंस की दही",
      description: "मिट्टी के बर्तनों में जमाई गई शुद्ध फुल-फैट दही—बिना खटास के गाढ़ी व मलाईदार, जो शाही भोज को मधुर समापन देती है।",
    },
  },
};

const occasionI18n: Record<'te' | 'hi', Record<string, OccasionI18n>> = {
  te: {
    marriages: {
      title: "భవ్యమైన వివాహాలు & రిసెప్షన్ విందులు",
      desc: "సంపూర్ణ ముహూర్తపు అల్పాహారం, అరటి ఆకుపై రాయల్ మధ్యాహ్న భోజనం, సాయంత్రం లైవ్ కౌంటర్ స్నాక్స్ మరియు రిసెప్షన్ విందు.",
      guests: "200 నుండి 10,000+ అతిథులు",
    },
    gruhapravesam: {
      title: "గృహప్రవేశం & వాస్తు పూజలు",
      desc: "శుభప్రదమైన ఉదయం టిఫిన్లు, సత్యనారాయణ వ్రత ప్రసాదం మరియు స్వచ్ఛమైన నెయ్యితో సంప్రదాయ పంతి భోజనం.",
      guests: "50 నుండి 1,000 అతిథులు",
    },
    sreemantham: {
      title: "శ్రీమంతం & బారసాల వేడుకలు",
      desc: "ప్రత్యేక శ్రద్ధతో వండిన పోషక వంటకాలు, 5 రకాల సంప్రదాయ చిత్రాన్నాలు మరియు స్వచ్ఛమైన జున్ను.",
      guests: "50 నుండి 500 అతిథులు",
    },
    upanayanam: {
      title: "ఉపనయనం & ధోతీ / ఓణీల వేడుకలు",
      desc: "వేద శాస్త్ర నియమాలకు అనుగుణంగా సాత్విక వంటలు, స్వచ్ఛమైన నెయ్యి మిఠాయిలు మరియు సంప్రదాయ స్వీట్ బాక్సులు.",
      guests: "100 నుండి 800 అతిథులు",
    },
    annadanam: {
      title: "అన్నదానం & తీర్థ మహోత్సవాలు",
      desc: "ఆలయ ఉత్సవాలు, ట్రస్టులు మరియు సేవా కార్యక్రమాల కోసం అపారమైన శుభ్రతతో నిరంతర భారీ వంట ఏర్పాట్లు.",
      guests: "500 నుండి 25,000+ అతిథులు",
    },
    corporate: {
      title: "కార్పొరేట్ సదస్సులు & మహాసభలు",
      desc: "క్రమశిక్షణ, వేగవంతమైన భారీ వడ్డింపు, వీఐపీ బఫే ఏర్పాట్లు మరియు సమయానికి మీల్స్ బాక్స్‌ల సరఫరా.",
      guests: "100 నుండి 15,000+ అతిథులు",
    },
  },
  hi: {
    marriages: {
      title: "भव्य विवाह और रिसेप्शन भोज",
      desc: "संपूर्ण वैवाहिक नाश्ता, केले के पत्ते पर शाही मुहूर्त दोपहर का भोजन, शाम के लाइव स्नैक्स और भव्य रिसेप्शन दावत।",
      guests: "200 से 10,000+ अतिथि",
    },
    gruhapravesam: {
      title: "गृहप्रवेश और वास्तु पूजा समारोह",
      desc: "शुभ प्रातःकालीन नाश्ता, सत्यनारायण व्रत प्रसादम और शुद्ध घी के साथ पारंपरिक पंगत भोजन।",
      guests: "50 से 1,000 अतिथि",
    },
    sreemantham: {
      title: "सीमंतम और नामकरण (बारसाला) समारोह",
      desc: "विशेष सावधानी से बने पौष्टिक व्यंजन, 5 प्रकार के पारंपरिक चावल व्यंजन और शुद्ध कोलोस्ट्रम जुन्नू।",
      guests: "50 से 500 अतिथि",
    },
    upanayanam: {
      title: "उपनयन और धोती / हाफ-साड़ी समारोह",
      desc: "वैदिक विधि के अनुरूप सात्विक रसोई, शुद्ध घी के पारंपरिक पकवान और शुभ मिठाई बॉक्स।",
      guests: "100 से 800 अतिथि",
    },
    annadanam: {
      title: "अन्नदानम और पावन महोत्सव",
      desc: "मंदिर उत्सवों, ट्रस्टों और सामुदायिक सेवा आयोजनों के लिए संपूर्ण स्वच्छता के साथ निरंतर महाभोज व्यवस्था।",
      guests: "500 से 25,000+ अतिथि",
    },
    corporate: {
      title: "कॉर्पोरेट सम्मेलन और विशाल जनसभाएं",
      desc: "पूर्ण अनुशासन, तेज़ गति से विशाल सेवा, वीआईपी बुफे और समय पर मील-बॉक्स वितरण।",
      guests: "100 से 15,000+ अतिथि",
    },
  },
};

export function getLocalizedSpeciality(
  item: SpecialityItem,
  categoryId: string,
  defaultCategoryTitle: string,
  lang: Language
) {
  if (lang === 'en') {
    return {
      ...item,
      categoryTitle: defaultCategoryTitle,
    };
  }
  const translated = dishI18n[lang][item.id];
  const catTitle = categoryTitleI18n[lang][categoryId] || defaultCategoryTitle;
  if (!translated) {
    return {
      ...item,
      categoryTitle: catTitle,
    };
  }
  return {
    ...item,
    ...translated,
    categoryTitle: catTitle,
  };
}

export function getLocalizedOccasion(
  occ: (typeof occasionsList)[number],
  lang: Language
) {
  if (lang === 'en') return occ;
  const translated = occasionI18n[lang][occ.id];
  if (!translated) return occ;
  return {
    ...occ,
    ...translated,
  };
}

export function getLocalizedDishName(canonicalName: string, lang: Language): string {
  if (lang === 'en') return canonicalName;
  for (const cat of signatureSpecialities) {
    const found = cat.items.find((item) => item.name === canonicalName);
    if (found) {
      return dishI18n[lang][found.id]?.name || canonicalName;
    }
  }
  return getLocalizedMenuItemName(canonicalName, lang) || canonicalName;
}
