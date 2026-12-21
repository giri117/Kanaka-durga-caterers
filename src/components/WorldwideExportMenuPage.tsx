import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  Globe,
  Mail,
  Package,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  EXPORT_CATEGORIES,
  EXPORT_HERO_PARCEL_IMAGE,
  ExportCategoryId,
  ExportProduct,
  exportProductsCatalog,
} from '../data/exportCatalog';
import { CONTACTS } from '../data/constants';
import { Language } from '../data/translations';
import { generateQuoteId, trackEnquiryToDb } from '../utils/quoteTracker';
import { WhatsAppIcon } from './WhatsAppIcon';
import { MenuDishImage } from './MenuDishImage';

interface WorldwideExportMenuPageProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
}

interface BasketItem {
  key: string;
  productId: string;
  productName: string;
  packSize: string;
  quantity: number;
  preOrderOnly?: boolean;
}

const PAGE_COPY: Record<
  Language,
  {
    backHome: string;
    brandTitle: string;
    heroKicker: string;
    heroTitle: string;
    heroDesc: string;
    gheeAlertTitle: string;
    gheeAlertDesc: string;
    searchPh: string;
    packSizeLabel: string;
    shelfLifeLabel: string;
    addParcelBtn: string;
    addedParcelBtn: string;
    vegLabel: string;
    nonVegLabel: string;
    basketTitle: string;
    basketEmpty: string;
    clearBasket: string;
    customerNameLabel: string;
    customerNamePh: string;
    customerPhoneLabel: string;
    customerPhonePh: string;
    destinationLabel: string;
    destinationPh: string;
    sendWhatsAppBtn: string;
    sendEmailBtn: string;
    submitDeskBtn: string;
    submittingBtn: string;
    deskSuccessMsg: string;
    callDeskBtn: string;
    noResults: string;
  }
