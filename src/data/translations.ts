export type Language = 'en' | 'te';

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.solutions': 'Solutions',
    'nav.projects': 'Projects',
    'nav.calculator': 'Calculator',
    'nav.process': 'Process',
    'nav.faqs': 'FAQs',
    'nav.about': 'About',
    'nav.insights': 'Insights',
    'nav.contact': 'Contact',
    'nav.getQuote': 'Get a Quote',

    // Hero Section
    'hero.eyebrow': 'INTELLIGENT SOLAR PLATFORM',
    'hero.titleLine1': 'SOLAR',
    'hero.titleLine2': 'INTELLIGENCE.',
    'hero.titleLine3': 'MAXIMUM SAVINGS.',
    'hero.subtitle': 'Engineered rooftop solar installations for commercial facilities & residential estates. Lower electricity bills by up to 85% with DISCOM net metering & ₹78,000 PM Surya Ghar subsidy.',
    'hero.ctaPrimary': 'Calculate Solar Savings',
    'hero.ctaSecondary': 'Request Smart Brief',

    // Metrics Bar
    'metrics.deployed': 'TOTAL INSTALLED CAPACITY',
    'metrics.annualKwh': 'ANNUAL CLEAN ENERGY',
    'metrics.discom': 'DISCOM APPROVAL RATE',
    'metrics.co2': 'VERIFIED CO₂ OFFSET',

    // Showcase Section
    'showcase.eyebrow': '03 — COMMERCIAL SOLAR INTELLIGENCE',
    'showcase.title': 'Engineering Excellence Engineered For Savings',
    'showcase.desc': 'Our solar power plants combine 3D LiDAR shade simulation, Tier-1 TOPCon panels, and smart remote telemetry.',

    // Projects Section
    'projects.eyebrow': '04 — RECENT INSTALLATION CASE STUDIES',
    'projects.title': 'Proven Field Performance Across Commercial & Residential Assets',
    'projects.viewDetails': 'View Case Study',

    // Calculator Section
    'calc.eyebrow': '05 — INSTANT SOLAR ROI CALCULATOR',
    'calc.title': 'Calculate Your Rooftop Solar Potential',
    'calc.monthlyBill': 'Monthly Electricity Bill (₹)',
    'calc.location': 'State / DISCOM Region',
    'calc.roofType': 'Roof Structural Type',
    'calc.roofArea': 'Usable Roof Area (sq ft)',
    'calc.kwRecommended': 'RECOMMENDED SYSTEM CAPACITY',
    'calc.annualGen': 'ESTIMATED ANNUAL GENERATION',
    'calc.annualSavings': 'ESTIMATED ANNUAL SAVINGS',
    'calc.payback': 'PROJECTED PAYBACK PERIOD',
    'calc.co2Offset': '25-YEAR CO₂ OFFSET',
    'calc.lifetimeSavings': '25-YEAR NET SAVINGS',

    // Subsidy Section
    'subsidy.eyebrow': 'CENTRAL GOVERNMENT SOLAR SUBSIDY SCHEME',
    'subsidy.title': 'PM Surya Ghar Subsidy Benefits',
    'subsidy.desc': 'Get up to ₹78,000 direct bank transfer (DBT) subsidy under the National Rooftop Solar Scheme. LEO Solar is an empanelled MNRE vendor.',
    'subsidy.residential': 'Residential Households',
    'subsidy.rwaghs': 'GHS / RWA Societies',
    'subsidy.claimCta': 'Claim Government Subsidy',

    // Benefits Section
    'benefits.eyebrow': '06 — SYSTEM BENEFITS',
    'benefits.title': 'Engineered Advantages For Business Infrastructure',
    'benefits.b1Title': 'Substantially Lower Operational Electricity Costs',
    'benefits.b1Desc': 'Lock in a predictable energy cost baseline for 25 years. Protect your business margins against annual utility DISCOM price hikes averaging 7-9% per year.',
    'benefits.b2Title': 'Energy Independence & Power Resilience',
    'benefits.b2Desc': 'Ensure zero production downtime during grid outages using integrated hybrid battery energy storage system (BESS) integration.',
    'benefits.b3Title': '40% Section 32AC Accelerated Tax Depreciation',
    'benefits.b3Desc': 'Commercial entities can claim 40% accelerated depreciation on solar power capex in Year 1, significantly reducing corporate tax liabilities.',
    'benefits.b4Title': 'ESG & Corporate Sustainability Compliance',
    'benefits.b4Desc': 'Substantially lower your Scope 2 carbon footprint and meet international RE100 / ESG sustainability compliance benchmarks.',

    // Process Section
    'process.eyebrow': '07 — 6-STEP TURNKEY EPC PROCESS',
    'process.title': 'From Initial Roof Audit To DISCOM Meter Grid Synchronization',

    // Components Section
    'specs.eyebrow': '08 — TIER-1 COMPONENT SPECIFICATIONS',
    'specs.title': 'Industrial Grade Solar Hardware Built For 25-Year Reliability',

    // Testimonial
    'testimonial.eyebrow': '09 — CLIENT FEEDBACK & SLA PERFORMANCE',
    'testimonial.quote': '"LEO Solar\'s zero-penetration Klip-Lok mounting on our 75,000 sq ft warehouse withstands coastal cyclone winds effortlessly. We recovered our capex investment in 3.1 years."',
    'testimonial.author': 'Rajesh K. Verma',
    'testimonial.role': 'Director, TransEast Logistics Pvt Ltd',
    'testimonial.savings': '₹42.5 Lakhs Verified Annual Savings',

    // Smart RFQ
    'rfq.title': 'Smart RFQ',
    'rfq.subtitle': 'smart request for quote',
    'rfq.desc': 'A guided questionnaire that gathers your facility scope, load requirement, and roof profile to generate a customized engineering brief.',

    // Solutions Page
    'solutions.bannerEyebrow': 'ENGINEERED SOLAR SOLUTIONS',
    'solutions.bannerTitle': 'Tailored Solar Infrastructure for Every Asset Class',
    'solutions.bannerDesc': 'From commercial factories to luxury residential estates and off-grid hybrid BESS systems, LEO Solar engineers Tier-1 installations built for 25-year reliability.',

    // Projects Page
    'projects.bannerEyebrow': 'COMMISIONED PROJECTS PORTFOLIO',
    'projects.bannerTitle': 'Proven Solar Deployments Across India',
    'projects.bannerDesc': 'Explore our portfolio of industrial warehouses, manufacturing facilities, commercial IT parks, and luxury residential estates.',

    // Process Page
    'process.bannerEyebrow': 'ENGINEERING LIFECYCLE',
    'process.bannerTitle': 'Our 6-Step EPC Execution Process',
    'process.bannerDesc': 'From 3D LiDAR shade auditing to DISCOM net-metering synchronization and 24/7 SCADA performance monitoring.',

    // About Page
    'about.bannerEyebrow': 'ABOUT LEO SOLAR',
    'about.bannerTitle': 'Pioneering Commercial & Estate Solar Engineering',
    'about.bannerDesc': 'ISO 9001:2015 certified & MNRE empanelled solar EPC partner delivering high-performance rooftop power plants across South India.',

    // Insights Page
    'insights.bannerEyebrow': 'SOLAR KNOWLEDGE & INSIGHTS',
    'insights.bannerTitle': 'Engineering Guides, Tariffs & Policy Updates',
    'insights.bannerDesc': 'Stay informed on DISCOM net-metering regulations, PM Surya Ghar subsidy updates, and 40% tax depreciation strategies.',

    // Contact Page
    'contact.bannerEyebrow': 'GET IN TOUCH',
    'contact.bannerTitle': 'Connect With Our Senior Solar Engineers',
    'contact.bannerDesc': 'Have a technical question about roof load capacity, DISCOM approvals, or financial IRR payback? Our engineering team responds within 4 hours.',
    'contact.formName': 'Full Name',
    'contact.formEmail': 'Email Address',
    'contact.formPhone': 'Phone Number',
    'contact.formMessage': 'Facility Details & Inquiry',
    'contact.formSubmit': 'Submit Inquiry',

    // Final CTA Card
    'finalCta.title': 'YOUR ROOF COULD BE WORKING FOR YOU.',
    'finalCta.desc': 'Get an official engineering proposal including 3D shadow analysis, component specifications, DISCOM clearance roadmap, and guaranteed financial IRR calculations.',

    // General CTAs
    'cta.freeAssessment': 'Get Free Solar Assessment',
    'cta.askEngineers': 'Ask Our Engineers',

    // Footer
    'footer.description': 'ISO 9001:2015 & MNRE empanelled solar EPC engineering partner. Delivering Tier-1 commercial & residential rooftop power plants with 25-year performance warranties.',
    'footer.quickLinks': 'Quick Links',
    'footer.solutionsHeader': 'Solar Solutions',
    'footer.contactHeader': 'Engineering Office',
    'footer.address': 'Hyderabad, Telangana, India',
    'footer.rights': 'All rights reserved.',
    'footer.iso': 'ISO 9001:2015 & MNRE Empanelled Solar Engineering Provider.'
  },
  te: {
    // Navigation
    'nav.home': 'హోమ్',
    'nav.solutions': 'పరిష్కారాలు',
    'nav.projects': 'ప్రాజెక్ట్‌లు',
    'nav.calculator': 'క్యాలిక్యులేటర్',
    'nav.process': 'ప్రక్రియ',
    'nav.faqs': 'ప్రశ్నోత్తరాలు (FAQs)',
    'nav.about': 'మా గురించి',
    'nav.insights': 'విశ్లేషణలు',
    'nav.contact': 'సౌలభ్యం',
    'nav.getQuote': 'కోట్ పొందండి',

    // Hero Section
    'hero.eyebrow': 'ఇంటెల్లిజెంట్ సోలార్ ప్లాట్‌ఫారమ్',
    'hero.titleLine1': 'సోలార్',
    'hero.titleLine2': 'మేధస్సు.',
    'hero.titleLine3': 'గరిష్ట పొదుపు.',
    'hero.subtitle': 'వాణిజ్య భవనాలు మరియు నివాస సముదాయాల కోసం ఇంజనీరింగ్ సోలార్ సిస్టమ్స్. DISCOM నెట్ మీటరింగ్ మరియు ₹78,000 PM సూర్య ఘర్ సబ్సిడీతో 85% వరకు కరెంట్ బిల్లును తగ్గించుకోండి.',
    'hero.ctaPrimary': 'సోలార్ పొదుపు లెక్కించండి',
    'hero.ctaSecondary': 'స్మార్ట్ కోట్ అభ్యర్థించండి',

    // Metrics Bar
    'metrics.deployed': 'మొత్తం ఏర్పాటు చేసిన సామర్థ్యం',
    'metrics.annualKwh': 'వార్షిక క్లీన్ ఎనర్జీ ఉత్పత్తులు',
    'metrics.discom': 'DISCOM అనుమతుల విజయం',
    'metrics.co2': 'ధృవీకరించబడిన CO₂ తగ్గింపు',

    // Showcase Section
    'showcase.eyebrow': '03 — వాణిజ్య సోలార్ సాంకేతికత',
    'showcase.title': 'పొదుపు కోసం రూపొందించబడిన ఇంజనీరింగ్ ప్రతిభ',
    'showcase.desc': 'మా సోలార్ పవర్ ప్లాంట్లు 3D లిడార్ డ్రోన్ షేడ్ విశ్లేషణ, Tier-1 TOPCon ప్యానెల్లు మరియు స్మార్ట్ రిమోట్ మానిటరింగ్‌ను కలిగి ఉంటాయి.',

    // Projects Section
    'projects.eyebrow': '04 — ఇటీవల చేపట్టిన ప్రాజెక్ట్‌ల అధ్యయనం',
    'projects.title': 'వాణిజ్య మరియు నివాస ప్రాంతాల్లో నిరూపించబడిన పనితీరు',
    'projects.viewDetails': 'కేస్ స్టడీ చూడండి',

    // Calculator Section
    'calc.eyebrow': '05 — తక్షణ సోలార్ పొదుపు క్యాలిక్యులేటర్',
    'calc.title': 'మీ రూఫ్‌టాప్ సోలార్ సామర్థ్యాన్ని లెక్కించండి',
    'calc.monthlyBill': 'నెలకు వచ్చే కరెంట్ బిల్లు (₹)',
    'calc.location': 'రాష్ట్రం / DISCOM ప్రాంతం',
    'calc.roofType': 'రూఫ్ ప్లాంట్ నిర్మాణం',
    'calc.roofArea': 'అందుబాటులో ఉన్న రూఫ్ విస్తీర్ణం (చ.అ)',
    'calc.kwRecommended': 'సిఫార్సు చేయబడిన ప్లాంట్ సామర్థ్యం',
    'calc.annualGen': 'అంచనా వేసిన వార్షిక ఉత్పత్తి',
    'calc.annualSavings': 'అంచనా వేసిన వార్షిక పొదుపు',
    'calc.payback': 'పెట్టుబడి తిరిగి వచ్చే కాలం',
    'calc.co2Offset': '25 సంవత్సరాల CO₂ తగ్గింపు',
    'calc.lifetimeSavings': '25 సంవత్సరాల నికర పొదుపు',

    // Subsidy Section
    'subsidy.eyebrow': 'కేంద్ర ప్రభుత్వ సోలార్ సబ్సిడీ పథకం',
    'subsidy.title': 'PM సూర్య ఘర్ సబ్సిడీ ప్రయోజనాలు',
    'subsidy.desc': 'నేషనల్ రూఫ్‌టాప్ సోలార్ పథకం కింద ₹78,000 వరకు నేరుగా బ్యాంక్ ఖాతాలో (DBT) సబ్సిడీ పొందండి. LEO Solar ఒక ఆమోదించబడిన MNRE వెండర్.',
    'subsidy.residential': 'నివాస గృహాలు',
    'subsidy.rwaghs': 'GHS / RWA సొసైటీలు',
    'subsidy.claimCta': 'ప్రభుత్వ సబ్సిడీని పొందండి',

    // Benefits Section
    'benefits.eyebrow': '06 — ప్లాంట్ ప్రయోజనాలు',
    'benefits.title': 'వ్యాపార మౌలిక సదుపాయాల కోసం ఇంజనీరింగ్ ప్రయోజనాలు',
    'benefits.b1Title': 'కరెంట్ ఆపరేషనల్ ఖర్చులలో భారీ తగ్గింపు',
    'benefits.b1Desc': '25 సంవత్సరాల పాటు స్ స్థిరమైన విద్యుత్ వ్యయాన్ని పొందండి. డిస్కమ్ వార్షిక 7-9% ధరల పెంపు నుండి మీ వ్యాపారాన్ని కాపాడుకోండి.',
    'benefits.b2Title': 'స్వయం సమృద్ధి & విద్యుత్ నిరంతర సరఫరా',
    'benefits.b2Desc': 'గ్రిడ్ పవర్ కట్ సమయంలో బ్యాటరీ ఎనర్జీ స్టోరేజ్ సిస్టమ్ (BESS) ద్వారా నిరంతర విద్యుత్ పొంది ఉత్పత్తి నష్టాన్ని అరికట్టండి.',
    'benefits.b3Title': '40% సెక్షన్ 32AC యాక్సిలరేటెడ్ టాక్స్ డిప్రిసియేషన్',
    'benefits.b3Desc': 'వాణిజ్య సంస్థలు మొదటి సంవత్సరంలోనే 40% పన్ను మినహాయింపు పొంది కార్పొరేట్ టాక్స్ భారాన్ని గణనీయంగా తగ్గించుకోవచ్చు.',
    'benefits.b4Title': 'ESG & పర్యావరణ పరిరక్షణ నిబంధనల పాటింపు',
    'benefits.b4Desc': 'కార్బన్ ఉద్గారాలను తగ్గించి అంతర్జాతీయ RE100 / ESG సస్టైనబిలిటీ ప్రమాణాలను అందుకోండి.',

    // Process Section
    'process.eyebrow': '07 — 6-దశల EPC ఇంజనీరింగ్ ప్రక్రియ',
    'process.title': 'రూఫ్ సర్వే నుండి గ్రిడ్ సింక్రనైజేషన్ మరియు మీటరింగ్ వరకు',

    // Components Section
    'specs.eyebrow': '08 — TIER-1 పరికరాల స్పెసిఫికేషన్లు',
    'specs.title': '25 సంవత్సరాల సుదీర్ఘ మన్నిక కలిగిన ఇండస్ట్రియల్ సోలార్ హార్డ్‌వేర్',

    // Testimonial
    'testimonial.eyebrow': '09 — క్లయింట్ అభిప్రాయం & పనితీరు ధృవీకరణ',
    'testimonial.quote': '"LEO Solar సంస్థ అమర్చిన Klip-Lok మౌంటింగ్ మా 75,000 చ.అడుగుల గిడ్డంగిపై సముద్రతీర ఈదురుగాలులను సైతం తట్టుకుంది. 3.1 సంవత్సరాలలో మా పెట్టుబడి తిరిగి వచ్చింది."',
    'testimonial.author': 'రాజేష్ K. వర్మ',
    'testimonial.role': 'డైరెక్టర్, ట్రాన్స్‌ఈస్ట్ లాజిస్టిక్స్ ప్రైవేట్ లిమిటెడ్',
    'testimonial.savings': '₹42.5 లక్షల ధృవీకరించబడిన వార్షిక పొదుపు',

    // Smart RFQ
    'rfq.title': 'స్మార్ట్ RFQ',
    'rfq.subtitle': 'స్మార్ట్ రిక్వెస్ట్ ఫర్ కోట్',
    'rfq.desc': 'మీ భవనం పరిమాణం, విద్యుత్ అవసరం మరియు రూఫ్ ప్రొఫైల్‌ ఆధారంగా అనుకూలీకరించిన ఇంజనీరింగ్ ప్రతిపాదనను పొందే 6-దశల ప్రశ్నాపత్రం.',

    // Solutions Page
    'solutions.bannerEyebrow': 'ఇంజనీరింగ్ సోలార్ పరిష్కారాలు',
    'solutions.bannerTitle': 'ప్రతి రకం ఆస్తికి ప్రత్యేకమైన సోలార్ మౌలిక సదుపాయాలు',
    'solutions.bannerDesc': 'వాణిజ్య కర్మాగారాల నుండి విలాసవంతమైన నివాస గృహాలు మరియు హైబ్రిడ్ BESS సిస్టమ్‌ల వరకు, LEO Solar 25 ఏళ్ల మన్నికను అందిస్తుంది.',

    // Projects Page
    'projects.bannerEyebrow': 'విజయవంతంగా పూర్తి చేసిన ప్రాజెక్ట్‌లు',
    'projects.bannerTitle': 'భారతదేశమంతటా నిరూపితమైన సోలార్ ప్లాంట్లు',
    'projects.bannerDesc': 'మా పారిశ్రామిక వేర్‌హౌస్‌లు, తయారీ యూనిట్‌లు, ఐటీ పార్క్‌లు మరియు నివాస ప్రాజెక్ట్‌ల పోర్ట్‌ఫోలియోను పరిశీలించండి.',

    // Process Page
    'process.bannerEyebrow': 'ఇంజనీరింగ్ జీవన చక్రం',
    'process.bannerTitle': 'మా 6-దశల EPC అమలు ప్రక్రియ',
    'process.bannerDesc': '3D డ్రోన్ సర్వే నుండి DISCOM నెట్ మీటరింగ్ మరియు 24/7 లైవ్ మానిటరింగ్ వరకు ప్రణాళికాబద్ధమైన నిర్వహణ.',

    // About Page
    'about.bannerEyebrow': 'LEO SOLAR గురించి',
    'about.bannerTitle': 'వాణిజ్య మరియు నివాస సోలార్ ఇంజనీరింగ్‌లో అగ్రగామి',
    'about.bannerDesc': 'దక్షిణ భారతదేశంలో అత్యుత్తమ ప్రదర్శన కనబరిచే రూఫ్‌టాప్ సోలార్ పవర్ ప్లాంట్‌లను అందిస్తున్న ISO 9001:2015 & MNRE గుర్తింపు పొందిన సంస్థ.',

    // Insights Page
    'insights.bannerEyebrow': 'సోలార్ విజ్ఞానం & విశ్లేషణలు',
    'insights.bannerTitle': 'ఇంజనీరింగ్ మార్గదర్శకాలు, డిస్కమ్ నిబంధనలు & సబ్సిడీ వార్తలు',
    'insights.bannerDesc': 'DISCOM నెట్ మీటరింగ్ నిబంధనలు, PM సూర్య ఘర్ సబ్సిడీ అప్‌డేట్‌లు మరియు 40% పన్ను మినహాయింపు వ్యూహాలపై అవగాహన పొందండి.',

    // Contact Page
    'contact.bannerEyebrow': 'మమ్మల్ని సంప్రదించండి',
    'contact.bannerTitle': 'మా సీనియర్ సోలార్ ఇంజనీర్లతో మాట్లాడండి',
    'contact.bannerDesc': 'రూఫ్ లోడ్ సామర్థ్యం, డిస్కమ్ అనుమతులు లేదా ఆర్థిక పొదుపుపై ఏవైనా సందేహాలు ఉన్నాయా? మా ఇంజనీరింగ్ బృందం 4 గంటల్లో స్పందిస్తుంది.',
    'contact.formName': 'పూర్తి పేరు',
    'contact.formEmail': 'ఈమెయిల్ చిరునామా',
    'contact.formPhone': 'ఫోన్ నంబర్',
    'contact.formMessage': 'భవనం వివరాలు & సందేహాలు',
    'contact.formSubmit': 'వివరాలు పంపండి',

    // Final CTA Card
    'finalCta.title': 'మీ రూఫ్‌టాప్ నుండి ఆదాయం పొందే అవకాశం.',
    'finalCta.desc': '3D షేడింగ్ విశ్లేషణ, సాంకేతిక స్పెసిఫికేషన్లు, DISCOM క్లియరెన్స్ ప్లాన్ మరియు గ్యారెంటీడ్ ఆర్థిక IRR లెక్కింపుతో అధికారిక ఇంజనీరింగ్ ప్రతిపాదన పొందండి.',

    // General CTAs
    'cta.freeAssessment': 'ఉచిత సోలార్ సర్వే పొందండి',
    'cta.askEngineers': 'మా ఇంజనీర్లను సంప్రదించండి',

    // Footer
    'footer.description': 'ISO 9001:2015 & MNRE ఆమోదిత సోలార్ EPC ఇంజనీరింగ్ భాగస్వామి. 25 సంవత్సరాల పవర్ గ్యారెంటీతో వాణిజ్య మరియు నివాస సోలార్ పవర్ ప్లాంట్లను అందిస్తున్నాం.',
    'footer.quickLinks': 'త్వరిత లింక్‌లు',
    'footer.solutionsHeader': 'సోలార్ పరిష్కారాలు',
    'footer.contactHeader': 'ఇంజనీరింగ్ కార్యాలయం',
    'footer.address': 'హైదరాబాద్, తెలంగాణ, భారతదేశం',
    'footer.rights': 'సర్వ హక్కులూ ప్రత్యేకించబడ్డాయి.',
    'footer.iso': 'ISO 9001:2015 & MNRE ఆమోదిత సోలార్ ఇంజనీరింగ్ సంస్థ.'
  }
};
