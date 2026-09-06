/**
 * Shri Mathur Giri Maharaj Math Sansthan Gotegaon
 * Primary Frontend Application Engine (Static & GitHub Pages Compatible)
 */

(function () {
  const STORAGE_KEY = 'mathur_giri_math_sansthan_v2';

  // 100% Real Initial Data Store (No dummy samples)
  const initialData = {
    announcements: [
      {
        id: '1',
        textMr: '🚩 जय श्री मथुरा गिरी महाराज ! जय विठ्ठल रुक्मिणी ! गोटेगाव ग्रामस्थ संचलित १००% लोकवर्गणी निर्मित भव्य मठ संस्थान.',
        textEn: '🚩 Jai Shri Mathur Giri Maharaj! Jai Vitthal Rukmini! 100% Self-Funded Village Math Sansthan, Gotegaon.',
        textHi: '🚩 जय श्री मथुरा गिरी महाराज ! जय विठ्ठल रुक्मिणी ! गोटेगांव ग्रामस्थ संचालित १००% लोकवर्गणी निर्मित भव्य मठ संस्थान।',
        date: '2026-09-06',
        active: true
      },
      {
        id: '2',
        textMr: '📧 अधिकृत चौकशी व संपर्कासाठी ईमेल: nexlayar2026@gmail.com | अधिकृत संपर्क: +91 9552824661 / +91 7020156078',
        textEn: '📧 Official Contact Email: nexlayar2026@gmail.com | Phone: +91 9552824661 / +91 7020156078',
        textHi: '📧 आधिकारिक पूछताछ एवं संपर्क ईमेल: nexlayar2026@gmail.com | फोन: +91 9552824661 / +91 7020156078',
        date: '2026-09-06',
        active: true
      }
    ],

    gallery: [
      {
        id: 'g1',
        titleMr: 'गोटेगाव मठ संस्थान - भव्य मुख्य परिसर',
        titleEn: 'Gotegaon Math Sansthan - Grand Main Campus',
        titleHi: 'गोटेगांव मठ संस्थान - भव्य मुख्य परिसर',
        category: 'new_math',
        imageUrl: 'public/images/img1.jpeg',
        descMr: 'गोटेगाव ग्रामस्थांच्या १००% लोकवर्गणीतून उभारलेले भव्य श्री मथुरा गिरी महाराज मठ संस्थान.'
      },
      {
        id: 'g3',
        titleMr: 'श्री विठ्ठल रुक्मिणी व मथुरा गिरी महाराज समाधी स्थान',
        titleEn: 'Shri Vitthal Rukmini & Mathur Giri Maharaj Shrine',
        titleHi: 'श्री विठ्ठल रुक्मिणी एवं मथुरा गिरी महाराज समाधि स्थान',
        category: 'maharaj',
        imageUrl: 'public/images/img3.jpeg',
        descMr: 'सर्व भाविकांच्या भक्ती आणि आध्यात्मिक शांतीचे पावन समाधी स्थान.'
      },
      {
        id: 'g5',
        titleMr: 'मठ मंदिर शिखर व भगवा ध्वज',
        titleEn: 'Temple Spire & Sacred Saffron Flag',
        titleHi: 'मठ मंदिर शिखर एवं पवित्र भगवा ध्वज',
        category: 'new_math',
        imageUrl: 'public/images/img5.jpeg',
        descMr: 'मठाच्या भव्य शिखराची रचना व त्यावर फडकणारा गोटेगावचा पवित्र भगवा ध्वज.'
      },
      {
        id: 'g6',
        titleMr: 'मठ निर्माण कार्य व ग्रामस्थ श्रमदान',
        titleEn: 'Math Construction Phase & Village Labor',
        titleHi: 'मठ निर्माण कार्य एवं ग्रामवासी श्रमदान',
        category: 'construction',
        imageUrl: 'public/images/img6.jpeg',
        descMr: 'कोणत्याही शासकीय अनुदानाशिवाय गावकऱ्यांच्या कष्टाने व श्रमाने झालेली उभारणी.'
      },
      {
        id: 'g7',
        titleMr: 'सभा मंडप व अंतर्गत भक्ती परिसर',
        titleEn: 'Sabha Mandap & Prayer Hall',
        titleHi: 'सभा मंडप एवं प्रार्थना हल',
        category: 'new_math',
        imageUrl: 'public/images/img7.jpeg',
        descMr: 'भाविकांच्या भजनासाठी आणि धार्मिक सोहळ्यांसाठी उभारलेला विशाल सभा मंडप.'
      },
      {
        id: 'g8',
        titleMr: 'जुन्या मठाच्या पवित्र आठवणी',
        titleEn: 'Heritage Old Math Memories',
        titleHi: 'पुराने मठ की पवित्र यादें',
        category: 'old_math',
        imageUrl: 'public/images/img8.jpeg',
        descMr: 'श्री मथुरा गिरी महाराजांच्या वास्तव्याने पावन झालेल्या जुन्या ऐतिहासिक मठाच्या आठवणी.'
      },
      {
        id: 'g9',
        titleMr: 'अखंड हरिनाम सप्ताह व कीर्तन सोहळा',
        titleEn: 'Akhand Harinam Saptah & Kirtan Event',
        titleHi: 'अखंड हरिनाम सप्ताह एवं कीर्तन समारोह',
        category: 'events',
        imageUrl: 'public/images/img9.jpeg',
        descMr: 'अखंड हरिनाम सप्ताह, नामांकित कीर्तनकारांचे कीर्तन आणि टाळ-मृदंगाचा गजर.'
      },
      {
        id: 'g10',
        titleMr: 'मंदिर कळस व स्थापत्य सौंदर्य',
        titleEn: 'Temple Dome & Traditional Architecture',
        titleHi: 'मंदिर कलश एवं पारंपरिक वास्तुकला',
        category: 'new_math',
        imageUrl: 'public/images/img10.jpeg',
        descMr: 'मठाच्या भव्य कळसाचे व पारंपरिक दगडी वास्तुकलेचे नयनरम्य दृश्य.'
      },
      {
        id: 'g11',
        titleMr: 'महाप्रसाद सोहळा व भाविक सेवा',
        titleEn: 'Mahaprasad Bhandara & Devotee Gathering',
        titleHi: 'महाप्रसाद समारोह एवं श्रद्धालु सेवा',
        category: 'events',
        imageUrl: 'public/images/img11.jpeg',
        descMr: 'वार्षिक उत्सवाप्रसंगी आयोजित भव्य महाप्रसाद सोहळा व अन्नदान सेवा.'
      },
      {
        id: 'g12',
        titleMr: 'मंदिर प्रांगण व मुख्य परिसर',
        titleEn: 'Temple Courtyard & Campus',
        titleHi: 'मंदिर प्रांगण एवं मुख्य परिसर',
        category: 'new_math',
        imageUrl: 'public/images/img12.jpeg',
        descMr: 'सायंकाळच्या वेळी उजळून निघणारा मठाचा मंगलमय व शांत परिसर.'
      },
      {
        id: 'g13',
        titleMr: 'महाराज समाधी मंदिर प्रवेश व पायरी',
        titleEn: 'Maharaj Samadhi Shrine Steps & Entrance',
        titleHi: 'महाराज समाधि मंदिर प्रवेश एवं सीढ़ियाँ',
        category: 'maharaj',
        imageUrl: 'public/images/img13.jpeg',
        descMr: 'भाविकांचे श्रद्धास्थान असलेली महाराजांची समाधी व पायरी दर्शन.'
      },
      {
        id: 'g14',
        titleMr: 'मंदिर पायाभरणी व बांधकाम सुदृढीकरण',
        titleEn: 'Temple Reinforcement & Foundation Phase',
        titleHi: 'मंदिर नींव एवं सुदृढ़ीकरण चरण',
        category: 'construction',
        imageUrl: 'public/images/img14.jpeg',
        descMr: 'मठ उभारणीदरम्यान गावकऱ्यांच्या देखरेखीखाली झालेले भक्कम काम.'
      },
      {
        id: 'g15',
        titleMr: 'सायंकाळची भव्य मंदिर रोषणाई',
        titleEn: 'Evening Illuminations & Grand View',
        titleHi: 'संध्याकालीन मंदिर प्रकाश सज्जा',
        category: 'new_math',
        imageUrl: 'public/images/img15.jpeg',
        descMr: 'रोषणाईने नटलेला गोटेगावचा भव्य श्री मथुरा गिरी महाराज मठ.'
      }
    ],

    events: [
      {
        id: 'e1',
        titleMr: 'अखंड हरिनाम सप्ताह व श्री मथुरा गिरी महाराज उत्सव',
        titleEn: 'Akhand Harinam Saptah & Maharaj Mahotsav',
        titleHi: 'अखंड हरिनाम सप्ताह एवं श्री मथुरा गिरी महाराज उत्सव',
        date: 'आगामी उत्सव / Upcoming Event',
        time: 'सकाळी ०६:०० पासून',
        venueMr: 'श्री मथुरा गिरी महाराज मठ संस्थान, गोटेगाव',
        venueEn: 'Shri Mathur Giri Maharaj Math Sansthan, Gotegaon',
        venueHi: 'श्री मथुरा गिरी महाराज मठ संस्थान, गोटेगांव',
        descMr: 'काकड आरती, हरिपाठ, नामांकित कीर्तनकारांचे कीर्तन आणि भव्य महाप्रसाद सोहळा. अचूक तारखेसाठी समितीशी संपर्क साधा.',
        descEn: 'Kakad Aarti, Haripath, Kirtan, and Mahaprasad Bhandara. Contact committee for exact schedule dates.',
        descHi: 'काकड आरती, हरिपाठ, कीर्तन और महाप्रसाद सोहला। सटीक तिथियों के लिए समिति से संपर्क करें।'
      }
    ],

    ledger: [],

    committee: [
      {
        id: 'c1',
        nameMr: 'श्री ज्ञानेश्वर बोराडे महाराज',
        nameEn: 'Shri Dnyaneshwar Borade Maharaj',
        nameHi: 'श्री ज्ञानेश्वर बोराडे महाराज',
        roleMr: 'अधिकृत समिती सदस्य व विश्वस्त',
        roleEn: 'Official Committee Member & Trustee',
        roleHi: 'आधिकारिक समिति सदस्य एवं ट्रस्टी',
        phone: '+91 9552824661',
        phoneRaw: '9552824661',
        descMr: 'गोटेगाव मठ संस्थान व्यवस्थापन व अधिकृत संपर्क प्रतिनिधी.'
      },
      {
        id: 'c2',
        nameMr: 'श्री रणजित मुळे महाराज',
        nameEn: 'Shri Ranjit Mule Maharaj',
        nameHi: 'श्री रणजित मुळे महाराज',
        roleMr: 'अधिकृत समिती सदस्य व विश्वस्त',
        roleEn: 'Official Committee Member & Trustee',
        roleHi: 'आधिकारिक समिति सदस्य एवं ट्रस्टी',
        phone: '+91 7020156078',
        phoneRaw: '7020156078',
        descMr: 'मठ कार्य, पारदर्शकता व भाविक सेवा समिती प्रमुख.'
      }
    ],

    faqs: [
      {
        qMr: '१. सर्वसामान्य भाविक या वेबसाईटवर काय काय करू शकतात?',
        qEn: '1. What can devotees do on this website?',
        qHi: '१. आम श्रद्धालु इस वेबसाइट पर क्या-क्या कर सकते हैं?',
        aMr: 'मठाचा इतिहास वाचू शकतात, जुने व नवीन फोटो गॅलरी पाहू शकतात, १००% पारदर्शक जमा-खर्च तपासू शकतात, गुगल फॉर्म द्वारे अभिप्राय किंवा फोटो पाठवू शकतात आणि गुगल मॅप्स द्वारे मठाचे स्थान शोधू शकतात.',
        aEn: 'Devotees can read temple history, explore old/new photo galleries, check donation transparency records, submit feedback or photos via Google Form, and view location on Google Maps.',
        aHi: 'श्रद्धालु मठ का इतिहास पढ़ सकते हैं, फोटो गैलरी देख सकते हैं, पारदर्शिता रिकॉर्ड जांच सकते हैं, गूगल फॉर्म द्वारा प्रतिक्रिया दे सकते हैं और गूगल मैप्स पर स्थान पा सकते हैं।'
      },
      {
        qMr: '२. देणगी व पावती संदर्भात संपर्क कसा करावा?',
        qEn: '2. How to contact for donations & receipts?',
        qHi: '२. दान एवं रसीद के लिए संपर्क कैसे करें?',
        aMr: 'थेट अधिकृत समिती सदस्य ज्ञानेश्वर बोराडे महाराज (+91 9552824661) किंवा रणजित मुळे महाराज (+91 7020156078) यांच्याशी संपर्क साधून व्हॉट्सॲपवर अधिकृत पावती मिळवू शकता.',
        aEn: 'Contact committee members Dnyaneshwar Borade Maharaj (+91 9552824661) or Ranjit Mule Maharaj (+91 7020156078) directly to get official digital receipts.',
        aHi: 'समिति सदस्यों ज्ञानेश्वर बोराडे महाराज (+91 9552824661) या रणजित मुळे महाराज (+91 7020156078) से सीधे संपर्क करके आधिकारिक रसीद प्राप्त करें।'
      },
      {
        qMr: '३. मठाशी संबंधित फोटो किंवा अभिप्राय कसा पाठवावा?',
        qEn: '3. How to upload photos or send feedback?',
        qHi: '३. मठ से संबंधित फोटो या फीडबैक कैसे भेजें?',
        aMr: 'वेबसाईटवरील "मॅप व अभिप्राय" विभागात दिलेल्या अधिकृत गुगल फॉर्म लिंकवर क्लिक करून आपण आपले नाव, फोटो आणि अभिप्राय सबमिट करू शकता.',
        aEn: 'Click on the official Google Form link in the "Map & Feedback" section to upload photos and submit your messages.',
        aHi: '"मैप एवं फीडबैक" सेक्शन में दिए गए गूगल फॉर्म लिंक पर क्लिक करके फोटो और फीडबैक अपलोड कर सकते हैं।'
      },
      {
        qMr: '४. मठाचे अचूक स्थान कुठे आहे?',
        qEn: '4. Where is the exact location of Gotegaon Math?',
        qHi: '४. मठ का सटीक स्थान कहाँ है?',
        aMr: 'श्री मथुरा गिरी महाराज मठ संस्थान, गोटेगाव, तालुका व जिल्हा - बीड, महाराष्ट्र ४३११२२. गुगल मॅप्सवर दिशा मिळवण्यासाठी वेबसाईटवरील मॅप बटनावर क्लिक करा.',
        aEn: 'Shri Mathur Giri Maharaj Math Sansthan, Gotegaon, Beed District, Maharashtra 431122. Click the Google Maps button on the site for exact live directions.',
        aHi: 'श्री मथुरा गिरी महाराज मठ संस्थान, गोटेगांव, जिला बीड, महाराष्ट्र ४३११२२। सटीक दिशा के लिए गूगल मैप्स बटन का उपयोग करें।'
      },
      {
        qMr: '५. वेबसाईटवर भाषा किंवा डार्क मोड कसा बदलायचा?',
        qEn: '5. How to switch languages or dark mode?',
        qHi: '५. वेबसाइट पर भाषा या डार्क मोड कैसे बदलें?',
        aMr: 'वेबसाईटच्या वरील मुख्य नेव्हिगेशन बारमध्ये दिलेले मराठी (MR), English (EN) व हिंदी (HI) बटण दाबून भाषा बदलू शकता आणि सूर्य/चंद्र चिन्हावर क्लिक करून डार्क मोड बदलू शकता.',
        aEn: 'Use the language selector buttons (MR / EN / HI) in the header to switch languages and click the moon icon for Dark Mode.',
        aHi: 'हेडर में दिए गए MR / EN / HI बटन दबाकर भाषा बदलें और डार्क मोड के लिए मून आइकन पर क्लिक करें।'
      }
    ]
  };

  // State Engine
  class MathAppStore {
    constructor() {
      this.lang = localStorage.getItem('math_app_lang') || 'mr'; // mr, en, hi
      this.darkMode = localStorage.getItem('math_app_theme') === 'dark';
      this.activeNav = 'home';
      this.galleryFilter = 'all';
      this.ledgerSearch = '';
      this.lightboxImage = null;
      this.openFaqIndex = null;

      if (this.darkMode) {
        document.documentElement.classList.add('dark');
      }
    }

    setLang(lang) {
      this.lang = lang;
      localStorage.setItem('math_app_lang', lang);
      renderApp();
    }

    toggleDarkMode() {
      this.darkMode = !this.darkMode;
      localStorage.setItem('math_app_theme', this.darkMode ? 'dark' : 'light');
      if (this.darkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      renderApp();
    }

    setNav(sectionId) {
      this.activeNav = sectionId;
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }

    openLightbox(imageUrl, title, desc) {
      this.lightboxImage = { imageUrl, title, desc };
      renderApp();
    }

    closeLightbox() {
      this.lightboxImage = null;
      renderApp();
    }
  }

  const store = new MathAppStore();

  // Links & Constants
  const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSdLPQDmZlunvG1TAb8fPePKSg65SxLzghKN0UjwSsjSKRHgiA/viewform?usp=header';
  const GOOGLE_MAPS_URL = 'https://www.google.com/maps/place/Shri+Mthur+Giri+Maharaj+Sansthan+Gotegaon/@18.6325101,76.0856975,196m/data=!3m1!1e3!4m6!3m5!1s0x3bc56bb44c57f33b:0x7826f6f2dccf346a!8m2!3d18.6325012!4d76.0863546!16s%2Fg%2F11sw13f96x?entry=ttu&g_ep=EgoyMDI2MDgxNy4wIKXMDSoASAFQAw%3D%3D';
  const OFFICIAL_EMAIL = 'nexlayar2026@gmail.com';

  // Multi-Language Strings Dictionary
  const dict = {
    mr: {
      navTitle: 'श्री मथुरा गिरी महाराज मठ',
      navSubtitle: 'गोटेगाव ग्रामस्थ संचलित (१००% लोकवर्गणी)',
      bannerText: '🚩 जय श्री मथुरा गिरी महाराज ! जय विठ्ठल रुक्मिणी ! गोटेगाव ग्रामस्थ संचलित | १००% लोकवर्गणी निर्मित भव्य मठ संस्थान',
      contactNotice: 'अधिकृत संपर्क व ईमेल:',
      home: 'मुखपृष्ठ',
      history: 'इतिहास व एकता',
      gallery: 'फोटो गॅलरी',
      events: 'सांस्कृतिक उत्सव',
      transparency: 'पारदर्शकता व हिशोब',
      committee: 'समिती संपर्क',
      guide: 'वापर मार्गदर्शिका',
      mapFeedback: 'मॅप व अभिप्राय',
      disclaimer: 'अस्वीकरण',
      btnDonate: 'दान व संपर्क 🚩',
      heroTitle: '॥ शांततेचे व भक्तीचे पवित्र स्थान ॥',
      heroSubtitle: 'Shri Mathur Giri Maharaj Math Sansthan, Gotegaon',
      heroDesc: 'यावर्षी गोटेगाव ग्रामस्थांनी एकमुखाने एकत्र येऊन, कोणत्याही शासकीय अनुदानाशिवाय, स्वतःच्या वर्गणीतून जुन्या मठाच्या ठिकाणी उभं केलं आहे हे भव्य नवीन मठ संस्थान. सर्व भाविकांच्या शांती, भक्ती आणि आध्यात्मिक प्रगतीचे हे केंद्र आहे.',
      chanting: 'नामस्मरण मंत्र: ॥ राम कृष्ण हरी ॥',
      statNoGovt: '१००% लोकवर्गणी (No Govt Aid)',
      statYear: '२०२६ नवीन मंदिर निर्मिती वर्ष',
      statCommittee: '२ अधिकृत समिती सदस्य',
      statEvent: 'वार्षिक उत्सव जयंती व पुण्यतिथी सोहळा',
      historyTitle: 'इतिहास आणि गोटेगाव ग्रामस्थांची एकता',
      historySubtitle: 'मठ संस्थानचा इतिहास व ग्रामस्थांचा अभेद्य संकल्प',
      historyP1: '१. जुना मठ व श्री मथुरा गिरी महाराज परंपरा:',
      historyP1Text: 'गोटेगाव मध्ये अनेक दशकांपासून श्री मथुरा गिरी महाराज यांच्या वास्तव्याने पावन झालेला जुना मठ हे संपूर्ण पंचक्रोशीतील भाविकांचे श्रद्धास्थान होते. महाराजांच्या हयातीत त्यांनी गावात भक्ती, शांतता, समता आणि ईश्वरसेवेचा संदेश दिला. महाराजांच्या समाधीनंतरही ग्रामस्थांनी ही परंपरा अविरत चालू ठेवली.',
      historyQuote: '"महाराजांचा मुख्य संदेश: शांतता, सत्य आणि निष्काम सेवा"',
      historyP2: '२. गोटेगाव ग्रामस्थांची स्वाभिमानी लोकवर्गणी (२०२६):',
      historyP2Text: 'जुन्या मठाची जागा अपुरी पडू लागल्याने, यावर्षी सर्व गोटेगाव ग्रामस्थ एकत्र आले. कोणत्याही शासकीय अनुदानाची अपेक्षा न ठेवता, गावकऱ्यांनी स्वतःच्या श्रमातून आणि स्वेच्छेने जमवलेल्या लोकवर्गणीतून या मठाचे पुनरुज्जीवन करण्याचा ऐतिहासिक निर्णय घेतला आणि भव्य नवीन मठ निर्मित केला.',
      historyBadge: 'कोणतेही शासकीय अनुदान नाही — पूर्णतः गोटेगाव ग्रामस्थ व भाविक वर्गणी!',
      galleryTitle: 'चित्रपट व जुन्या आठवणी - Photo Gallery',
      gallerySubtitle: 'जुन्या मठापासून ते नवीन मठाच्या विकासाची छायाचित्रे',
      filterAll: 'सर्व फोटो (All)',
      filterOld: 'जुना मठ व महाराज (Old)',
      filterConst: 'काम चालू असतानाचे (Construction)',
      filterNew: 'नवीन भव्य मंदिर (New Temple)',
      filterEvents: 'उत्सव व कीर्तन (Events)',
      eventsTitle: 'सांस्कृतिक उत्सव व कार्यक्रम - Cultural Functions',
      eventsSubtitle: 'मठातील वार्षिक उत्सव, जयंती, पुण्यतिथी व अखंड हरिनाम सप्ताह',
      transparencyTitle: 'ग्रामस्थ लोकवर्गणी हिशोब व १००% पारदर्शकता',
      transparencySubtitle: 'मठ निर्माण निधी जमा व खर्चाची अधिकृत नोंद',
      transparencyNote: 'टीप: जमा व खर्चाच्या अधिकृत पावती नोंदीसाठी आणि देणगीच्या पडताळणीसाठी खालील समिती सदस्यांशी संपर्क साधा.',
      committeeTitle: 'अधिकृत समिती सदस्य (Official Committee Members)',
      committeeSubtitle: 'गोटेगाव मठाची व्यवस्था आणि निधी पारदर्शकता सांभाळणारे अधिकृत सदस्य',
      mapTitle: 'मॅप व अभिप्राय - Location & Devotee Feedback',
      mapSubtitle: 'मथुरा गिरी महाराज मठ गोटेगावचे अचूक स्थान नकाशावर पहा आणि आपला अभिप्राय / फोटो पाठवा.',
      getDirections: 'गुगल मॅप्सवर दिशा मिळवा (Open Google Maps)',
      uploadFeedbackForm: 'गुगल फॉर्म द्वारे अभिप्राय द्या / फोटो पाठवा',
      guideTitle: '📖 सोपी वापर मार्गदर्शिका | Easy User Guide',
      guideSubtitle: 'वेबसाईट कशी वापरावी? (अतिशय सोपी नियमावली)',
      btnPrintPDF: '📄 संपूर्ण मार्गदर्शिका प्रिंट करा (Print / PDF)',
      quick4Steps: '✨ फक्त ४ गोष्टी समजून घ्या (Quick 4 Steps)',
      step1: '१. इतिहास व फोटो पहा (जुना व नवीन मठ)',
      step2: '२. जमा-खर्च हिशोब तपासा',
      step3: '३. समितीशी संपर्क साधून दान करा',
      step4: '४. स्थान (Map) व अभिप्राय फॉर्म वापरा',
      disclaimerTitle: 'महत्त्वाची टीप व अस्वीकरण - Official Disclaimer & Testing Notice',
      disclaimerText1: '१. चाचणी टप्पा: हे संकेतस्थळ सध्या विकसित व चाचणी प्रक्रियेत असून माहितीची शहानिशा करण्यासाठी गोटेगाव ग्रामस्थ समिती वचनबद्ध आहे.',
      disclaimerText2: '२. माहितीची पडताळणी: संकेतस्थळावरील बँक तपशील किंवा देणगीबाबत कोणतीही शंका असल्यास अधिकृत समिती सदस्यांशी (ज्ञानेश्वर बोराडे महाराज किंवा रणजित मुळे महाराज) पडताळणी करून घ्यावी.',
      disclaimerText3: '३. बिगर व्यावसायिक: हे पोर्टल केवळ श्री मथुरा गिरी महाराज मठाची माहिती, पारदर्शकता आणि भाविकांच्या सोयीसाठी तयार केले आहे.',
      disclaimerReport: 'त्रुटी नोंदवा अथवा संपर्क करा: nexlayar2026@gmail.com | +91 9552824661',
      copyright: '© २०२६ श्री मथुरा गिरी महाराज मठ संस्थान गोटेगाव. गोटेगाव ग्रामस्थांनी निर्मित.'
    },

    en: {
      navTitle: 'Shri Mathur Giri Maharaj Math',
      navSubtitle: 'Gotegaon Village Managed (100% Self-Funded)',
      bannerText: '🚩 Jai Shri Mathur Giri Maharaj! Jai Vitthal Rukmini! 100% Crowdfunded Grand Math Sansthan, Gotegaon.',
      contactNotice: 'Official Email & Contact:',
      home: 'Home',
      history: 'History & Unity',
      gallery: 'Photo Gallery',
      events: 'Cultural Functions',
      transparency: 'Transparency',
      committee: 'Committee Contacts',
      guide: 'User Guide',
      mapFeedback: 'Map & Feedback',
      disclaimer: 'Disclaimer',
      btnDonate: 'Donate & Contact 🚩',
      heroTitle: '॥ Sacred Place of Peace & Devotion ॥',
      heroSubtitle: 'Shri Mathur Giri Maharaj Math Sansthan, Gotegaon',
      heroDesc: 'Constructed purely through Gotegaon village community contributions without any government grants. A spiritual sanctuary for all devotees seeking peace and Vitthal devotion.',
      chanting: 'Devotional Chant: ॥ Ram Krishna Hari ॥',
      statNoGovt: '100% Village Crowdfunded (No Govt Aid)',
      statYear: '2026 New Temple Construction Year',
      statCommittee: '2 Official Trustee Members',
      statEvent: 'Annual Jayanti & Punyatithi Festivals',
      historyTitle: 'History & Gotegaon Village Unity',
      historySubtitle: 'Legacy of Math Sansthan & Sacred Resolution of Villagers',
      historyP1: '1. Ancient Heritage & Saint Mathur Giri Maharaj:',
      historyP1Text: 'For decades, Gotegaon has been sanctified by Saint Mathur Giri Maharaj. His teachings centered on peace, truth, equality, and selfless service to humanity.',
      historyQuote: '"Maharaj Core Message: Peace, Truth, and Selfless Service"',
      historyP2: '2. Self-Reliant Village Crowdfunding (2026):',
      historyP2Text: 'As the old Math became small, all villagers united in 2026. Without requesting government aid, every household contributed voluntary labor and funds to build this grand new Math.',
      historyBadge: 'No Government Funding — 100% Villagers & Devotees Contribution!',
      galleryTitle: 'Photo Gallery - History to New Temple',
      gallerySubtitle: 'Memories of Old Math, Construction Journey, and New 2026 Temple Structure',
      filterAll: 'All Photos',
      filterOld: 'Old Heritage & Maharaj',
      filterConst: 'Construction Phase',
      filterNew: 'New Temple',
      filterEvents: 'Festivals & Kirtan',
      eventsTitle: 'Annual Cultural Functions & Kirtan Events',
      eventsSubtitle: 'Religious Celebrations, Harinam Saptah & Mahaprasad Gatherings',
      transparencyTitle: '100% Financial Transparency Record',
      transparencySubtitle: 'Official Record of Village Contributions & Expenditures',
      transparencyNote: 'Note: For verified receipts and ledger inquiries, please contact the official committee members below.',
      committeeTitle: 'Official Committee Members',
      committeeSubtitle: 'Authorized Committee Managing Gotegaon Math Operations & Transparency',
      mapTitle: 'Location Map & Devotee Feedback',
      mapSubtitle: 'Find exact Gotegaon Math location on Google Maps & submit your feedback/photos.',
      getDirections: 'Get Live Google Maps Directions',
      uploadFeedbackForm: 'Submit Feedback / Upload Photos (Google Form)',
      guideTitle: '📖 Easy User Guide',
      guideSubtitle: 'How to use this devotional web portal',
      btnPrintPDF: '📄 Print Full Guide (PDF)',
      quick4Steps: '✨ Quick 4 Steps Guide',
      step1: '1. Read History & View Photos',
      step2: '2. Check Transparency Ledger',
      step3: '3. Contact Committee for Donations',
      step4: '4. Get Map Directions & Submit Form',
      disclaimerTitle: 'Official Disclaimer & Testing Notice',
      disclaimerText1: '1. Beta Phase: This portal is currently in testing mode maintained by Gotegaon villagers.',
      disclaimerText2: '2. Verification: Always verify financial transactions directly with official committee members (Dnyaneshwar Borade Maharaj or Ranjit Mule Maharaj).',
      disclaimerText3: '3. Non-Commercial: Created solely for devotional info and village transparency.',
      disclaimerReport: 'Report Issues: nexlayar2026@gmail.com | +91 9552824661',
      copyright: '© 2026 Shri Mathur Giri Maharaj Math Sansthan Gotegaon. Built by Villagers.'
    },

    hi: {
      navTitle: 'श्री मथुरा गिरी महाराज मठ',
      navSubtitle: 'गोटेगांव ग्रामस्थ संचालित (१००% लोकवर्गणी)',
      bannerText: '🚩 जय श्री मथुरा गिरी महाराज ! जय विठ्ठल रुक्मिणी ! १००% लोकवर्गणी निर्मित भव्य मठ संस्थान, गोटेगांव।',
      contactNotice: 'आधिकारिक ईमेल व संपर्क:',
      home: 'मुख्यपृष्ठ',
      history: 'इतिहास व एकता',
      gallery: 'फोटो गैलरी',
      events: 'सांस्कृतिक उत्सव',
      transparency: 'पारदर्शिता',
      committee: 'समिति संपर्क',
      guide: 'उपयोग मार्गदर्शिका',
      mapFeedback: 'मैप एवं फीडबैक',
      disclaimer: 'अस्वीकरण',
      btnDonate: 'दान एवं संपर्क 🚩',
      heroTitle: '॥ शांति एवं भक्ति का पवित्र स्थान ॥',
      heroSubtitle: 'Shri Mathur Giri Maharaj Math Sansthan, Gotegaon',
      heroDesc: 'इस वर्ष गोटेगांव ग्रामवासियों ने बिना किसी सरकारी अनुदान के अपनी स्वेच्छा वर्गणी से नए भव्य मठ का निर्माण किया है।',
      chanting: 'नामस्मरण मंत्र: ॥ राम कृष्ण हरी ॥',
      statNoGovt: '१००% लोकवर्गणी (No Govt Aid)',
      statYear: '२०२६ नवीन मंदिर निर्माण वर्ष',
      statCommittee: '२ आधिकारिक समिति सदस्य',
      statEvent: 'वार्षिक उत्सव एवं पुण्यतिथि सोहला',
      historyTitle: 'इतिहास एवं गोटेगांव ग्रामवासियों की एकता',
      historySubtitle: 'मठ संस्थान का इतिहास एवं ग्रामवासियों का संकल्प',
      historyP1: '१. पुराना मठ एवं श्री मथुरा गिरी महाराज परंपरा:',
      historyP1Text: 'गोटेगांव में दशकों से श्री मथुरा गिरी महाराज की पावन उपस्थिति रही है। महाराज का संदेश शांति, सत्य और निष्काम सेवा का रहा है।',
      historyQuote: '"महाराज का मुख्य संदेश: शांति, सत्य और निष्काम सेवा"',
      historyP2: '२. स्वाभिमानी लोकवर्गणी (२०२६):',
      historyP2Text: 'पुराना स्थान छोटा पड़ने पर सभी गावंवाले एकजुट हुए और बिना सरकारी सहायता के नए भव्य मंदिर का निर्माण किया।',
      historyBadge: 'कोई सरकारी अनुदान नहीं — पूर्णतः गोटेगांव ग्रामवासी वर्गणी!',
      galleryTitle: 'फोटो गैलरी - इतिहास से नवीन मंदिर तक',
      gallerySubtitle: 'पुराने मठ की यादें, निर्माण कार्य एवं नए मंदिर की तस्वीरें',
      filterAll: 'सभी फोटो',
      filterOld: 'पुराना मठ एवं महाराज',
      filterConst: 'निर्माण कार्य',
      filterNew: 'नवीन भव्य मंदिर',
      filterEvents: 'उत्सव एवं कीर्तन',
      eventsTitle: 'सांस्कृतिक उत्सव एवं कार्यक्रम',
      eventsSubtitle: 'वार्षिक उत्सव, जयंती, पुण्यतिथि एवं अखंड हरिनाम सप्ताह',
      transparencyTitle: '१००% आय-व्यय पारदर्शिता',
      transparencySubtitle: 'मठ निर्माण निधि एवं खर्च का आधिकारिक रिकॉर्ड',
      transparencyNote: 'नोट: रसीद एवं दान संबंधी जानकारी के लिए आधिकारिक समिति सदस्यों से संपर्क करें।',
      committeeTitle: 'आधिकारिक समिति सदस्य',
      committeeSubtitle: 'गोटेगांव मठ प्रबंधन एवं पारदर्शिता देखने वाले अधिकृत सदस्य',
      mapTitle: 'मैप स्थान एवं श्रद्धालु फीडबैक',
      mapSubtitle: 'गूगल मैप्स पर सटीक स्थान देखें और गूगल फॉर्म से फोटो/फीडबैक भेजें।',
      getDirections: 'गूगल मैप्स पर रास्ता देखें',
      uploadFeedbackForm: 'गूगल फॉर्म द्वारा फीडबैक / फोटो भेजें',
      guideTitle: '📖 सरल उपयोग मार्गदर्शिका',
      guideSubtitle: 'वेबसाइट का उपयोग कैसे करें',
      btnPrintPDF: '📄 संपूर्ण मार्गदर्शिका प्रिंट करें (PDF)',
      quick4Steps: '✨ ४ मुख्य चरण',
      step1: '१. इतिहास एवं फोटो देखें',
      step2: '२. पारदर्शिता रिकॉर्ड जांचें',
      step3: '३. समिति से संपर्क कर दान दें',
      step4: '४. गूगल मैप एवं फॉर्म का उपयोग करें',
      disclaimerTitle: 'आधिकारिक अस्वीकरण एवं परीक्षण सूचना',
      disclaimerText1: '१. परीक्षण चरण: यह पोर्टल वर्तमान में परीक्षण स्थिति में है।',
      disclaimerText2: '२. सत्यापन: वित्तीय लेनदेन से पूर्व समिति सदस्यों (ज्ञानेश्वर बोराडे महाराज / रणजित मुळे महाराज) से पुष्टि करें।',
      disclaimerText3: '३. गैर-व्यावसायिक: यह केवल धार्मिक जानकारी एवं पारदर्शिता हेतु है।',
      disclaimerReport: 'त्रुटि दर्ज करें: nexlayar2026@gmail.com | +91 9552824661',
      copyright: '© २०२६ श्री मथुरा गिरी महाराज मठ संस्थान गोटेगांव।'
    }
  };

  function t(key) {
    const l = store.lang || 'mr';
    return (dict[l] && dict[l][key]) || dict['mr'][key] || key;
  }

  // UI Render Components
  function renderMarqueeBar() {
    return `
      <div class="bg-gradient-to-r from-amber-900 via-orange-950 to-red-950 text-amber-100 py-2.5 px-4 text-xs sm:text-sm font-semibold flex items-center shadow-inner border-b border-amber-600/30">
        <span class="bg-amber-500 text-stone-950 text-xs font-extrabold uppercase px-2.5 py-1 rounded-md mr-3 shrink-0 flex items-center gap-1.5 shadow">
          <i class="fa-solid fa-bullhorn animate-bounce"></i> ${t('contactNotice')}
        </span>
        <div class="overflow-hidden w-full relative">
          <div class="animate-marquee whitespace-nowrap font-medium text-amber-200 tracking-wide">
            ${t('bannerText')} &nbsp;&nbsp;|&nbsp;&nbsp; 📧 <a href="mailto:${OFFICIAL_EMAIL}" class="underline hover:text-white">${OFFICIAL_EMAIL}</a> &nbsp;&nbsp;|&nbsp;&nbsp; 📞 <a href="tel:9552824661" class="hover:text-white">+91 9552824661</a> / <a href="tel:7020156078" class="hover:text-white">+91 7020156078</a>
          </div>
        </div>
      </div>
    `;
  }

  function renderHeader() {
    return `
      <header class="sticky top-0 z-50 bg-amber-50/90 dark:bg-stone-900/90 backdrop-blur-md border-b border-amber-200 dark:border-stone-800 transition-colors">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-20">
            <!-- Brand Logo -->
            <a href="#home" onclick="window.storeNav('home')" class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-full bg-gradient-to-tr from-orange-600 via-amber-500 to-yellow-400 p-0.5 shadow-lg flex items-center justify-center animate-pulse">
                <div class="w-full h-full bg-amber-950 rounded-full flex items-center justify-center text-amber-300 text-xl font-bold border border-yellow-400">
                  🚩
                </div>
              </div>
              <div>
                <h1 class="text-lg sm:text-xl font-bold font-cinzel text-amber-950 dark:text-amber-300 leading-tight">
                  ${t('navTitle')}
                </h1>
                <p class="text-xs font-semibold text-orange-700 dark:text-orange-400">
                  ${t('navSubtitle')}
                </p>
              </div>
            </a>

            <!-- Navigation Links -->
            <nav class="hidden lg:flex items-center gap-1">
              <a href="#home" onclick="window.storeNav('home')" class="px-3 py-2 rounded-lg text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-amber-100 dark:hover:bg-stone-800 transition">${t('home')}</a>
              <a href="#history" onclick="window.storeNav('history')" class="px-3 py-2 rounded-lg text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-amber-100 dark:hover:bg-stone-800 transition">${t('history')}</a>
              <a href="#gallery" onclick="window.storeNav('gallery')" class="px-3 py-2 rounded-lg text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-amber-100 dark:hover:bg-stone-800 transition">${t('gallery')}</a>
              <a href="#events" onclick="window.storeNav('events')" class="px-3 py-2 rounded-lg text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-amber-100 dark:hover:bg-stone-800 transition">${t('events')}</a>
              <a href="#transparency" onclick="window.storeNav('transparency')" class="px-3 py-2 rounded-lg text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-amber-100 dark:hover:bg-stone-800 transition">${t('transparency')}</a>
              <a href="#committee" onclick="window.storeNav('committee')" class="px-3 py-2 rounded-lg text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-amber-100 dark:hover:bg-stone-800 transition">${t('committee')}</a>
              <a href="#map-feedback" onclick="window.storeNav('map-feedback')" class="px-3 py-2 rounded-lg text-sm font-semibold text-orange-800 dark:text-orange-400 hover:bg-orange-100 dark:hover:bg-stone-800 transition">${t('mapFeedback')}</a>
              <a href="#guide" onclick="window.storeNav('guide')" class="px-3 py-2 rounded-lg text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-amber-100 dark:hover:bg-stone-800 transition">${t('guide')}</a>
            </nav>

            <!-- Language & Dark Mode & Donate Action -->
            <div class="flex items-center gap-2">
              <!-- Lang switcher -->
              <div class="inline-flex rounded-md shadow-sm border border-amber-400 bg-amber-100 dark:bg-stone-800 p-0.5 text-xs font-bold">
                <button onclick="window.setLang('mr')" class="px-2 py-1 rounded ${store.lang === 'mr' ? 'bg-orange-600 text-white shadow' : 'text-stone-700 dark:text-stone-300'}">MR</button>
                <button onclick="window.setLang('en')" class="px-2 py-1 rounded ${store.lang === 'en' ? 'bg-orange-600 text-white shadow' : 'text-stone-700 dark:text-stone-300'}">EN</button>
                <button onclick="window.setLang('hi')" class="px-2 py-1 rounded ${store.lang === 'hi' ? 'bg-orange-600 text-white shadow' : 'text-stone-700 dark:text-stone-300'}">HI</button>
              </div>

              <!-- Dark mode toggle -->
              <button onclick="window.toggleDark()" class="p-2 rounded-lg text-stone-700 dark:text-stone-300 hover:bg-amber-200 dark:hover:bg-stone-800 transition">
                <i class="fa-solid ${store.darkMode ? 'fa-sun text-amber-400' : 'fa-moon text-stone-700'}"></i>
              </button>

              <!-- Donate button -->
              <a href="#committee" onclick="window.storeNav('committee')" class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-bold text-xs sm:text-sm shadow-md transition transform hover:-translate-y-0.5">
                ${t('btnDonate')}
              </a>
            </div>
          </div>
        </div>
      </header>
    `;
  }

  function renderHero() {
    return `
      <section id="home" class="relative bg-gradient-to-b from-amber-100 via-orange-50 to-sandalwood-50 dark:from-stone-900 dark:via-stone-900 dark:to-stone-950 py-16 px-4 sm:px-6 lg:px-8 border-b border-amber-200 dark:border-stone-800">
        <div class="max-w-5xl mx-auto text-center space-y-6">
          <div class="inline-block px-4 py-1.5 bg-orange-100 dark:bg-orange-950/60 border border-orange-300 dark:border-orange-800 text-orange-900 dark:text-orange-300 rounded-full font-bold text-xs sm:text-sm shadow-sm animate-pulse">
            ${t('heroTitle')}
          </div>

          <h2 class="text-3xl sm:text-5xl font-black font-cinzel text-amber-950 dark:text-amber-200 tracking-tight leading-tight">
            ${t('heroSubtitle')}
          </h2>

          <p class="text-base sm:text-lg text-stone-700 dark:text-stone-300 max-w-3xl mx-auto leading-relaxed">
            ${t('heroDesc')}
          </p>

          <!-- Chanting Box -->
          <div class="inline-flex items-center gap-3 bg-amber-950 text-amber-300 px-6 py-3 rounded-2xl shadow-xl border-2 border-amber-500 font-bold text-lg tracking-wider">
            <span class="animate-bounce">🚩</span> ${t('chanting')} <span>🚩</span>
          </div>

          <!-- Real Email & Contact Quick Pill -->
          <div class="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-bold">
            <a href="mailto:${OFFICIAL_EMAIL}" class="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-stone-800 border border-amber-300 dark:border-stone-700 text-amber-950 dark:text-amber-200 shadow-sm hover:border-amber-500 transition">
              <i class="fa-solid fa-envelope text-orange-600"></i> ${OFFICIAL_EMAIL}
            </a>
            <a href="tel:9552824661" class="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-stone-800 border border-amber-300 dark:border-stone-700 text-amber-950 dark:text-amber-200 shadow-sm hover:border-amber-500 transition">
              <i class="fa-solid fa-phone text-emerald-600"></i> +91 9552824661 (ज्ञानेश्वर बोराडे महाराज)
            </a>
            <a href="tel:7020156078" class="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-stone-800 border border-amber-300 dark:border-stone-700 text-amber-950 dark:text-amber-200 shadow-sm hover:border-amber-500 transition">
              <i class="fa-solid fa-phone text-emerald-600"></i> +91 7020156078 (रणजित मुळे महाराज)
            </a>
          </div>

          <!-- Quick Stats Cards -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8">
            <div class="bg-white/80 dark:bg-stone-800/80 backdrop-blur p-4 rounded-2xl border border-amber-200 dark:border-stone-700 shadow-md">
              <div class="text-2xl font-black text-orange-600 dark:text-orange-400 font-cinzel">१००%</div>
              <div class="text-xs font-bold text-stone-700 dark:text-stone-300 mt-1">${t('statNoGovt')}</div>
            </div>
            <div class="bg-white/80 dark:bg-stone-800/80 backdrop-blur p-4 rounded-2xl border border-amber-200 dark:border-stone-700 shadow-md">
              <div class="text-2xl font-black text-amber-600 dark:text-amber-400 font-cinzel">२०२६</div>
              <div class="text-xs font-bold text-stone-700 dark:text-stone-300 mt-1">${t('statYear')}</div>
            </div>
            <div class="bg-white/80 dark:bg-stone-800/80 backdrop-blur p-4 rounded-2xl border border-amber-200 dark:border-stone-700 shadow-md">
              <div class="text-2xl font-black text-red-600 dark:text-red-400 font-cinzel">२</div>
              <div class="text-xs font-bold text-stone-700 dark:text-stone-300 mt-1">${t('statCommittee')}</div>
            </div>
            <div class="bg-white/80 dark:bg-stone-800/80 backdrop-blur p-4 rounded-2xl border border-amber-200 dark:border-stone-700 shadow-md">
              <div class="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-cinzel">उत्सव</div>
              <div class="text-xs font-bold text-stone-700 dark:text-stone-300 mt-1">${t('statEvent')}</div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderHistory() {
    return `
      <section id="history" class="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8">
        <div class="text-center space-y-2">
          <h2 class="text-2xl sm:text-4xl font-extrabold font-cinzel text-amber-950 dark:text-amber-200">
            ${t('historyTitle')}
          </h2>
          <p class="text-sm sm:text-base text-orange-700 dark:text-orange-400 font-semibold">
            ${t('historySubtitle')}
          </p>
        </div>

        <div class="bg-white dark:bg-stone-800 rounded-3xl p-6 sm:p-10 shadow-xl border border-amber-200 dark:border-stone-700 space-y-6">
          <div class="space-y-3">
            <h3 class="text-lg sm:text-xl font-bold text-amber-900 dark:text-amber-300">
              ${t('historyP1')}
            </h3>
            <p class="text-stone-700 dark:text-stone-300 leading-relaxed">
              ${t('historyP1Text')}
            </p>
            <div class="p-4 bg-amber-50 dark:bg-stone-900 border-l-4 border-amber-500 rounded-r-xl italic text-amber-950 dark:text-amber-200 font-bold">
              ${t('historyQuote')}
            </div>
          </div>

          <hr class="border-amber-100 dark:border-stone-700">

          <div class="space-y-3">
            <h3 class="text-lg sm:text-xl font-bold text-amber-900 dark:text-amber-300">
              ${t('historyP2')}
            </h3>
            <p class="text-stone-700 dark:text-stone-300 leading-relaxed">
              ${t('historyP2Text')}
            </p>
            <div class="inline-block px-4 py-2 bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-300 rounded-xl font-extrabold text-sm shadow-sm">
              <i class="fa-solid fa-check-circle mr-1"></i> ${t('historyBadge')}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderGallery() {
    const filters = [
      { id: 'all', label: t('filterAll') },
      { id: 'old_math', label: t('filterOld') },
      { id: 'construction', label: t('filterConst') },
      { id: 'new_math', label: t('filterNew') },
      { id: 'events', label: t('filterEvents') }
    ];

    const activeCat = store.galleryFilter;
    const items = activeCat === 'all'
      ? initialData.gallery
      : initialData.gallery.filter(i => i.category === activeCat);

    return `
      <section id="gallery" class="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 bg-amber-50/50 dark:bg-stone-900/50 rounded-3xl my-8">
        <div class="text-center space-y-2">
          <h2 class="text-2xl sm:text-4xl font-extrabold font-cinzel text-amber-950 dark:text-amber-200">
            ${t('galleryTitle')}
          </h2>
          <p class="text-sm sm:text-base text-stone-600 dark:text-stone-400">
            ${t('gallerySubtitle')}
          </p>
        </div>

        <!-- Filter Buttons -->
        <div class="flex flex-wrap items-center justify-center gap-2">
          ${filters.map(f => `
            <button onclick="window.setGalleryFilter('${f.id}')" class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition shadow-sm ${activeCat === f.id ? 'bg-orange-600 text-white' : 'bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-amber-100'}">
              ${f.label}
            </button>
          `).join('')}
        </div>

        <!-- Gallery Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${items.map(item => {
            const title = store.lang === 'en' ? item.titleEn : (store.lang === 'hi' ? item.titleHi : item.titleMr);
            const desc = item.descMr;
            const safeTitle = title.replace(/'/g, "\\'");
            const safeDesc = desc.replace(/'/g, "\\'");
            return `
            <div onclick="window.openLightbox('${item.imageUrl}', '${safeTitle}', '${safeDesc}')" class="group bg-white dark:bg-stone-800 rounded-2xl overflow-hidden border border-amber-200 dark:border-stone-700 shadow-md hover:shadow-xl transition transform hover:-translate-y-1 cursor-pointer">
              <div class="relative h-56 overflow-hidden bg-stone-200 dark:bg-stone-900">
                <img src="${item.imageUrl}" alt="${title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" loading="lazy" />
                <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-4">
                  <span class="text-white text-xs font-bold bg-orange-600/90 px-3 py-1 rounded-full flex items-center gap-1.5"><i class="fa-solid fa-magnifying-glass-plus"></i> Zoom</span>
                </div>
              </div>
              <div class="p-4 space-y-1">
                <h4 class="font-bold text-amber-950 dark:text-amber-200 text-base">
                  ${title}
                </h4>
                <p class="text-xs text-stone-600 dark:text-stone-400">
                  ${desc}
                </p>
              </div>
            </div>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }

  function renderEvents() {
    return `
      <section id="events" class="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8">
        <div class="text-center space-y-2">
          <h2 class="text-2xl sm:text-4xl font-extrabold font-cinzel text-amber-950 dark:text-amber-200">
            ${t('eventsTitle')}
          </h2>
          <p class="text-sm sm:text-base text-orange-700 dark:text-orange-400 font-semibold">
            ${t('eventsSubtitle')}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-1 gap-6 max-w-3xl mx-auto">
          ${initialData.events.map(ev => `
            <div class="bg-gradient-to-br from-white to-amber-50/50 dark:from-stone-800 dark:to-stone-800/50 rounded-3xl p-6 sm:p-8 border border-amber-200 dark:border-stone-700 shadow-lg space-y-4">
              <div class="flex items-center justify-between border-b border-amber-200 dark:border-stone-700 pb-4">
                <span class="px-3 py-1 bg-orange-100 dark:bg-orange-950/80 border border-orange-300 dark:border-orange-700 text-orange-900 dark:text-orange-300 rounded-full font-bold text-xs">
                  ${ev.date}
                </span>
                <span class="text-xs font-semibold text-stone-500 dark:text-stone-400">
                  <i class="fa-solid fa-clock text-amber-600"></i> ${ev.time}
                </span>
              </div>
              <h3 class="text-xl sm:text-2xl font-bold text-amber-950 dark:text-amber-200">
                ${store.lang === 'en' ? ev.titleEn : (store.lang === 'hi' ? ev.titleHi : ev.titleMr)}
              </h3>
              <p class="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                ${store.lang === 'en' ? ev.descEn : (store.lang === 'hi' ? ev.descHi : ev.descMr)}
              </p>
              <div class="pt-2 text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-2">
                <i class="fa-solid fa-location-dot text-red-600"></i>
                <span>${store.lang === 'en' ? ev.venueEn : (store.lang === 'hi' ? ev.venueHi : ev.venueMr)}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  function renderTransparency() {
    return `
      <section id="transparency" class="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8 bg-amber-50/40 dark:bg-stone-900/40 rounded-3xl my-8">
        <div class="text-center space-y-2">
          <h2 class="text-2xl sm:text-4xl font-extrabold font-cinzel text-amber-950 dark:text-amber-200">
            ${t('transparencyTitle')}
          </h2>
          <p class="text-sm sm:text-base text-stone-600 dark:text-stone-400 font-semibold">
            ${t('transparencySubtitle')}
          </p>
        </div>

        <div class="bg-white dark:bg-stone-800 rounded-3xl p-6 sm:p-8 border border-amber-200 dark:border-stone-700 shadow-xl space-y-6">
          <div class="p-4 bg-amber-100/70 dark:bg-stone-900 rounded-2xl border border-amber-300 dark:border-stone-700 text-amber-950 dark:text-amber-200 text-sm font-semibold leading-relaxed flex items-start gap-3">
            <i class="fa-solid fa-circle-info text-orange-600 text-xl shrink-0 mt-0.5"></i>
            <div>
              ${t('transparencyNote')}
              <div class="mt-2 font-bold flex flex-wrap gap-4 text-xs">
                <span>📞 ज्ञानेश्वर बोराडे महाराज: <a href="tel:9552824661" class="underline text-orange-700 dark:text-orange-400">+91 9552824661</a></span>
                <span>📞 रणजित मुळे महाराज: <a href="tel:7020156078" class="underline text-orange-700 dark:text-orange-400">+91 7020156078</a></span>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderCommittee() {
    return `
      <section id="committee" class="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8">
        <div class="text-center space-y-2">
          <h2 class="text-2xl sm:text-4xl font-extrabold font-cinzel text-amber-950 dark:text-amber-200">
            ${t('committeeTitle')}
          </h2>
          <p class="text-sm sm:text-base text-orange-700 dark:text-orange-400 font-semibold">
            ${t('committeeSubtitle')}
          </p>
        </div>

        <!-- 2 Real Official Committee Members -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          ${initialData.committee.map(mem => `
            <div class="bg-white dark:bg-stone-800 rounded-3xl p-6 sm:p-8 border-2 border-amber-300 dark:border-amber-800 shadow-xl space-y-4 relative overflow-hidden">
              <div class="absolute top-0 right-0 bg-amber-500 text-stone-950 font-bold text-xs px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                अधिकृत सदस्य
              </div>
              <div class="flex items-center gap-4">
                <div class="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-600 to-orange-500 text-white font-black text-2xl flex items-center justify-center shadow-lg">
                  <i class="fa-solid fa-user-shield"></i>
                </div>
                <div>
                  <h3 class="text-xl font-bold text-amber-950 dark:text-amber-200">
                    ${store.lang === 'en' ? mem.nameEn : (store.lang === 'hi' ? mem.nameHi : mem.nameMr)}
                  </h3>
                  <p class="text-xs font-extrabold text-orange-600 dark:text-orange-400">
                    ${store.lang === 'en' ? mem.roleEn : (store.lang === 'hi' ? mem.roleHi : mem.roleMr)}
                  </p>
                </div>
              </div>
              <p class="text-sm text-stone-700 dark:text-stone-300">
                ${mem.descMr}
              </p>
              <div class="pt-2 flex flex-wrap items-center gap-3">
                <a href="tel:${mem.phoneRaw}" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow transition">
                  <i class="fa-solid fa-phone"></i> ${mem.phone}
                </a>
                <a href="https://wa.me/91${mem.phoneRaw}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow transition">
                  <i class="fa-brands fa-whatsapp text-lg"></i> WhatsApp
                </a>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Official Email Card -->
        <div class="max-w-2xl mx-auto bg-gradient-to-r from-amber-900 to-orange-950 text-amber-100 rounded-3xl p-6 sm:p-8 shadow-xl text-center space-y-3">
          <div class="text-xl font-bold">📧 अधिकृत ईमेल संपर्क (Official Email Contact)</div>
          <p class="text-sm text-amber-200">
            मठ संस्थान संबंधी कोणत्याही प्रश्नासाठी किंवा माहितीसाठी खालील ईमेलवर संपर्क साधा:
          </p>
          <a href="mailto:${OFFICIAL_EMAIL}" class="inline-block px-6 py-3 rounded-2xl bg-white text-amber-950 font-black text-lg shadow-lg hover:bg-amber-100 transition">
            ${OFFICIAL_EMAIL}
          </a>
        </div>
      </section>
    `;
  }

  function renderMapAndFeedback() {
    return `
      <section id="map-feedback" class="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8 bg-amber-50/40 dark:bg-stone-900/40 rounded-3xl my-8">
        <div class="text-center space-y-2">
          <h2 class="text-2xl sm:text-4xl font-extrabold font-cinzel text-amber-950 dark:text-amber-200">
            ${t('mapTitle')}
          </h2>
          <p class="text-sm sm:text-base text-stone-600 dark:text-stone-400 font-semibold">
            ${t('mapSubtitle')}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <!-- Google Map Place Card -->
          <div class="bg-white dark:bg-stone-800 rounded-3xl p-6 sm:p-8 border border-amber-200 dark:border-stone-700 shadow-xl space-y-6 flex flex-col justify-between">
            <div class="space-y-4">
              <div class="w-12 h-12 rounded-2xl bg-red-100 dark:bg-red-950/60 text-red-600 flex items-center justify-center text-2xl font-bold shadow-md">
                <i class="fa-solid fa-map-location-dot"></i>
              </div>
              <div>
                <h3 class="text-xl font-bold text-amber-950 dark:text-amber-200">
                  मथुरा गिरी महाराज मठ, गोटेगाव
                </h3>
                <p class="text-sm text-stone-600 dark:text-stone-400 mt-1">
                  मु. पो. गोटेगाव, तालुका व जिल्हा - बीड, महाराष्ट्र ४३११२२
                </p>
              </div>
              <div class="p-4 bg-amber-50 dark:bg-stone-900 rounded-2xl border border-amber-200 dark:border-stone-700 text-xs font-semibold text-stone-700 dark:text-stone-300">
                📍 Shri Mathur Giri Maharaj Sansthan Gotegaon (Official Place Location)
              </div>
            </div>

            <a href="${GOOGLE_MAPS_URL}" target="_blank" rel="noopener noreferrer" class="w-full text-center px-6 py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-bold text-sm shadow-lg transition">
              <i class="fa-solid fa-diamond-turn-right mr-2"></i> ${t('getDirections')}
            </a>
          </div>

          <!-- Google Form Upload & Feedback Card -->
          <div class="bg-white dark:bg-stone-800 rounded-3xl p-6 sm:p-8 border border-amber-200 dark:border-stone-700 shadow-xl space-y-6 flex flex-col justify-between">
            <div class="space-y-4">
              <div class="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center text-2xl font-bold shadow-md">
                <i class="fa-solid fa-file-pen"></i>
              </div>
              <div>
                <h3 class="text-xl font-bold text-amber-950 dark:text-amber-200">
                  अधिकृत गुगल अभिप्राय फॉर्म
                </h3>
                <p class="text-sm text-stone-600 dark:text-stone-400 mt-1">
                  या गुगल फॉर्म द्वारे आपण आपले नाव, अभिप्राय नोंदवून मठाशी संबंधित फोटो किंवा दस्तऐवज थेट अपलोड करू शकता.
                </p>
              </div>
              <div class="p-4 bg-purple-50 dark:bg-stone-900 rounded-2xl border border-purple-200 dark:border-stone-700 text-xs font-semibold text-purple-950 dark:text-purple-300">
                ✨ Upload photos, memories, feedback & suggestions directly to Gotegaon Sansthan drive.
              </div>
            </div>

            <a href="${GOOGLE_FORM_URL}" target="_blank" rel="noopener noreferrer" class="w-full text-center px-6 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-sm shadow-lg transition">
              <i class="fa-solid fa-arrow-up-right-from-square mr-2"></i> ${t('uploadFeedbackForm')}
            </a>
          </div>
        </div>
      </section>
    `;
  }

  function renderUserGuide() {
    return `
      <section id="guide" class="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8">
        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-amber-200 dark:border-stone-800 pb-6">
          <div>
            <h2 class="text-2xl sm:text-4xl font-extrabold font-cinzel text-amber-950 dark:text-amber-200">
              ${t('guideTitle')}
            </h2>
            <p class="text-sm text-orange-700 dark:text-orange-400 font-semibold mt-1">
              ${t('guideSubtitle')}
            </p>
          </div>
          <button onclick="window.print()" class="px-5 py-2.5 rounded-2xl bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-bold text-sm shadow-md hover:bg-stone-800 transition shrink-0">
            ${t('btnPrintPDF')}
          </button>
        </div>

        <!-- 4 Quick Steps -->
        <div class="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-stone-800 dark:to-stone-800/80 rounded-3xl p-6 sm:p-8 border border-amber-200 dark:border-stone-700 space-y-4">
          <h3 class="text-lg font-bold text-amber-950 dark:text-amber-200">
            ${t('quick4Steps')}
          </h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="bg-white dark:bg-stone-900 p-4 rounded-2xl border border-amber-200 dark:border-stone-700 shadow-sm">
              <div class="text-xs font-bold text-orange-600">${t('step1')}</div>
            </div>
            <div class="bg-white dark:bg-stone-900 p-4 rounded-2xl border border-amber-200 dark:border-stone-700 shadow-sm">
              <div class="text-xs font-bold text-orange-600">${t('step2')}</div>
            </div>
            <div class="bg-white dark:bg-stone-900 p-4 rounded-2xl border border-amber-200 dark:border-stone-700 shadow-sm">
              <div class="text-xs font-bold text-orange-600">${t('step3')}</div>
            </div>
            <div class="bg-white dark:bg-stone-900 p-4 rounded-2xl border border-amber-200 dark:border-stone-700 shadow-sm">
              <div class="text-xs font-bold text-orange-600">${t('step4')}</div>
            </div>
          </div>
        </div>

        <!-- FAQs Accordion -->
        <div class="bg-white dark:bg-stone-800 rounded-3xl p-6 sm:p-8 border border-amber-200 dark:border-stone-700 shadow-xl space-y-4">
          <h3 class="text-xl font-bold text-amber-950 dark:text-amber-200 mb-4">
            वारंवार विचारले जाणारे प्रश्न (Frequently Asked Questions)
          </h3>
          <div class="space-y-3">
            ${initialData.faqs.map((faq, idx) => `
              <div class="border border-amber-200 dark:border-stone-700 rounded-2xl overflow-hidden">
                <button onclick="window.toggleFaq(${idx})" class="w-full text-left p-4 font-bold text-sm sm:text-base text-amber-950 dark:text-amber-200 bg-amber-50/50 dark:bg-stone-900/50 flex justify-between items-center">
                  <span>${store.lang === 'en' ? faq.qEn : (store.lang === 'hi' ? faq.qHi : faq.qMr)}</span>
                  <i class="fa-solid fa-chevron-down text-xs transition transform ${store.openFaqIndex === idx ? 'rotate-180' : ''}"></i>
                </button>
                ${store.openFaqIndex === idx ? `
                  <div class="p-4 text-xs sm:text-sm text-stone-700 dark:text-stone-300 bg-white dark:bg-stone-800 border-t border-amber-100 dark:border-stone-700 leading-relaxed">
                    ${store.lang === 'en' ? faq.aEn : (store.lang === 'hi' ? faq.aHi : faq.aMr)}
                  </div>
                ` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderDisclaimer() {
    return `
      <section id="disclaimer" class="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-6">
        <div class="bg-amber-100/60 dark:bg-stone-900 rounded-3xl p-6 sm:p-8 border-2 border-amber-300 dark:border-stone-700 shadow-md space-y-4">
          <h3 class="text-xl font-bold text-amber-950 dark:text-amber-200 flex items-center gap-2">
            <i class="fa-solid fa-triangle-exclamation text-amber-600"></i> ${t('disclaimerTitle')}
          </h3>
          <ul class="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
            <li>${t('disclaimerText1')}</li>
            <li>${t('disclaimerText2')}</li>
            <li>${t('disclaimerText3')}</li>
          </ul>
          <div class="pt-2 text-xs font-bold text-amber-900 dark:text-amber-300">
            ${t('disclaimerReport')}
          </div>
        </div>
      </section>
    `;
  }

  function renderFooter() {
    return `
      <footer class="bg-amber-950 text-amber-200 pt-12 pb-8 px-4 sm:px-6 lg:px-8 border-t-4 border-amber-500">
        <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-amber-900/80">
          <div class="space-y-3">
            <div class="flex items-center gap-2 font-bold font-cinzel text-xl text-white">
              🚩 श्री मथुरा गिरी महाराज मठ संस्थान
            </div>
            <p class="text-xs text-amber-300/80 leading-relaxed">
              गोटेगाव ग्रामस्थ संचलित | १००% लोकवर्गणी निर्मित भव्य मठ संस्थान. सर्व भाविकांच्या शांती, भक्ती आणि आध्यात्मिक प्रगतीचे केंद्र.
            </p>
          </div>

          <div class="space-y-3">
            <h4 class="font-bold text-white text-sm uppercase tracking-wider">Quick Links</h4>
            <div class="grid grid-cols-2 gap-2 text-xs font-semibold">
              <a href="#history" onclick="window.storeNav('history')" class="hover:text-white transition">इतिहास व एकता</a>
              <a href="#gallery" onclick="window.storeNav('gallery')" class="hover:text-white transition">फोटो गॅलरी</a>
              <a href="#events" onclick="window.storeNav('events')" class="hover:text-white transition">सांस्कृतिक उत्सव</a>
              <a href="#transparency" onclick="window.storeNav('transparency')" class="hover:text-white transition">पारदर्शकता</a>
              <a href="#committee" onclick="window.storeNav('committee')" class="hover:text-white transition">समिती संपर्क</a>
              <a href="#map-feedback" onclick="window.storeNav('map-feedback')" class="hover:text-white transition">मॅप व अभिप्राय</a>
              <a href="#guide" onclick="window.storeNav('guide')" class="hover:text-white transition">वापर मार्गदर्शिका</a>
              <a href="#disclaimer" onclick="window.storeNav('disclaimer')" class="hover:text-white transition">अस्वीकरण</a>
            </div>
          </div>

          <div class="space-y-3">
            <h4 class="font-bold text-white text-sm uppercase tracking-wider">अधिकृत संपर्क</h4>
            <div class="space-y-1.5 text-xs text-amber-200">
              <p>📍 गोटेगाव, तालुका व जिल्हा - बीड, महाराष्ट्र ४३११२२</p>
              <p>📧 <a href="mailto:${OFFICIAL_EMAIL}" class="underline hover:text-white">${OFFICIAL_EMAIL}</a></p>
              <p>📞 <a href="tel:9552824661" class="hover:text-white">+91 9552824661 (ज्ञानेश्वर बोराडे महाराज)</a></p>
              <p>📞 <a href="tel:7020156078" class="hover:text-white">+91 7020156078 (रणजित मुळे महाराज)</a></p>
            </div>
          </div>
        </div>

        <div class="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-amber-400/80 gap-3">
          <div>${t('copyright')}</div>
          <div class="flex items-center gap-4">
            <a href="${GOOGLE_MAPS_URL}" target="_blank" rel="noopener noreferrer" class="hover:text-white">Google Maps</a>
            <a href="${GOOGLE_FORM_URL}" target="_blank" rel="noopener noreferrer" class="hover:text-white">Google Form</a>
          </div>
        </div>
      </footer>
    `;
  }

  function renderLightboxModal() {
    if (!store.lightboxImage) return '';
    const { imageUrl, title, desc } = store.lightboxImage;
    return `
      <div class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md transition-opacity duration-300" onclick="window.closeLightbox()">
        <div class="relative max-w-4xl w-full bg-stone-900 rounded-3xl overflow-hidden shadow-2xl border border-amber-500/30 text-white" onclick="event.stopPropagation()">
          <button onclick="window.closeLightbox()" class="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-orange-600 text-white font-bold flex items-center justify-center transition shadow-lg border border-stone-700" title="Close">
            <i class="fa-solid fa-xmark text-lg"></i>
          </button>
          <div class="max-h-[75vh] bg-black flex items-center justify-center overflow-hidden">
            <img src="${imageUrl}" alt="${title}" class="max-h-[75vh] w-auto object-contain mx-auto" />
          </div>
          <div class="p-6 bg-gradient-to-t from-stone-950 via-stone-900 to-stone-900 space-y-2 border-t border-stone-800">
            <h3 class="text-xl sm:text-2xl font-bold font-cinzel text-amber-300">
              ${title}
            </h3>
            <p class="text-sm text-stone-300 leading-relaxed">
              ${desc}
            </p>
          </div>
        </div>
      </div>
    `;
  }

  // Master Render Function
  function renderApp() {
    const root = document.getElementById('app');
    if (!root) return;

    root.innerHTML = `
      <div class="min-h-screen flex flex-col font-mukta bg-sandalwood-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 transition-colors">
        ${renderMarqueeBar()}
        ${renderHeader()}
        <main class="flex-grow">
          ${renderHero()}
          ${renderHistory()}
          ${renderGallery()}
          ${renderEvents()}
          ${renderTransparency()}
          ${renderCommittee()}
          ${renderMapAndFeedback()}
          ${renderUserGuide()}
          ${renderDisclaimer()}
        </main>
        ${renderFooter()}
        ${renderLightboxModal()}
      </div>
    `;
  }

  // Global Handlers
  window.setLang = function (lang) {
    store.setLang(lang);
  };

  window.toggleDark = function () {
    store.toggleDarkMode();
  };

  window.storeNav = function (sectionId) {
    store.setNav(sectionId);
  };

  window.setGalleryFilter = function (cat) {
    store.galleryFilter = cat;
    renderApp();
  };

  window.toggleFaq = function (idx) {
    store.openFaqIndex = store.openFaqIndex === idx ? null : idx;
    renderApp();
  };

  window.openLightbox = function (imageUrl, title, desc) {
    store.openLightbox(imageUrl, title, desc);
  };

  window.closeLightbox = function () {
    store.closeLightbox();
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && store.lightboxImage) {
      store.closeLightbox();
    }
  });

  // Initial Boot
  document.addEventListener('DOMContentLoaded', () => {
    renderApp();
  });

  // Fallback direct execution if DOM already loaded
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    renderApp();
  }
})();