> = {
  en: {
    backHome: 'Back to Catering Home',
    brandTitle: 'Kanaka Durga Worldwide Exports',
    heroKicker: 'WORLDWIDE AIR-TIGHT PARCEL MENU',
    heroTitle: 'Pure Guntur Chilli Powder, Organic Desi Ghee, Pickles, Podulu & Sweets',
    heroDesc:
      'Preservative-free spices, cold-pressed Andhra Veg & Non-Veg pickles, roasted podulu, and pure cow-ghee heritage sweets double-sealed for USA, UK, Europe, UAE, Australia & Worldwide delivery.',
    gheeAlertTitle: 'Organic Desi Ghee Notice (Advance Pre-Order Only)',
    gheeAlertDesc:
      'Our Organic Desi Ghee is 100% free of Vanaspati / Dalda and is prepared fresh per booking. We do not keep ready stock — please order in prior.',
    searchPh: 'Search export items (Chilli Powder, Desi Ghee, Avakaya, Mutton, Kandi Podi...)',
    packSizeLabel: 'Pack Size',
    shelfLifeLabel: 'Shelf Life',
    addParcelBtn: 'Add to Parcel List',
    addedParcelBtn: 'Added',
    vegLabel: 'Pure Veg',
    nonVegLabel: 'Non-Veg',
    basketTitle: 'Your Worldwide Parcel List',
    basketEmpty: 'Select any spices, organic ghee, pickles, podis, or sweets from the menu to send a consolidated parcel inquiry.',
    clearBasket: 'Clear',
    customerNameLabel: 'Your Name',
    customerNamePh: 'Enter your name',
    customerPhoneLabel: 'WhatsApp / Mobile Number',
    customerPhonePh: '9876543210',
    destinationLabel: 'Delivery City & Country',
    destinationPh: 'e.g., Dallas USA / London UK / Hyderabad',
    sendWhatsAppBtn: 'Send Selected List on WhatsApp',
    sendEmailBtn: 'Send Quote via Email',
    submitDeskBtn: 'Register Export Quote with Desk',
    submittingBtn: 'Submitting...',
    deskSuccessMsg: 'Parcel inquiry saved with Reference ID:',
    callDeskBtn: 'Call Export Desk: +91 86868 65943',
    noResults: 'No matching export products found for your search.',
  },
  te: {
    backHome: 'ప్రధాన పేజీకి తిరిగి వెళ్ళండి',
    brandTitle: 'కనక దుర్గ వరల్డ్‌వైడ్ ఎక్స్‌పోర్ట్స్',
    heroKicker: 'ప్రపంచవ్యాప్త ఎయిర్-టైట్ పార్శిల్ మెనూ',
    heroTitle: 'స్వచ్ఛమైన గుంటూరు కారం, ఆర్గానిక్ దేశీ నెయ్యి, పచ్చళ్ళు, పొడులు & స్వీట్లు',
    heroDesc:
      'ప్రిజర్వేటివ్స్ లేని గుంటూరు కారం, వనస్పతి/డాల్డా లేని దేశీ ఆవు నెయ్యి, వెజ్ & నాన్-వెజ్ పచ్చళ్ళు, కారం పొడులు మరియు స్వచ్ఛమైన నేతి స్వీట్లు ప్రపంచవ్యాప్తంగా USA, UK, UAE, ఆస్ట్రేలియాకు ప్యాక్ చేయబడతాయి.',
    gheeAlertTitle: 'ఆర్గానిక్ దేశీ నెయ్యి ముఖ్య గమనిక (ముందస్తు ఆర్డర్ మాత్రమే)',
    gheeAlertDesc:
      'మా ఆర్గానిక్ దేశీ నెయ్యిలో వనస్పతి లేదా డాల్డా ఉండదు. మేము సిద్ధంగా స్టాక్ ఉంచము — దయచేసి ముందుగానే ఆర్డర్ చేయండి.',
    searchPh: 'పార్శిల్ వస్తువులు వెతకండి (కారం, నెయ్యి, ఆవకాయ, మటన్, కంది పొడి...)',
    packSizeLabel: 'ప్యాక్ పరిమాణం',
    shelfLifeLabel: 'నిల్వ కాలం',
    addParcelBtn: 'పార్శిల్ జాబితాలో చేర్చండి',
    addedParcelBtn: 'చేర్చబడింది',
    vegLabel: 'శాకాహారం',
    nonVegLabel: 'నాన్-వెజ్',
    basketTitle: 'మీ వరల్డ్‌వైడ్ పార్శిల్ జాబితా',
    basketEmpty: 'మీరు కోరుకున్న కారం, నెయ్యి, పచ్చళ్ళు, పొడులు లేదా స్వీట్లను ఎంచుకుని ఒకేసారి ధర తెలుసుకోండి.',
    clearBasket: 'క్లియర్',
    customerNameLabel: 'మీ పేరు',
    customerNamePh: 'మీ పేరు వ్రాయండి',
    customerPhoneLabel: 'వాట్సాప్ / మొబైల్ నంబర్',
    customerPhonePh: '9876543210',
    destinationLabel: 'డెలివరీ నగరం & దేశం',
    destinationPh: 'ఉదా: Dallas USA / London UK / హైదరాబాద్',
    sendWhatsAppBtn: 'వాట్సాప్‌లో జాబితా పంపండి',
    sendEmailBtn: 'ఇమెయిల్ ద్వారా కొటేషన్ పంపండి',
    submitDeskBtn: 'ఎక్స్‌పోర్ట్ డెస్క్‌కు నమోదు చేయండి',
    submittingBtn: 'పంపిస్తోంది...',
    deskSuccessMsg: 'పార్శిల్ అభ్యర్థన నమోదు చేయబడింది — రిఫరెన్స్ ID:',
    callDeskBtn: 'ఎక్స్‌పోర్ట్ డెస్క్‌కు కాల్: +91 86868 65943',
    noResults: 'మీ శోధనకు సరిపోయే పార్శిల్ వస్తువులు లేవు.',
  },
  hi: {
    backHome: 'मुख्य कैटरिंग पेज पर वापस जाएँ',
    brandTitle: 'कनक दुर्गा वर्ल्डवाइड एक्सपोर्ट्स',
    heroKicker: 'वर्ल्डवाइड एयर-टाइट पार्सल मेन्यू',
    heroTitle: 'शुद्ध गुंटूर मिर्च पाउडर, ऑर्गेनिक देसी घी, अचार, पोडु व मिठाइयाँ',
    heroDesc:
      'बिना प्रिजर्वेटिव वाला गुंटूर मिर्च पाउडर, वनस्पति/डालडा मुक्त देसी घी, वेज व नॉन-वेज आंध्र अचार, मसाला पोडी और शुद्ध घी की मिठाइयाँ USA, UK, UAE व विश्वभर में डिलीवरी के लिए तैयार।',
    gheeAlertTitle: 'ऑर्गेनिक देसी घी सूचना (केवल प्री-ऑर्डर)',
    gheeAlertDesc:
      'हमारा ऑर्गेनिक देसी घी वनस्पति और डालडा से 100% मुक्त है। हम तैयार स्टॉक नहीं रखते — कृपया पहले से ऑर्डर बुक करें।',
    searchPh: 'पार्सल आइटम खोजें (मिर्च पाउडर, देसी घी, आवकाया, मटन, पोडी...)',
    packSizeLabel: 'पैक साइज',
    shelfLifeLabel: 'शेल्फ लाइफ',
    addParcelBtn: 'पार्सल लिस्ट में जोड़ें',
    addedParcelBtn: 'जोड़ा गया',
    vegLabel: 'शुद्ध शाकाहारी',
    nonVegLabel: 'नॉन-वेज',
    basketTitle: 'आपकी वर्ल्डवाइड पार्सल सूची',
    basketEmpty: 'रेट व शिपिंग कोटेशन पाने के लिए मेन्यू से मसाले, देसी घी, अचार, पोडी या मिठाइयाँ चुनें।',
    clearBasket: 'साफ़ करें',
    customerNameLabel: 'आपका नाम',
    customerNamePh: 'अपना नाम दर्ज करें',
    customerPhoneLabel: 'व्हाट्सएप / मोबाइल नंबर',
    customerPhonePh: '9876543210',
    destinationLabel: 'डिलीवरी शहर व देश',
    destinationPh: 'उदा: Dallas USA / London UK / हैदराबाद',
    sendWhatsAppBtn: 'व्हाट्सएप पर चुनी सूची भेजें',
    sendEmailBtn: 'ईमेल से कोटेशन भेजें',
    submitDeskBtn: 'एक्सपोर्ट डेस्क पर अनुरोध दर्ज करें',
    submittingBtn: 'भेजा जा रहा है...',
    deskSuccessMsg: 'पार्सल अनुरोध दर्ज हो गया — रेफरेंस ID:',
    callDeskBtn: 'एक्सपोर्ट डेस्क कॉल: +91 86868 65943',
    noResults: 'आपकी खोज से मेल खाने वाला कोई उत्पाद नहीं मिला।',
  },
  ta: {
    backHome: 'முகப்புப் பக்கத்திற்குச் செல்ல',
    brandTitle: 'கனக துர்கா உலகளாவிய ஏற்றுமதி',
    heroKicker: 'உலகளாவிய ஏர்-டைட் பார்சல் மெனு',
    heroTitle: 'சுத்தமான குண்டூர் மிளகாய் தூள், ஆர்கானிக் தேசி நெய், ஊறுகாய் & இனிப்புகள்',
    heroDesc:
      'பிரிசர்வேட்டிவ் இல்லாத குண்டூர் மிளகாய் தூள், வனஸ்பதி/டால்டா இல்லாத சுத்தமான பசு நெய், சைவ மற்றும் அசைவ ஊறுகாய்கள், பொடிகள் மற்றும் இனிப்புகள் USA, UK, UAE, ஆஸ்திரேலியா ஆகிய நாடுகளுக்கு அனுப்பப்படும்.',
    gheeAlertTitle: 'ஆர்கானிக் தேசி நெய் அறிவிப்பு (முன்பதிவு மட்டுமே)',
    gheeAlertDesc:
      'எங்கள் ஆர்கானிக் தேசி நெய் 100% வனஸ்பதி / டால்டா இல்லாதது. தயார் ஸ்டாக் இல்லை — முன்பதிவு செய்யும்போது புதிதாகத் தயாரிக்கப்படும்.',
    searchPh: 'பொருட்களைத் தேடுங்கள் (மிளகாய் தூள், நெய், ஆவக்காய், மட்டன், பொடி...)',
    packSizeLabel: 'பேக் அளவு',
    shelfLifeLabel: 'சேமிப்பு காலம்',
    addParcelBtn: 'பார்சல் பட்டியலில் சேர்',
    addedParcelBtn: 'சேர்க்கப்பட்டது',
    vegLabel: 'சுத்த சைவம்',
    nonVegLabel: 'அசைவம்',
    basketTitle: 'உங்கள் உலகளாவிய பார்சல் பட்டியல்',
    basketEmpty: 'விருப்பமான மசாலா, நெய், ஊறுகாய், பொடி அல்லது இனிப்புகளைத் தேர்ந்தெடுத்து பார்சல் கோரிக்கை அனுப்பவும்.',
    clearBasket: 'அழி',
    customerNameLabel: 'உங்கள் பெயர்',
    customerNamePh: 'உங்கள் பெயரை உள்ளிடவும்',
    customerPhoneLabel: 'வாட்ஸ்அப் / மொபைல் எண்',
    customerPhonePh: '9876543210',
    destinationLabel: 'டெலிவரி நகரம் & நாடு',
    destinationPh: 'எ.கா: Dallas USA / London UK / சென்னை',
    sendWhatsAppBtn: 'தேர்ந்தெடுத்த பட்டியலை வாட்ஸ்அப்பில் அனுப்புக',
    sendEmailBtn: 'மின்னஞ்சல் மூலம் கோரிக்கை அனுப்புக',
    submitDeskBtn: 'ஏற்றுமதி பிரிவில் பதிவு செய்க',
    submittingBtn: 'சமர்ப்பிக்கிறது...',
    deskSuccessMsg: 'பார்சல் கோரிக்கை பதிவு செய்யப்பட்டது — குறிப்பு எண்:',
    callDeskBtn: 'ஏற்றுமதி பிரிவு அழைப்பு: +91 86868 65943',
    noResults: 'உங்கள் தேடலுக்குப் பொருந்தும் பொருட்கள் இல்லை.',
  },
  ml: {
    backHome: 'പ്രധാന പേജിലേക്ക് മടങ്ങുക',
    brandTitle: 'കനക ദുർഗ്ഗ വേൾഡ്‌വൈഡ് എക്സ്പോർട്ട്സ്',
    heroKicker: 'വേൾഡ്‌വൈഡ് എയർ-ടൈറ്റ് പാഴ്സൽ മെനു',
    heroTitle: 'ശുദ്ധമായ ഗുണ്ടൂർ മുളകുപൊടി, ഓർഗാനിക് ദേശി നെയ്യ്, അച്ചാറുകൾ & മധുരപലഹാരങ്ങൾ',
    heroDesc:
      'പ്രിസർവേറ്റീവുകൾ ഇല്ലാത്ത ഗുണ്ടൂർ മുളകുപൊടി, വനസ്പതി/ഡാൽഡ ഇല്ലാത്ത ശുദ്ധമായ പശു നെയ്യ്, വെജ് & നോൺ-വെജ് അച്ചാറുകൾ, പൊടികൾ, പലഹാരങ്ങൾ എന്നിവ USA, UK, UAE, ഓസ്ട്രേലിയ എന്നിവിടങ്ങളിലേക്ക് അയക്കുന്നു.',
    gheeAlertTitle: 'ഓർഗാനിക് ദേശി നെയ്യ് അറിയിപ്പ് (മുൻകൂർ ഓർഡർ മാത്രം)',
    gheeAlertDesc:
      'ഞങ്ങളുടെ ഓർഗാനിക് ദേശി നെയ്യിൽ വനസ്പതിയും ഡാൽഡയും 100% ഇല്ല. റെഡി സ്റ്റോക്ക് സൂക്ഷിക്കാറില്ല — മുൻകൂർ ഓർഡർ പ്രകാരം പുതിയതായി തയ്യാറാക്കുന്നു.',
    searchPh: 'ഉൽപ്പന്നങ്ങൾ തിരയുക (മുളകുപൊടി, നെയ്യ്, മാങ്ങാ അച്ചാർ, മട്ടൺ, പൊടി...)',
    packSizeLabel: 'പാക്ക് അളവ്',
    shelfLifeLabel: 'സൂക്ഷിക്കാവുന്ന കാലാവധി',
    addParcelBtn: 'പാഴ്സൽ ലിസ്റ്റിൽ ചേർക്കുക',
    addedParcelBtn: 'ചേർത്തു',
    vegLabel: 'ശുദ്ധ വെജ്',
    nonVegLabel: 'നോൺ-വെജ്',
    basketTitle: 'നിങ്ങളുടെ വേൾഡ്‌വൈഡ് പാഴ്സൽ ലിസ്റ്റ്',
    basketEmpty: 'നിരക്കുകളും ഷിപ്പിംഗ് വിവരങ്ങളും ലഭിക്കാൻ മെനുവിൽ നിന്ന് ഇഷ്ടമുള്ള ഉൽപ്പന്നങ്ങൾ തിരഞ്ഞെടുക്കുക.',
    clearBasket: 'മായ്ക്കുക',
    customerNameLabel: 'നിങ്ങളുടെ പേര്',
    customerNamePh: 'പേര് നൽകുക',
    customerPhoneLabel: 'വാട്സ്ആപ്പ് / മൊബൈൽ നമ്പർ',
    customerPhonePh: '9876543210',
    destinationLabel: 'ഡെലിവറി നഗരവും രാജ്യവും',
    destinationPh: 'ഉദാ: Dallas USA / London UK / കൊച്ചി',
    sendWhatsAppBtn: 'തിരഞ്ഞെടുത്ത ലിസ്റ്റ് വാട്സ്ആപ്പിൽ അയക്കുക',
    sendEmailBtn: 'ഇമെയിൽ വഴി അയക്കുക',
    submitDeskBtn: 'എക്സ്പോർട്ട് ഡെസ്കിൽ രജിസ്റ്റർ ചെയ്യുക',
    submittingBtn: 'സമർപ്പിക്കുന്നു...',
    deskSuccessMsg: 'പാഴ്സൽ അഭ്യർത്ഥന രേഖപ്പെടുത്തി — റഫറൻസ് ID:',
    callDeskBtn: 'എക്സ്പോർട്ട് ഡെസ്ക്: +91 86868 65943',
    noResults: 'നിങ്ങളുടെ തിരയലുമായി പൊരുത്തപ്പെടുന്ന ഉൽപ്പന്നങ്ങൾ കണ്ടെത്തിയില്ല.',
  },
  kn: {
    backHome: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    brandTitle: 'ಕನಕ ದುರ್ಗ ವರ್ಲ್ಡ್‌ವೈಡ್ ಎಕ್ಸ್‌ಪೋರ್ಟ್ಸ್',
    heroKicker: 'ವಿಶ್ವಾದ್ಯಂತ ಏರ್-ಟೈಟ್ ಪಾರ್ಸೆಲ್ ಮೆನು',
    heroTitle: 'ಶುದ್ಧ ಗುಂಟೂರು ಮೆಣಸಿನ ಪುಡಿ, ಸಾವಯವ ದೇಸಿ ತುಪ್ಪ, ಉಪ್ಪಿನಕಾಯಿಗಳು & ಸಿಹಿತಿಂಡಿಗಳು',
    heroDesc:
      'ಸಂರಕ್ಷಕ-ರಹಿತ ಗುಂಟೂರು ಮೆಣಸಿನ ಪುಡಿ, ವನಸ್ಪತಿ/ಡಾಲ್ಡಾ ಇಲ್ಲದ ಶುದ್ಧ ದೇಸಿ ತುಪ್ಪ, ಸಸ್ಯಾಹಾರಿ & ಮಾಂಸಾಹಾರಿ ಉಪ್ಪಿನಕಾಯಿಗಳು, ಪುಡಿಗಳು ಮತ್ತು ಸಿಹಿತಿಂಡಿಗಳನ್ನು USA, UK, UAE ಮತ್ತು ಆಸ್ಟ್ರೇಲಿಯಾಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.',
    gheeAlertTitle: 'ಸಾವಯವ ದೇಸಿ ತುಪ್ಪದ ಸೂಚನೆ (ಮುಂಗಡ ಆರ್ಡರ್ ಮಾತ್ರ)',
    gheeAlertDesc:
      'ನಮ್ಮ ಸಾವಯವ ದೇಸಿ ತುಪ್ಪವು ವನಸ್ಪತಿ ಮತ್ತು ಡಾಲ್ಡಾದಿಂದ 100% ಮುಕ್ತವಾಗಿದೆ. ಸಿದ್ಧ ಸ್ಟಾಕ್ ಇರುವುದಿಲ್ಲ — ಮುಂಗಡ ಆರ್ಡರ್ ನಂತರವೇ ತಾಜಾವಾಗಿ ತಯಾರಿಸಲಾಗುತ್ತದೆ.',
    searchPh: 'ಉತ್ಪನ್ನಗಳನ್ನು ಹುಡುಕಿ (ಮೆಣಸಿನ ಪುಡಿ, ತುಪ್ಪ, ಮಾವಿನ ಉಪ್ಪಿನಕಾಯಿ, ಮಟನ್, ಪುಡಿ...)',
    packSizeLabel: 'ಪ್ಯಾಕ್ ಅಳತೆ',
    shelfLifeLabel: 'ಬಾಳಿಕೆ ಅವಧಿ',
    addParcelBtn: 'ಪಾರ್ಸೆಲ್ ಪಟ್ಟಿಗೆ ಸೇರಿಸಿ',
    addedParcelBtn: 'ಸೇರಿಸಲಾಗಿದೆ',
    vegLabel: 'ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿ',
    nonVegLabel: 'ಮಾಂಸಾಹಾರಿ',
    basketTitle: 'ನಿಮ್ಮ ವಿಶ್ವಾದ್ಯಂತ ಪಾರ್ಸೆಲ್ ಪಟ್ಟಿ',
    basketEmpty: 'ದರಗಳು ಮತ್ತು ಶಿಪ್ಪಿಂಗ್ ವಿವರಗಳನ್ನು ಪಡೆಯಲು ಮೆನುವಿನಿಂದ ಉತ್ಪನ್ನಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    clearBasket: 'ತೆರವುಗೊಳಿಸಿ',
    customerNameLabel: 'ನಿಮ್ಮ ಹೆಸರು',
    customerNamePh: 'ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
    customerPhoneLabel: 'ವಾಟ್ಸಾಪ್ / ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    customerPhonePh: '9876543210',
    destinationLabel: 'ವಿತರಣಾ ನಗರ ಮತ್ತು ದೇಶ',
    destinationPh: 'ಉದಾ: Dallas USA / London UK / ಬೆಂಗಳೂರು',
    sendWhatsAppBtn: 'ಆಯ್ಕೆಮಾಡಿದ ಪಟ್ಟಿಯನ್ನು ವಾಟ್ಸಾಪ್ ಮಾಡಿ',
    sendEmailBtn: 'ಇಮೇಲ್ ಮೂಲಕ ಕಳುಹಿಸಿ',
    submitDeskBtn: 'ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಡೆಸ್ಕ್‌ನಲ್ಲಿ ನೋಂದಾಯಿಸಿ',
    submittingBtn: 'ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...',
    deskSuccessMsg: 'ಪಾರ್ಸೆಲ್ ವಿನಂತಿ ನೋಂದಾಯಿಸಲಾಗಿದೆ — ಉಲ್ಲೇಖ ID:',
    callDeskBtn: 'ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಡೆಸ್ಕ್: +91 86868 65943',
    noResults: 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದಾಣಿಕೆಯಾಗುವ ಉತ್ಪನ್ನಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
  },
};

export const WorldwideExportMenuPage: React.FC<WorldwideExportMenuPageProps> = ({
  currentLang,
  onLanguageChange,
}) => {
  const c = PAGE_COPY[currentLang];

  const [activeCategory, setActiveCategory] = useState<ExportCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPackByProduct, setSelectedPackByProduct] = useState<Record<string, string>>({});
  const [basket, setBasket] = useState<BasketItem[]>([]);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [destination, setDestination] = useState('');
  const [submittingDesk, setSubmittingDesk] = useState(false);
  const [deskRefId, setDeskRefId] = useState<string | null>(null);
  const [deskError, setDeskError] = useState<string | null>(null);
  const exportQuoteIdRef = useRef<string>(generateQuoteId('export'));

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return exportProductsCatalog.filter(item => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (!q) return true;
      const haystack = [
        item.name.en,
        item.name.te,
        item.name.hi,
        item.description.en,
        item.description.te,
        item.description.hi,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, searchQuery]);

  const getPackForProduct = (item: ExportProduct) =>
    selectedPackByProduct[item.id] || item.packSizes[0];

  const handleToggleProduct = (item: ExportProduct) => {
    const packSize = getPackForProduct(item);
    const key = `${item.id}::${packSize}`;

    setBasket(prev => {
      const existing = prev.find(b => b.key === key);
      if (existing) {
        return prev.filter(b => b.key !== key);
      }
      return [
        ...prev,
        {
          key,
          productId: item.id,
          productName: item.name.en,
          packSize,
          quantity: 1,
          preOrderOnly: item.preOrderOnly,
        },
      ];
    });
  };

  const handleSelectPack = (item: ExportProduct, pack: string) => {
    setSelectedPackByProduct(prev => ({ ...prev, [item.id]: pack }));
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setBasket(prev =>
      prev
        .map(b => (b.key === key ? { ...b, quantity: Math.max(0, b.quantity + delta) } : b))
        .filter(b => b.quantity > 0)
    );
  };

  const buildOrderMessage = () => {
    const lines = basket.map(
      (b, idx) =>
        `${idx + 1}. ${b.productName} (${b.packSize}) x ${b.quantity}${
          b.preOrderOnly ? ' [Prior Pre-Order]' : ''
        }`
    );

    return (
      `*Kanaka Durga Worldwide Export Packaging Order Inquiry*\n` +
      `• *Ref ID:* ${deskRefId || exportQuoteIdRef.current}\n` +
      `• *Name:* ${customerName.trim() || 'Guest'}\n` +
      `• *Mobile:* ${customerPhone.trim() || 'Not provided'}\n` +
      `• *Delivery Destination:* ${destination.trim() || 'Worldwide / India'}\n` +
      `\n*Selected Packaging Items (${basket.length}):*\n` +
      (lines.length > 0 ? lines.join('\n') : 'General Worldwide Export Catalogue Inquiry') +
      `\n\nPlease confirm pricing, shipping timeline, and fresh-batch schedule (including advance Organic Desi Ghee preparation if selected).`
    );
  };

  const emailSubject = `Worldwide Export Packaging Inquiry${
    customerName.trim() ? ` - ${customerName.trim()}` : ''
  }`;
  const whatsappUrl = CONTACTS.whatsappDispatch(buildOrderMessage());
  const mailtoUrl = CONTACTS.mailtoQuote(emailSubject, buildOrderMessage().replace(/\*/g, ''));

  const handleRegisterDeskQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    setDeskError(null);

    if (!customerName.trim()) {
      setDeskError('Please enter your name.');
      return;
    }
    const cleanPhone = customerPhone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setDeskError('Please enter a valid 10-digit WhatsApp/mobile number.');
      return;
    }

    setSubmittingDesk(true);
    const quoteId = deskRefId || exportQuoteIdRef.current;

    const selectedDishesList = basket.map(
      b => `${b.productName} (${b.packSize} x ${b.quantity})`
    );

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          quoteId,
          source: 'export',
          channel: 'form',
          fullName: customerName.trim(),
          mobileNumber: cleanPhone.slice(-10),
          occasion: 'Worldwide Export Packaging Order',
          eventDate: new Date().toISOString().split('T')[0],
          cateringStyle: 'Worldwide Export',
          guestCount: Math.max(1, basket.length),
          location: destination.trim() || 'Worldwide Parcel',
          callbackTime: 'Immediate / Export Desk',
          selectedDishes: selectedDishesList,
          specialNotes:
            selectedDishesList.length > 0
              ? `Export Parcel Items: ${selectedDishesList.join(', ')}`
              : 'Worldwide Export Packaging Inquiry',
        }),
      });
      if (!response.ok) {
        const isJson = response.headers.get('content-type')?.includes('application/json');
        const err = isJson ? await response.json().catch(() => null) : null;
        if (err?.error) {
          setDeskError(err.error);
          setSubmittingDesk(false);
          return;
        }
      }
      setDeskRefId(quoteId);
    } catch {
      setDeskRefId(quoteId);
    } finally {
      setSubmittingDesk(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#11100E] text-[#F7F1E5] flex flex-col">
      {/* Top Compact Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#141210]/95 backdrop-blur-md border-b border-[#2B2419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="/"
              className="font-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C1915] hover:bg-[#241F17] text-[#E5C158] border border-[#332B1E] text-xs transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{c.backHome}</span>
            </a>

            <div className="flex items-center gap-2 min-w-0">
              <img
                src="/assets/kdc_logo.webp"
                alt="Kanaka Durga Caterers"
                className="w-8 h-8 rounded-lg object-cover border border-[#D4AF37]/40 shrink-0 hidden sm:block"
              />
              <span className="font-brand-name text-sm sm:text-base text-[#F7DF94] truncate">
                {c.brandTitle}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center bg-[#1C1915] rounded-lg p-0.5 border border-[#332B1E]">
              {(['en', 'te', 'hi', 'ta', 'ml', 'kn'] as Language[]).map(lang => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onLanguageChange(lang)}
                  className={`font-nav px-2 py-1 rounded text-[11px] transition-colors cursor-pointer ${
                    currentLang === lang
                      ? 'bg-[#D4AF37] text-[#141210]'
                      : 'text-[#D4C8B6] hover:text-[#E5C158]'
                  }`}
                >
                  {lang === 'en' ? 'EN' : lang === 'te' ? 'తె' : lang === 'hi' ? 'हि' : lang === 'ta' ? 'த' : lang === 'ml' ? 'മ' : 'ಕ'}
                </button>
              ))}
            </div>

            <a
              href="#parcel-basket"
              className="font-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#256D47] hover:bg-[#1E5838] text-white text-xs tabular-nums transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{basket.length}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* Hero Overview Card */}
        <section className="rounded-3xl bg-[#181613] border border-[#D4AF37]/30 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-4">
            <span className="font-small-label inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#6EE7B7]">
              <Globe className="w-3.5 h-3.5" />
              <span>{c.heroKicker}</span>
            </span>

            <h1 className="font-display-lg text-2xl sm:text-3xl lg:text-4xl text-[#F7F1E5] leading-tight">
              {c.heroTitle}
            </h1>

            <p className="text-xs sm:text-sm text-[#D4C8B6] leading-relaxed">
              {c.heroDesc}
            </p>

            {/* Prior Order Notice for Organic Desi Ghee */}
            <div className="p-4 rounded-xl bg-[#241C11] border border-[#D4AF37]/50 space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#F7DF94]">
                <Clock className="w-4 h-4 text-[#E5C158] shrink-0" />
                <span>{c.gheeAlertTitle}</span>
              </div>
              <p className="text-xs text-[#E8DBC5] leading-relaxed">
                {c.gheeAlertDesc}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full bg-[#0E0D0B] border-t lg:border-t-0 lg:border-l border-[#2B2419]">
            <MenuDishImage
              src={EXPORT_HERO_PARCEL_IMAGE}
              alt={c.brandTitle}
              loaderSize="md"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Filter Bar: Categories + Search */}
        <section className="bg-[#181613] rounded-2xl border border-[#332B1E] p-4 space-y-3.5">
          <div className="flex flex-wrap gap-2">
            {EXPORT_CATEGORIES.map(cat => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#141210]'
                      : 'bg-[#141210] text-[#D4C8B6] border border-[#2E261B] hover:border-[#D4AF37]/50 hover:text-[#F7DF94]'
                  }`}
                >
                  {cat.label[currentLang]}
                </button>
              );
            })}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#A89984] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={c.searchPh}
              className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-[#11100E] border border-[#332B1E] focus:border-[#D4AF37] text-sm text-[#F7F1E5] placeholder:text-[#8E7F6B] outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A89984] hover:text-[#F7F1E5] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </section>

        {/* Main Grid: Products Catalog (8 cols) + Sticky Parcel Basket (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Products Grid */}
          <div className="lg:col-span-8">
            {filteredProducts.length === 0 ? (
              <div className="bg-[#181613] rounded-2xl border border-[#332B1E] p-10 text-center text-sm text-[#D4C8B6]">
                {c.noResults}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {filteredProducts.map(item => {
                  const chosenPack = getPackForProduct(item);
                  const basketKey = `${item.id}::${chosenPack}`;
                  const isAdded = basket.some(b => b.key === basketKey);

                  return (
                    <article
                      key={item.id}
                      className={`rounded-2xl border flex flex-col overflow-hidden transition-all duration-200 ${
                        isAdded
                          ? 'bg-[#221D15] border-[#D4AF37]/80 shadow-md'
                          : 'bg-[#181613] border-[#2E261B] hover:border-[#D4AF37]/50'
                      }`}
                    >
                      <div className="relative aspect-[4/3] w-full bg-[#0E0D0B] border-b border-[#241F17] overflow-hidden">
                        <MenuDishImage
                          src={item.image}
                          alt={item.name[currentLang]}
                          loaderSize="md"
                          className="w-full h-full object-cover"
                          loading="lazy"
                          decoding="async"
                        />
                        <span
                          className="absolute top-3 left-3 w-6 h-6 rounded-md bg-[#11100E]/85 border border-[#332B1E] flex items-center justify-center"
                          title={item.isVeg ? c.vegLabel : c.nonVegLabel}
                        >
                          <span
                            className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center ${
                              item.isVeg ? 'border-[#34D399]' : 'border-[#E06C4D]'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                item.isVeg ? 'bg-[#34D399]' : 'bg-[#E06C4D]'
                              }`}
                            />
                          </span>
                        </span>
                      </div>

                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
                        <div className="space-y-2">
                          <h2 className="font-serif text-base sm:text-lg font-semibold text-[#F7F1E5] leading-snug">
                            {item.name[currentLang]}
                          </h2>
                          <p className="text-xs text-[#D4C8B6] leading-relaxed">
                            {item.description[currentLang]}
                          </p>

                          {item.preOrderOnly && item.preOrderNote && (
                            <p className="text-[11px] font-semibold text-[#F7DF94] bg-[#241C11] border border-[#D4AF37]/40 rounded-lg p-2.5 leading-snug">
                              {item.preOrderNote[currentLang]}
                            </p>
                          )}

                          <p className="text-[11px] text-[#A89984]">
                            {item.highlights[currentLang].join(' · ')}
                          </p>

                          <p className="text-[11px] text-[#6EE7B7] font-medium">
                            {c.shelfLifeLabel}: {item.shelfLife[currentLang]}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#2B2419] space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-small-label text-[11px] uppercase tracking-wider text-[#A89984]">
                              {c.packSizeLabel}
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {item.packSizes.map(pack => (
                                <button
                                  key={pack}
                                  type="button"
                                  onClick={() => handleSelectPack(item, pack)}
                                  className={`px-2 py-1 rounded text-[11px] font-bold tabular-nums transition-colors cursor-pointer ${
                                    chosenPack === pack
                                      ? 'bg-[#D4AF37] text-[#141210]'
                                      : 'bg-[#141210] text-[#D4C8B6] border border-[#332B1E] hover:border-[#D4AF37]/50'
                                  }`}
                                >
                                  {pack}
                                </button>
                              ))}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleToggleProduct(item)}
                            className={`w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                              isAdded
                                ? 'bg-[#256D47] text-white'
                                : 'bg-[#241F17] hover:bg-[#D4AF37] text-[#E5C158] hover:text-[#141210] border border-[#D4AF37]/40'
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-4 h-4" />
                                <span>
                                  {c.addedParcelBtn} ({chosenPack})
                                </span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-4 h-4" />
                                <span>
                                  {c.addParcelBtn} ({chosenPack})
                                </span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sticky Parcel Inquiry Basket */}
          <aside
            id="parcel-basket"
            className="lg:col-span-4 lg:sticky lg:top-20 bg-[#181613] rounded-2xl border border-[#D4AF37]/40 p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#2B2419]">
              <div className="flex items-center gap-2 min-w-0">
                <Package className="w-4 h-4 text-[#E5C158] shrink-0" />
                <h2 className="font-serif text-base font-semibold text-[#F7F1E5] truncate">
                  {c.basketTitle} ({basket.length})
                </h2>
              </div>
              {basket.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setBasket([]);
                    setDeskRefId(null);
                    exportQuoteIdRef.current = generateQuoteId('export');
                  }}
                  className="text-xs font-semibold text-[#A89984] hover:text-[#F7DF94] cursor-pointer"
                >
                  {c.clearBasket}
                </button>
              )}
            </div>

            {basket.length === 0 ? (
              <p className="text-xs text-[#D4C8B6] leading-relaxed bg-[#141210] p-3.5 rounded-xl border border-[#2B2419]">
                {c.basketEmpty}
              </p>
            ) : (
              <ul className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {basket.map(item => (
                  <li
                    key={item.key}
                    className="p-2.5 rounded-xl bg-[#141210] border border-[#2B2419] flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-[#F7F1E5] truncate">
                        {item.productName}
                      </p>
                      <p className="text-[11px] text-[#E5C158] tabular-nums">
                        {item.packSize}
                        {item.preOrderOnly ? ' · Pre-Order' : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0 tabular-nums">
                      <button
                        type="button"
                        onClick={() => handleUpdateQty(item.key, -1)}
                        className="w-6 h-6 rounded bg-[#241F17] text-[#F7F1E5] hover:bg-[#332B1E] font-bold cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="w-5 text-center font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => handleUpdateQty(item.key, 1)}
                        className="w-6 h-6 rounded bg-[#241F17] text-[#F7F1E5] hover:bg-[#332B1E] font-bold cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => handleUpdateQty(item.key, -item.quantity)}
                        className="p-1 text-[#A89984] hover:text-red-400 cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <form onSubmit={handleRegisterDeskQuote} className="space-y-3 pt-2 border-t border-[#2B2419]">
              <div>
                <label className="block text-[11px] font-bold text-[#F7F1E5] mb-1">
                  {c.customerNameLabel}
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={e => setCustomerName(e.target.value)}
                  placeholder={c.customerNamePh}
                  className="w-full px-3 py-2 rounded-lg bg-[#141210] border border-[#3B3224] focus:border-[#D4AF37] text-xs text-[#F7F1E5] outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F7F1E5] mb-1">
                  {c.customerPhoneLabel}
                </label>
                <input
                  type="tel"
                  maxLength={10}
                  value={customerPhone}
                  onChange={e => setCustomerPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder={c.customerPhonePh}
                  className="w-full px-3 py-2 rounded-lg bg-[#141210] border border-[#3B3224] focus:border-[#D4AF37] text-xs text-[#F7F1E5] outline-none tabular-nums"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F7F1E5] mb-1">
                  {c.destinationLabel}
                </label>
                <input
                  type="text"
                  value={destination}
                  onChange={e => setDestination(e.target.value)}
                  placeholder={c.destinationPh}
                  className="w-full px-3 py-2 rounded-lg bg-[#141210] border border-[#3B3224] focus:border-[#D4AF37] text-xs text-[#F7F1E5] outline-none"
                />
              </div>

              {deskError && (
                <p className="text-xs text-red-300 bg-red-950/50 border border-red-500/40 rounded-lg p-2.5">
                  {deskError}
                </p>
              )}

              {deskRefId && (
                <div className="text-xs text-[#6EE7B7] bg-[#162C21] border border-[#2E7D52] rounded-lg p-3 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    {c.deskSuccessMsg} <strong className="font-mono text-[#F7DF94]">{deskRefId}</strong>
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={submittingDesk}
                className="btn-gold-shimmer w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 text-[#141210] font-bold text-xs cursor-pointer"
              >
                {submittingDesk ? c.submittingBtn : c.submitDeskBtn}
              </button>
            </form>

            <div className="space-y-2 pt-2 border-t border-[#2B2419]">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  const selectedDishesList = basket.map(
                    b => `${b.productName} (${b.packSize} x ${b.quantity})`
                  );
                  trackEnquiryToDb({
                    quoteId: deskRefId || exportQuoteIdRef.current,
                    source: 'export',
                    channel: 'whatsapp',
                    fullName: customerName,
                    mobileNumber: customerPhone,
                    occasion: 'Worldwide Export Packaging Order',
                    eventDate: new Date().toISOString().split('T')[0],
                    cateringStyle: 'Worldwide Export',
                    guestCount: Math.max(1, basket.length),
                    location: destination.trim() || 'Worldwide Parcel',
                    callbackTime: 'Immediate / Export Desk',
                    selectedDishes: selectedDishesList,
                    specialNotes:
                      selectedDishesList.length > 0
                        ? `Export Parcel Items: ${selectedDishesList.join(', ')}`
                        : 'Worldwide Export Packaging Inquiry',
                  });
                }}
                className="font-btn w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#256D47] hover:bg-[#1E5838] text-white text-xs transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span>{c.sendWhatsAppBtn}</span>
              </a>

              <a
                href={mailtoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  const selectedDishesList = basket.map(
                    b => `${b.productName} (${b.packSize} x ${b.quantity})`
                  );
                  trackEnquiryToDb({
                    quoteId: deskRefId || exportQuoteIdRef.current,
                    source: 'export',
                    channel: 'email',
                    fullName: customerName,
                    mobileNumber: customerPhone,
                    occasion: 'Worldwide Export Packaging Order',
                    eventDate: new Date().toISOString().split('T')[0],
                    cateringStyle: 'Worldwide Export',
                    guestCount: Math.max(1, basket.length),
                    location: destination.trim() || 'Worldwide Parcel',
                    callbackTime: 'Immediate / Export Desk',
                    selectedDishes: selectedDishesList,
                    specialNotes:
                      selectedDishesList.length > 0
                        ? `Export Parcel Items: ${selectedDishesList.join(', ')}`
                        : 'Worldwide Export Packaging Inquiry',
                  });
                }}
                className="font-btn w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#141210] hover:bg-[#241F17] text-[#E5C158] border border-[#D4AF37]/40 text-xs transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{c.sendEmailBtn}</span>
              </a>

              <a
                href={CONTACTS.dispatchTelLink}
                className="font-btn w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-[#D4C8B6] hover:text-[#E5C158] text-xs transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>{c.callDeskBtn}</span>
              </a>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};
