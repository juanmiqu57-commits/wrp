"use client";

import { useState, useEffect } from "react";

const translations = {
  en: {
    heroTitle: "Solar Energy Solutions for Tomorrow",
    heroSubtitle: "Leading the transition to sustainable energy with innovative photovoltaic systems",
    moreInfo: "More Information",
    contactUs: "Contact Us",
    companyProfile: "Company Profile",
    profileText: "We are a leading company in photovoltaic solutions, dedicated to providing sustainable energy for a greener future.",
    languages: "Languages",
    navHome: "Home",
    navAbout: "About Us",
    navVideo: "Video",
    navFeatures: "Features",
    navServices: "Services",
    navOffers: "Offers",
    navBenefits: "Benefits",
    navProjects: "Projects",
    navPlanning: "Planning",
    navSolutions: "Solutions",
    navAdvisory: "Advisory",
    navFinance: "Finance",
    navResources: "Resources",
    navFAQ: "FAQ",
    navBrands: "Brands",
    navHR: "Human Resources",
    navDepartments: "Departments",
    navTestimonials: "Testimonials",
    navFooter: "Footer",
    navLegal: "Legal",
    about: "About Us",
    aboutDesc: "Solutions, maintenance, repairs, analysis and assembly of photovoltaic systems",
    video: "Video Player",
    videoDesc: "Watch our presentations and tutorials",
    features: "Company Features",
    featuresDesc: "Discover what makes us different",
    services: "Services",
    servicesDesc: "Our comprehensive service offerings",
    offers: "Special Offers",
    offersDesc: "Exclusive photovoltaic system packages",
    benefits: "Benefits",
    benefitsDesc: "Why choose our solutions",
    projects: "Projects",
    projectsDesc: "Our ongoing photovoltaic projects",
    planning: "Planning",
    planningDesc: "Our organizational protocol phases",
    solutions: "Solutions",
    solutionsDesc: "Tailored photovoltaic solutions",
    advisory: "Consulting",
    advisoryDesc: "Expert advisory services",
    finance: "Finance",
    financeDesc: "Investment and financial planning",
    resources: "Resources",
    resourcesDesc: "Documents, guides and more",
    faq: "FAQ",
    faqDesc: "Frequently asked questions",
    brands: "Brands",
    brandsDesc: "Our partner manufacturers",
    hr: "Human Resources",
    hrDesc: "Our team and organization",
    departments: "Departments",
    departmentsDesc: "Our company structure",
    testimonials: "Testimonials",
    testimonialsDesc: "What our clients say",
    footer: "Footer",
    legal: "Legal",
    legalDesc: "Copyright and data protection",
    schedule: "Schedule",
    mondayFriday: "Monday - Friday",
    saturday: "Saturday",
    sunday: "Sunday",
    holidays: "Holidays",
    closed: "Closed",
  },
  de: {
    heroTitle: "Solarenergie-Lösungen für Morgen",
    heroSubtitle: "Führend im Übergang zu nachhaltiger Energie mit innovativen Photovoltaiksystemen",
    moreInfo: "Weitere Informationen",
    contactUs: "Kontaktieren Sie uns",
    companyProfile: "Unternehmensprofil",
    profileText: "Wir sind ein führendes Unternehmen für Photovoltaik-Lösungen, das sich für eine grünere Zukunft einsetzt.",
    languages: "Sprachen",
    navHome: "Startseite",
    navAbout: "Über uns",
    navVideo: "Video",
    navFeatures: "Merkmale",
    navServices: "Dienstleistungen",
    navOffers: "Angebote",
    navBenefits: "Vorteile",
    navProjects: "Projekte",
    navPlanning: "Planung",
    navSolutions: "Lösungen",
    navAdvisory: "Beratung",
    navFinance: "Finanzen",
    navResources: "Ressourcen",
    navFAQ: "FAQ",
    navBrands: "Marken",
    navHR: "Personalwesen",
    navDepartments: "Abteilungen",
    navTestimonials: "Referenzen",
    navFooter: "Fußzeile",
    navLegal: "Rechtliches",
    about: "Über uns",
    aboutDesc: "Lösungen, Wartung, Reparaturen, Analysen und Montage von Photovoltaikanlagen",
    video: "Videoplayer",
    videoDesc: "Sehen Sie unsere Präsentationen und Tutorials",
    features: "Unternehmensmerkmale",
    featuresDesc: "Entdecken Sie, was uns auszeichnet",
    services: "Dienstleistungen",
    servicesDesc: "Umfassende Serviceangebote",
    offers: "Spezialangebote",
    offersDesc: "Exklusive Photovoltaik-Systempakete",
    benefits: "Vorteile",
    benefitsDesc: "Warum unsere Lösungen wählen",
    projects: "Projekte",
    projectsDesc: "Unsere laufenden Photovoltaikprojekte",
    planning: "Planung",
    planningDesc: "Unsere Organisationsprotokollphasen",
    solutions: "Lösungen",
    solutionsDesc: "Maßgeschneiderte Photovoltaiklösungen",
    advisory: "Beratung",
    advisoryDesc: "Expertendienstleistungen",
    finance: "Finanzen",
    financeDesc: "Investitions- und Finanzplanung",
    resources: "Ressourcen",
    resourcesDesc: "Dokumente, Anleitungen und mehr",
    faq: "FAQ",
    faqDesc: "Häufig gestellte Fragen",
    brands: "Marken",
    brandsDesc: "Unsere Partnerhersteller",
    hr: "Personalwesen",
    hrDesc: "Unser Team und Organisation",
    departments: "Abteilungen",
    departmentsDesc: "Unsere Unternehmensstruktur",
    testimonials: "Referenzen",
    testimonialsDesc: "Was unsere Kunden sagen",
    footer: "Fußzeile",
    legal: "Rechtliches",
    legalDesc: "Copyright und Datenschutz",
    schedule: "Öffnungszeiten",
    mondayFriday: "Montag - Freitag",
    saturday: "Samstag",
    sunday: "Sonntag",
    holidays: "Feiertage",
    closed: "Geschlossen",
  },
  es: {
    heroTitle: "Soluciones de Energía Solar para el Mañana",
    heroSubtitle: "Liderando la transición hacia la energía sostenible con sistemas fotovoltaicos innovadores",
    moreInfo: "Más Información",
    contactUs: "Contáctanos",
    companyProfile: "Perfil de la Empresa",
    profileText: "Somos una empresa líder en soluciones fotovoltaicas, dedicados a proporcionar energía sostenible para un futuro más verde.",
    languages: "Idiomas",
    navHome: "Inicio",
    navAbout: "Sobre Nosotros",
    navVideo: "Video",
    navFeatures: "Características",
    navServices: "Servicios",
    navOffers: "Ofertas",
    navBenefits: "Beneficios",
    navProjects: "Proyectos",
    navPlanning: "Planificación",
    navSolutions: "Soluciones",
    navAdvisory: "Asesorías",
    navFinance: "Finanzas",
    navResources: "Recursos",
    navFAQ: "FAQ",
    navBrands: "Marcas",
    navHR: "Recursos Humanos",
    navDepartments: "Departamentos",
    navTestimonials: "Testimonios",
    navFooter: "Pie de Página",
    navLegal: "Legal",
    about: "Sobre Nosotros",
    aboutDesc: "Soluciones, mantenimiento, reparaciones, análisis y montajes de sistemas fotovoltaicos",
    video: "Reproductor de Video",
    videoDesc: "Ver nuestras presentaciones y tutoriales",
    features: "Características de la Empresa",
    featuresDesc: "Descubre qué nos hace diferentes",
    services: "Servicios",
    servicesDesc: "Nuestra oferta completa de servicios",
    offers: "Ofertas Especiales",
    offersDesc: "Paquetes exclusivos de sistemas fotovoltaicos",
    benefits: "Beneficios",
    benefitsDesc: "Por qué elegir nuestras soluciones",
    projects: "Proyectos",
    projectsDesc: "Nuestros proyectos fotovoltaicos en curso",
    planning: "Planificación",
    planningDesc: "Fases de nuestro protocolo de organización",
    solutions: "Soluciones",
    solutionsDesc: "Soluciones fotovoltaicas personalizadas",
    advisory: "Consultas",
    advisoryDesc: "Servicios de asesoramiento experto",
    finance: "Finanzas",
    financeDesc: "Inversión y planificación financiera",
    resources: "Recursos",
    resourcesDesc: "Documentos, guías y más",
    faq: "Preguntas Frecuentes",
    faqDesc: "Preguntas frecuentes respondidas",
    brands: "Marcas",
    brandsDesc: "Nuestros fabricantes asociados",
    hr: "Recursos Humanos",
    hrDesc: "Nuestro equipo y organización",
    departments: "Departamentos",
    departmentsDesc: "Nuestra estructura empresarial",
    testimonials: "Testimonios",
    testimonialsDesc: "Lo que dicen nuestros clientes",
    footer: "Pie de Página",
    legal: "Legal",
    legalDesc: "Derechos de autor y protección de datos",
    schedule: "Horario",
    mondayFriday: "Lunes - Viernes",
    saturday: "Sábado",
    sunday: "Domingo",
    holidays: "Festivos",
    closed: "Cerrado",
  },
  fr: {
    heroTitle: "Solutions Énergie Solaire pour Demain",
    heroSubtitle: "Leader de la transition vers une énergie durable avec des systèmes photovoltaïques innovants",
    moreInfo: "Plus d'informations",
    contactUs: "Contactez-nous",
    companyProfile: "Profil de l'Entreprise",
    profileText: "Nous sommes une entreprise leader dans les solutions photovoltaïques, dédiés à fournir une énergie durable pour un avenir plus vert.",
    languages: "Langues",
    navHome: "Accueil",
    navAbout: "À propos",
    navVideo: "Vidéo",
    navFeatures: "Caractéristiques",
    navServices: "Services",
    navOffers: "Offres",
    navBenefits: "Avantages",
    navProjects: "Projets",
    navPlanning: "Planification",
    navSolutions: "Solutions",
    navAdvisory: "Conseil",
    navFinance: "Finances",
    navResources: "Ressources",
    navFAQ: "FAQ",
    navBrands: "Marques",
    navHR: "Ressources Humaines",
    navDepartments: "Départements",
    navTestimonials: "Témoignages",
    navFooter: "Pied de page",
    navLegal: "Légal",
    about: "À propos de nous",
    aboutDesc: "Solutions, maintenance, réparations, analyse et montage de systèmes photovoltaïques",
    video: "Lecteur Vidéo",
    videoDesc: "Regardez nos présentations et tutoriels",
    features: "Caractéristiques de l'Entreprise",
    featuresDesc: "Découvrez ce qui nous distingue",
    services: "Services",
    servicesDesc: "Nos offres de services complètes",
    offers: "Offres Spéciales",
    offersDesc: "Paquets de systèmes photovoltaïques exclusifs",
    benefits: "Avantages",
    benefitsDesc: "Pourquoi choisir nos solutions",
    projects: "Projets",
    projectsDesc: "Nos projets photovoltaïques en cours",
    planning: "Planification",
    planningDesc: "Phases de notre protocole d'organisation",
    solutions: "Solutions",
    solutionsDesc: "Solutions photovoltaïques sur mesure",
    advisory: "Conseil",
    advisoryDesc: "Services de conseil d'experts",
    finance: "Finances",
    financeDesc: "Investissement et planification financière",
    resources: "Ressources",
    resourcesDesc: "Documents, guides et plus",
    faq: "FAQ",
    faqDesc: "Questions fréquemment posées",
    brands: "Marques",
    brandsDesc: "Nos fabricants partenaires",
    hr: "Ressources Humaines",
    hrDesc: "Notre équipe et organisation",
    departments: "Départements",
    departmentsDesc: "Notre structure d'entreprise",
    testimonials: "Témoignages",
    testimonialsDesc: "Ce que disent nos clients",
    footer: "Pied de page",
    legal: "Légal",
    legalDesc: "Droits d'auteur et protection des données",
    schedule: "Horaire",
    mondayFriday: "Lundi - Vendredi",
    saturday: "Samedi",
    sunday: "Dimanche",
    holidays: "Jours fériés",
    closed: "Fermé",
  },
  ro: {
    heroTitle: "Soluții de Energie Solară pentru Mâine",
    heroSubtitle: "Conducem tranziția către energia sustenabilă cu sisteme fotovoltaice inovatoare",
    moreInfo: "Mai Multe Informații",
    contactUs: "Contactați-ne",
    companyProfile: "Profilul Companiei",
    profileText: "Suntem o companie lider în soluții fotovoltaice, dedicați furnizării de energie sustenabilă pentru un viitor mai verde.",
    languages: "Limbi",
    navHome: "Acasă",
    navAbout: "Despre Noi",
    navVideo: "Video",
    navFeatures: "Caracteristici",
    navServices: "Servicii",
    navOffers: "Oferte",
    navBenefits: "Beneficii",
    navProjects: "Proiecte",
    navPlanning: "Planificare",
    navSolutions: "Soluții",
    navAdvisory: "Consultanță",
    navFinance: "Finanțe",
    navResources: "Resurse",
    navFAQ: "Întrebări Frecvente",
    navBrands: "Mărci",
    navHR: "Resurse Umane",
    navDepartments: "Departamente",
    navTestimonials: "Testimoniale",
    navFooter: "Subsol",
    navLegal: "Legal",
    about: "Despre Noi",
    aboutDesc: "Soluții, întreținere, reparații, analiză și montaj de sisteme fotovoltaice",
    video: "Player Video",
    videoDesc: "Vizionați prezentările și tutorialele noastre",
    features: "Caracteristicile Companiei",
    featuresDesc: "Descoperă ce ne diferențiază",
    services: "Servicii",
    servicesDesc: "Ofertele noastre complete de servicii",
    offers: "Oferte Speciale",
    offersDesc: "Pachete exclusive de sisteme fotovoltaice",
    benefits: "Beneficii",
    benefitsDesc: "De ce să alegi soluțiile noastre",
    projects: "Proiecte",
    projectsDesc: "Proiectele noastre fotovoltaice în desfășurare",
    planning: "Planificare",
    planningDesc: "Fazele protocolului nostru de organizare",
    solutions: "Soluții",
    solutionsDesc: "Soluții fotovoltaice personalizate",
    advisory: "Consultanță",
    advisoryDesc: "Servicii de consultanță de specialitate",
    finance: "Finanțe",
    financeDesc: "Investiții și planificare financiară",
    resources: "Resurse",
    resourcesDesc: "Documente, ghiduri și multe altele",
    faq: "Întrebări Frecvente",
    faqDesc: "Răspunsuri la întrebări frecvente",
    brands: "Mărci",
    brandsDesc: "Partenerii noștri producători",
    hr: "Resurse Umane",
    hrDesc: "Echipa și organizarea noastră",
    departments: "Departamente",
    departmentsDesc: "Structura noastră corporativă",
    testimonials: "Testimoniale",
    testimonialsDesc: "Ce spun clienții noștri",
    footer: "Subsol",
    legal: "Legal",
    legalDesc: "Drepturi de autor și protecția datelor",
    schedule: "Program",
    mondayFriday: "Luni - Vineri",
    saturday: "Sâmbătă",
    sunday: "Duminică",
    holidays: "Sărbători",
    closed: "Închis",
  },
  cz: {
    heroTitle: "Solární Energetická Řešení pro Zítřek",
    heroSubtitle: "Vedeme přechod k udržitelné energii s inovativními fotovoltaickými systémy",
    moreInfo: "Více Informací",
    contactUs: "Kontaktujte Nás",
    companyProfile: "Profil Společnosti",
    profileText: "Jsme vedoucí společnost v oblasti fotovoltaických řešení, poskytující udržitelnou energii pro zelenější budoucnost.",
    languages: "Jazyky",
    navHome: "Domů",
    navAbout: "O Nás",
    navVideo: "Video",
    navFeatures: "Vlastnosti",
    navServices: "Služby",
    navOffers: "Nabídky",
    navBenefits: "Výhody",
    navProjects: "Projekty",
    navPlanning: "Plánování",
    navSolutions: "Řešení",
    navAdvisory: "Poradenství",
    navFinance: "Finance",
    navResources: "Zdroje",
    navFAQ: "FAQ",
    navBrands: "Značky",
    navHR: "Lidské Zdroje",
    navDepartments: "Oddělení",
    navTestimonials: "Reference",
    navFooter: "Zápatí",
    navLegal: "Právní",
    about: "O Nás",
    aboutDesc: "Řešení, údržba, opravy, analýzy a montáže fotovoltaických systémů",
    video: "Video Přehrávač",
    videoDesc: "Sledujte naše prezentace a tutoriály",
    features: "Vlastnosti Společnosti",
    featuresDesc: "Objevte, co nás odlišuje",
    services: "Služby",
    servicesDesc: "Naše kompletní nabídky služeb",
    offers: "Speciální Nabídky",
    offersDesc: "Exkluzivní balíčky fotovoltaických systémů",
    benefits: "Výhody",
    benefitsDesc: "Proč si vybrat naše řešení",
    projects: "Projekty",
    projectsDesc: "Naše probíhající fotovoltaické projekty",
    planning: "Plánování",
    planningDesc: "Fáze našeho organizačního protokolu",
    solutions: "Řešení",
    solutionsDesc: "Na míru fotovoltaická řešení",
    advisory: "Poradenství",
    advisoryDesc: "Expertní poradenské služby",
    finance: "Finance",
    financeDesc: "Investice a finanční plánování",
    resources: "Zdroje",
    resourcesDesc: "Dokumenty, příručky a další",
    faq: "Často Kladené Otázky",
    faqDesc: "Odpovědi na časté dotazy",
    brands: "Značky",
    brandsDesc: "Naši partnerské výrobci",
    hr: "Lidské Zdroje",
    hrDesc: "Náš tým a organizace",
    departments: "Oddělení",
    departmentsDesc: "Naše firemní struktura",
    testimonials: "Reference",
    testimonialsDesc: "Co říkají naši klienti",
    footer: "Zápatí",
    legal: "Právní",
    legalDesc: "Autorská práva a ochrana dat",
    schedule: "Otevírací Doba",
    mondayFriday: "Pondělí - Pátek",
    saturday: "Sobota",
    sunday: "Neděle",
    holidays: "Svátky",
    closed: "Zavřeno",
  },
};

const icons = [
  { name: "Home", icon: "⌂" },
  { name: "About", icon: "⌘" },
  { name: "Video", icon: "▶" },
  { name: "Features", icon: "✦" },
  { name: "Services", icon: "⚙" },
  { name: "Offers", icon: "◈" },
  { name: "Benefits", icon: "✧" },
  { name: "Projects", icon: "▣" },
  { name: "Planning", icon: "▤" },
  { name: "Solutions", icon: "◉" },
  { name: "Advisory", icon: "◎" },
  { name: "Finance", icon: "◐" },
  { name: "Resources", icon: "▦" },
  { name: "FAQ", icon: "◈" },
  { name: "Brands", icon: "▧" },
  { name: "HR", icon: "▩" },
  { name: "Departments", icon: "▨" },
  { name: "Testimonials", icon: "★" },
  { name: "Footer", icon: "▬" },
  { name: "Legal", icon: "⚖" },
];

const heroIcons = [
  { icon: "☀", text: "Solar Power" },
  { icon: "⚡", text: "Energy Storage" },
  { icon: "⎔", text: "Grid Connection" },
  { icon: "▦", text: "Monitoring" },
  { icon: "⛏", text: "Installation" },
  { icon: "⛓", text: "Security" },
  { icon: "♻", text: "Eco Friendly" },
  { icon: "◆", text: "Premium Quality" },
];

const rightCards = [
  { icon: "☀", title: "Clean Energy", desc: "100% renewable solar power" },
  { icon: "♥", title: "Eco Friendly", desc: "Zero emissions technology" },
  { icon: "◈", title: "Cost Savings", desc: "Reduce electricity bills" },
  { icon: "▲", title: "High Efficiency", desc: "Up to 22% panel efficiency" },
  { icon: "◈", title: "Long Warranty", desc: "25-year performance guarantee" },
  { icon: "✦", title: "Global Impact", desc: "Sustainable future for all" },
  { icon: "⚙", title: "Professional Setup", desc: "Expert installation team" },
  { icon: "▣", title: "Smart Monitoring", desc: "Real-time app tracking" },
  { icon: "⌂", title: "Residential & Commercial", desc: "Solutions for all needs" },
];

const aboutTabs = [
  { icon: "⚡", title: "Solutions", desc: "Custom photovoltaic systems for residential and commercial needs" },
  { icon: "⛏", title: "Maintenance", desc: "Regular maintenance services to ensure optimal performance" },
  { icon: "⛓", title: "Repairs", desc: "Professional repair services for all system components" },
  { icon: "▦", title: "Analysis", desc: "Detailed energy analysis and performance evaluation" },
  { icon: "▣", title: "Assembly", desc: "Professional installation and mounting services" },
  { icon: "▤", title: "Consulting", desc: "Expert technical consulting for projects" },
  { icon: "◎", title: "Design", desc: "Custom system design and planning" },
  { icon: "✓", title: "Certification", desc: "Professional certification and compliance" },
  { icon: "▦", title: "Inspection", desc: "System inspection and quality control" },
  { icon: "◈", title: "Support", desc: "24/7 technical support services" },
];

const services = [
  { icon: "⌂", title: "Residential Solar", desc: "Home photovoltaic systems" },
  { icon: "▣", title: "Commercial Solar", desc: "Business energy solutions" },
  { icon: "⛭", title: "Industrial Systems", desc: "Large-scale installations" },
  { icon: "☀", title: "Solar Panels", desc: "High-efficiency panels" },
  { icon: "◉", title: "Battery Storage", desc: "Energy storage systems" },
  { icon: "⚡", title: "Inverters", desc: "Quality inverters" },
  { icon: "⊞", title: "Electrical Work", desc: "Professional wiring" },
  { icon: "▥", title: "Structural Mounting", desc: "Secure installations" },
  { icon: "▦", title: "Monitoring Systems", desc: "Smart tracking" },
  { icon: "⛓", title: "Security Systems", desc: "Protection equipment" },
  { icon: "♨", title: "Thermal Systems", desc: "Solar thermal energy" },
  { icon: "⚡", title: "EV Charging", desc: "Electric vehicle chargers" },
  { icon: "▤", title: "Project Management", desc: "End-to-end handling" },
  { icon: "▧", title: "Permits", desc: "Permit processing" },
  { icon: "◈", title: "Financing", desc: "Financial solutions" },
  { icon: "▦", title: "Energy Audits", desc: "Performance analysis" },
  { icon: "⚙", title: "Maintenance Contracts", desc: "Service agreements" },
  { icon: "♻", title: "Recycling", desc: "Panel recycling" },
  { icon: "▦", title: "Training", desc: "Technical education" },
  { icon: "✦", title: "Consulting", desc: "Expert advice" },
];

const offers = [
  { icon: "⌂", title: "Home Starter", desc: "3kW system, ideal for small homes", price: "€4,500" },
  { icon: "⌂", title: "Home Plus", desc: "5kW system, perfect for families", price: "€7,200" },
  { icon: "⌂", title: "Home Premium", desc: "8kW system with battery", price: "€11,500" },
  { icon: "▣", title: "Office Small", desc: "10kW commercial system", price: "€15,000" },
  { icon: "▣", title: "Office Medium", desc: "25kW business solution", price: "€32,000" },
  { icon: "⛭", title: "Office Large", desc: "50kW industrial system", price: "€58,000" },
  { icon: "⚡", title: "Farm Basic", desc: "Agricultural solar solution", price: "€8,500" },
  { icon: "♨", title: "Farm Pro", desc: "Large farm installation", price: "€25,000" },
  { icon: "▣", title: "Retail Package", desc: "Store energy solution", price: "€12,000" },
  { icon: "▣", title: "Hotel Package", desc: "Hospitality sector solution", price: "€45,000" },
  { icon: "▣", title: "School Package", desc: "Educational institution", price: "€20,000" },
  { icon: "▣", title: "Hospital Package", desc: "Healthcare facility system", price: "€65,000" },
  { icon: "◻", title: "Parking Solar", desc: "Carport solar installation", price: "€9,000" },
  { icon: "♨", title: "Pool Heating", desc: "Pool solar heating system", price: "€3,500" },
  { icon: "◉", title: "Battery Backup", desc: "Storage system add-on", price: "€5,000" },
  { icon: "⚡", title: "Hybrid System", desc: "Solar + wind combo", price: "€18,000" },
  { icon: "♻", title: "Eco Package", desc: "Full green solution", price: "€35,000" },
  { icon: "◆", title: "Premium Plus", desc: "Luxury home system", price: "€22,000" },
  { icon: "◻", title: "DIY Kit", desc: "Self-installation package", price: "€2,500" },
  { icon: "◻", title: "Expansion Pack", desc: "Add more panels", price: "€1,800" },
];

const benefits = [
  { icon: "◈", title: "Save Money", value: "70%", desc: "Average savings on electricity" },
  { icon: "⌂", title: "Increase Value", value: "4.1%", desc: "Home value increase" },
  { icon: "♻", title: "Reduce CO2", value: "3 tons", desc: "Annual CO2 reduction" },
  { icon: "⚡", title: "Energy Independent", value: "90%", desc: "Energy self-sufficiency" },
  { icon: "◉", title: "Battery Backup", value: "24/7", desc: "Continuous power supply" },
  { icon: "▲", title: "Fast ROI", value: "5-7 yrs", desc: "Return on investment" },
  { icon: "⛓", title: "Long Warranty", value: "25+ yrs", desc: "Panel performance guarantee" },
  { icon: "⚙", title: "Low Maintenance", value: "<1%", desc: "Annual maintenance cost" },
  { icon: "◆", title: "Premium Quality", value: "Tier 1", desc: "Top-tier manufacturers" },
  { icon: "✦", title: "Sustainable", value: "100%", desc: "Renewable energy source" },
];

const projects = [
  { icon: "⌂", title: "Residential District A", location: "Madrid, Spain", status: "In Progress", capacity: "500 kW" },
  { icon: "▣", title: "Business Park Solar", location: "Berlin, Germany", status: "Planning", capacity: "2 MW" },
  { icon: "⛭", title: "Factory Complex", location: "Paris, France", status: "Completed", capacity: "1.5 MW" },
  { icon: "♨", title: "Agricultural Farm", location: "Bucharest, Romania", status: "In Progress", capacity: "800 kW" },
  { icon: "▣", title: "Hotel Resort", location: "Prague, Czech Republic", status: "Planning", capacity: "350 kW" },
  { icon: "▣", title: "University Campus", location: "Vienna, Austria", status: "In Progress", capacity: "1.2 MW" },
  { icon: "◻", title: "Parking Complex", location: "Barcelona, Spain", status: "Completed", capacity: "600 kW" },
  { icon: "♨", title: "Sports Center", location: "Milan, Italy", status: "Planning", capacity: "400 kW" },
];

const planningPhases = [
  { icon: "▤", title: "Initial Consultation", desc: "Client needs assessment" },
  { icon: "▦", title: "Site Analysis", desc: "Technical feasibility study" },
  { icon: "◻", title: "System Design", desc: "Custom solution planning" },
  { icon: "▧", title: "Permit Application", desc: "Documentation & permits" },
  { icon: "◈", title: "Financial Approval", desc: "Budget confirmation" },
  { icon: "◻", title: "Material Procurement", desc: "Equipment ordering" },
  { icon: "▣", title: "Installation", desc: "Professional assembly" },
  { icon: "⚡", title: "Grid Connection", desc: "Utility hookup" },
  { icon: "✓", title: "Inspection", desc: "Quality verification" },
  { icon: "★", title: "Handover", desc: "System activation & training" },
];

const solutions = [
  { icon: "⌂", title: "Residential", desc: "Solutions for homes of all sizes" },
  { icon: "▣", title: "Commercial", desc: "Business and office buildings" },
  { icon: "⛭", title: "Industrial", desc: "Large-scale manufacturing facilities" },
  { icon: "☀", title: "On-Grid", desc: "Connected to the electrical grid" },
  { icon: "◉", title: "Off-Grid", desc: "Independent solar systems" },
  { icon: "⚡", title: "Hybrid", desc: "Combined solar and storage" },
  { icon: "▥", title: "Ground Mount", desc: "Large open area installations" },
  { icon: "⌂", title: "Roof Mount", desc: "Residential roof installations" },
  { icon: "◻", title: "Carport", desc: "Parking structure solar" },
  { icon: "≋", title: "Floating", desc: "Water-based solar systems" },
];

const advisoryCards = [
  { icon: "▦", title: "Energy Analysis", desc: "Detailed consumption analysis" },
  { icon: "◈", title: "Financial Planning", desc: "Budget and ROI calculations" },
  { icon: "▤", title: "Permit Guidance", desc: "Regulatory requirements" },
  { icon: "⚙", title: "Technical Support", desc: "Expert technical advice" },
  { icon: "♻", title: "Environmental", desc: "Sustainability consulting" },
  { icon: "▲", title: "Market Analysis", desc: "Industry trends and forecasts" },
  { icon: "◻", title: "System Design", desc: "Custom engineering solutions" },
  { icon: "⛓", title: "Risk Assessment", desc: "Safety and security evaluation" },
  { icon: "▦", title: "Training", desc: "Technical education programs" },
  { icon: "⚙", title: "Maintenance Plans", desc: "Service contract options" },
];

const financeCapsules = [
  { title: "Investment Range", front: "€2,500 - €100,000+", back: "Systems from residential to industrial scale" },
  { title: "ROI Period", front: "5-7 Years", back: "Average payback period based on energy savings" },
  { title: "Energy Savings", front: "40-70%", back: "Annual reduction in electricity costs" },
  { title: "Financing Options", front: "Multiple Plans", back: "Loans, leases, and power purchase agreements" },
  { title: "Tax Incentives", front: "Up to 30%", back: "Government rebates and tax credits available" },
  { title: "Maintenance Costs", front: "<1% / Year", back: "Minimal ongoing maintenance expenses" },
  { title: "System Lifespan", front: "25-30 Years", back: "Long-lasting performance guarantee" },
  { title: "Degradation Rate", front: "0.5% / Year", back: "Panel efficiency loss over time" },
  { title: "Warranty Coverage", front: "25 Years", back: "Comprehensive panel and inverter warranty" },
  { title: "Resale Value", front: "+4.1%", back: "Home value increase with solar installed" },
];

const resources = [
  { category: "Documents", items: ["Contract Templates", "Technical Specs", "Warranty Info"] },
  { category: "Guides", items: ["Installation Guide", "User Manual", "Troubleshooting"] },
  { category: "Tutorials", items: ["Video Series", "Webinars", "FAQs"] },
  { category: "Catalogs", items: ["Product Catalog", "Brand Directory", "Price List"] },
  { category: "Events", items: ["Trade Shows", "Conferences", "Workshops"] },
  { category: "News", items: ["Industry Updates", "Legislation", "Technology"] },
  { category: "Jobs", items: ["Open Positions", "Internships", "Partnerships"] },
  { category: "Legal", items: ["Rights & Obligations", "Privacy Policy", "Terms of Service"] },
];

const faqItems = [
  { q: "How long does installation take?", a: "Typically 1-3 days for residential systems, 1-4 weeks for commercial." },
  { q: "What is the warranty period?", a: "25 years for panels, 10-15 years for inverters, 5 years for workmanship." },
  { q: "Will solar work on cloudy days?", a: "Yes, panels still generate power though at reduced efficiency (10-25%)." },
  { q: "How much maintenance is needed?", a: "Minimal - annual cleaning and inspection recommended." },
  { q: "Can I add more panels later?", a: "Yes, most systems are expandable with additional components." },
  { q: "What happens during power outages?", a: "Grid-tied systems shut off for safety. Battery backup systems continue operating." },
  { q: "Is my roof suitable?", a: "We provide free roof assessment to determine suitability." },
  { q: "How much do savings average?", a: "40-70% reduction in annual electricity costs typical." },
  { q: "Do I need permits?", a: "Yes, we handle all permit applications and approvals." },
  { q: "What about snow and hail?", a: "Panels are rated for harsh weather conditions and come with impact warranties." },
];

const brands = [
  "SunPower", "Tesla", "LG", "REC", "Q Cells", "Trina", "JA Solar", "Canadian Solar",
  "Fronius", "SMA", "SolarEdge", "Huawei", "Growatt", "Victron", "LG Chem", "Tesla Powerwall",
  "Schneider", "Eaton", "ABB", "Siemens", "Nexans", "Prysmian", "Hager", "Legrand",
  "K2 Systems", "Schletter", "Mounting Systems", "Sunfer", "Esdec", "Van Der Valk"
];

const hrTabs = [
  { title: "CEO", name: "John Smith", role: "Chief Executive Officer", desc: "20+ years in renewable energy" },
  { title: "Executive Team", name: "Leadership Team", role: "C-Suite", desc: "Industry veterans with expertise" },
  { title: "Engineers", name: "Technical Team", role: "Engineering", desc: "Certified photovoltaic engineers" },
  { title: "Installers", name: "Field Team", role: "Installation", desc: "Professional certified installers" },
  { title: "Sales", name: "Sales Team", role: "Sales & Marketing", desc: "Experienced consultants" },
  { title: "Support", name: "Service Team", role: "Customer Support", desc: "24/7 technical support" },
  { title: "Partners", name: "Network", role: "Contractors", desc: "Certified partner companies" },
  { title: "Associates", name: "Associates", role: "Collaborators", desc: "Industry partners and suppliers" },
];

const departments = [
  { icon: "⚛", title: "Research", desc: "Innovation and R&D" },
  { icon: "▦", title: "Analysis", desc: "Data and analytics" },
  { icon: "◈", title: "Marketing", desc: "Promotion and branding" },
  { icon: "▤", title: "Projects", desc: "Project management" },
  { icon: "◈", title: "Sales", desc: "Sales and revenue" },
  { icon: "⊞", title: "Procurement", desc: "Purchasing and logistics" },
  { icon: "▲", title: "Promotion", desc: "Marketing campaigns" },
  { icon: "▦", title: "Studies", desc: "Research and reports" },
  { icon: "⚖", title: "Legal", desc: "Legal affairs" },
];

const testimonials = [
  { name: "ABC Corp", text: "Excellent service and installation", stars: 5 },
  { name: "XYZ Industries", text: "Professional team, great results", stars: 5 },
  { name: "Tech Solutions", text: "Highly recommended", stars: 5 },
  { name: "Green Energy Co", text: "Quality products", stars: 5 },
  { name: "Solar Farms Ltd", text: "Outstanding performance", stars: 5 },
  { name: "Eco Homes", text: "Great customer service", stars: 5 },
  { name: "Urban Developers", text: "Reliable and efficient", stars: 5 },
  { name: "Future Buildings", text: "Professional work", stars: 5 },
  { name: "Smart Properties", text: "Excellent results", stars: 5 },
  { name: "Clean Energy Inc", text: "Highly satisfied", stars: 5 },
];

const features = [
  { icon: "⚡", title: "High Efficiency", desc: "Up to 22% panel efficiency" },
  { icon: "⛓", title: "Secure Systems", desc: "Advanced protection features" },
  { icon: "▣", title: "Smart Monitoring", desc: "Real-time app tracking" },
  { icon: "♨", title: "Temperature Adaptive", desc: "Works in all climates" },
  { icon: "◉", title: "Weather Resistant", desc: "IP65 rated panels" },
  { icon: "⚙", title: "Easy Maintenance", desc: "Simple upkeep requirements" },
  { icon: "▲", title: "Scalable", desc: "Modular expansion options" },
  { icon: "♻", title: "Eco Certified", desc: "Environmental compliance" },
  { icon: "★", title: "Award Winning", desc: "Industry recognized" },
  { icon: "◆", title: "Premium Quality", desc: "Tier 1 manufacturer" },
];

const videoDescs = [
  { icon: "▶", title: "Company Overview", desc: "Introduction to our services" },
  { icon: "⌂", title: "Residential Installation", desc: "Home setup process" },
  { icon: "▣", title: "Commercial Projects", desc: "Business solutions" },
  { icon: "⚡", title: "Technology Explained", desc: "How solar works" },
  { icon: "◈", title: "Financial Benefits", desc: "ROI and savings" },
  { icon: "⚙", title: "Maintenance Guide", desc: "Keeping your system optimal" },
];

export default function Home() {
  const [lang, setLang] = useState("es");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [activeProjectTab, setActiveProjectTab] = useState(0);
  const [activeHRTab, setActiveHRTab] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [popupContent, setPopupContent] = useState<string | null>(null);
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());
  const heroSlides = [
    { title: translations[lang as keyof typeof translations].heroTitle, subtitle: translations[lang as keyof typeof translations].heroSubtitle },
    { title: "Sustainable Energy Future", subtitle: "Building a cleaner world with solar technology" },
    { title: "Professional Solar Solutions", subtitle: "Expert installation and maintenance services" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroSlides.length, lang]);

  const t = translations[lang as keyof typeof translations];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const toggleFlip = (index: number) => {
    const newFlipped = new Set(flippedCards);
    if (newFlipped.has(index)) {
      newFlipped.delete(index);
    } else {
      newFlipped.add(index);
    }
    setFlippedCards(newFlipped);
  };

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=DM+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500&display=swap');
        
        :root {
          --black: #0a0a0a;
          --gray-dark: #1a1a1a;
          --gray: #2a2a2a;
          --gray-medium: #3a3a3a;
          --gray-light: #4a4a4a;
          --gray-muted: #6a6a6a;
          --gray-silver: #8a8a8a;
          --cyan: #00d4ff;
          --turquoise: #40e0d0;
          --teal: #008080;
          --aquamarine: #7fffd4;
          --white: #ffffff;
          --yellow: #ffd700;
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        body {
          font-family: 'DM Sans', sans-serif;
          background: var(--black);
          color: var(--white);
          overflow-x: hidden;
        }
        
        h1, h2, h3, h4, h5, h6 {
          font-family: 'Outfit', sans-serif;
        }
        
        .lang-selector {
          position: fixed;
          top: 20px;
          right: 20px;
          z-index: 1000;
          display: flex;
          gap: 8px;
          background: rgba(10, 10, 10, 0.9);
          padding: 10px 15px;
          border-radius: 30px;
          border: 1px solid var(--gray);
          backdrop-filter: blur(10px);
        }
        
        .lang-btn {
          padding: 6px 12px;
          border: none;
          background: transparent;
          color: var(--gray-silver);
          cursor: pointer;
          border-radius: 15px;
          font-size: 12px;
          font-weight: 600;
          transition: all 0.3s ease;
          font-family: 'JetBrains Mono', monospace;
        }
        
        .lang-btn:hover, .lang-btn.active {
          background: var(--cyan);
          color: var(--black);
        }
        
        .nav-icons {
          position: fixed;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          z-index: 1000;
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 15px 10px;
          background: rgba(10, 10, 10, 0.9);
          border-radius: 0 20px 20px 0;
          border: 1px solid var(--gray);
          border-left: none;
          backdrop-filter: blur(10px);
        }
        
        .nav-icon {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--gray);
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          font-size: 18px;
          color: var(--cyan);
        }
        
        .nav-icon:hover {
          background: var(--cyan);
          color: var(--black);
          transform: scale(1.1);
        }
        
        .nav-icon .tooltip {
          position: absolute;
          left: 50px;
          background: var(--gray-dark);
          color: var(--white);
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 11px;
          white-space: nowrap;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
          font-family: 'JetBrains Mono', monospace;
        }
        
        .nav-icon:hover .tooltip {
          opacity: 1;
        }
        
        .hero {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
          background: linear-gradient(135deg, var(--black) 0%, var(--gray-dark) 50%, var(--black) 100%);
          position: relative;
          overflow: hidden;
        }
        
        .hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 20% 50%, rgba(0, 212, 255, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(64, 224, 208, 0.1) 0%, transparent 50%);
          pointer-events: none;
        }
        
        .hero-left {
          padding: 100px 60px 60px 100px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        
        .hero-carousel {
          position: relative;
          height: 200px;
          margin-bottom: 40px;
        }
        
        .hero-slide {
          position: absolute;
          top: 0;
          left: 0;
          opacity: 0;
          transition: opacity 1s ease;
        }
        
        .hero-slide.active {
          opacity: 1;
        }
        
        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          background: linear-gradient(135deg, var(--white), var(--cyan), var(--turquoise));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 20px;
          line-height: 1.2;
        }
        
        .hero-subtitle {
          font-size: 1.2rem;
          color: var(--gray-silver);
          font-weight: 400;
        }
        
        .hero-icons {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
          margin-bottom: 40px;
        }
        
        .hero-icon {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, var(--gray-dark), var(--gray));
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 1px solid var(--gray);
          position: relative;
        }
        
        .hero-icon:hover {
          background: linear-gradient(135deg, var(--cyan), var(--turquoise));
          transform: translateY(-5px);
          border-color: var(--cyan);
        }
        
        .hero-icon .popup {
          position: absolute;
          bottom: -40px;
          left: 50%;
          transform: translateX(-50%);
          background: var(--gray-dark);
          color: var(--white);
          padding: 8px 15px;
          border-radius: 8px;
          font-size: 11px;
          white-space: nowrap;
          opacity: 0;
          pointer-events: none;
          transition: all 0.3s ease;
          z-index: 100;
          border: 1px solid var(--cyan);
        }
        
        .hero-icon:hover .popup {
          opacity: 1;
          bottom: -45px;
        }
        
        .profile-box {
          background: linear-gradient(135deg, var(--gray-dark), var(--gray));
          border-radius: 20px;
          padding: 25px;
          margin-bottom: 25px;
          border: 1px solid var(--gray-medium);
        }
        
        .profile-box h3 {
          font-size: 1.3rem;
          margin-bottom: 10px;
          color: var(--cyan);
        }
        
        .profile-box p {
          color: var(--gray-silver);
          font-size: 0.95rem;
          line-height: 1.6;
        }
        
        .hero-buttons {
          display: flex;
          gap: 15px;
        }
        
        .btn {
          padding: 15px 30px;
          border-radius: 30px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          border: none;
          font-family: 'Outfit', sans-serif;
        }
        
        .btn-primary {
          background: linear-gradient(135deg, var(--cyan), var(--turquoise));
          color: var(--black);
        }
        
        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
        }
        
        .btn-secondary {
          background: transparent;
          color: var(--white);
          border: 2px solid var(--gray-medium);
        }
        
        .btn-secondary:hover {
          border-color: var(--cyan);
          color: var(--cyan);
        }
        
        .hero-right {
          padding: 100px 60px 60px 60px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          align-content: center;
        }
        
        .right-card {
          background: linear-gradient(135deg, var(--gray-dark), var(--gray));
          border-radius: 20px;
          padding: 25px 20px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 1px solid var(--gray-medium);
        }
        
        .right-card:hover {
          transform: translateY(-10px);
          border-color: var(--cyan);
          box-shadow: 0 20px 40px rgba(0, 212, 255, 0.15);
        }
        
        .right-card .icon {
          font-size: 2.5rem;
          margin-bottom: 15px;
        }
        
        .right-card h4 {
          font-size: 1rem;
          margin-bottom: 8px;
          color: var(--white);
        }
        
        .right-card p {
          font-size: 0.8rem;
          color: var(--gray-silver);
        }
        
        .popup-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(10, 10, 10, 0.8);
          backdrop-filter: blur(10px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.3s ease;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .popup-content {
          background: linear-gradient(135deg, var(--gray-dark), var(--gray));
          border-radius: 30px;
          padding: 40px;
          max-width: 500px;
          border: 2px solid var(--cyan);
          animation: scaleIn 0.3s ease;
          position: relative;
        }
        
        @keyframes scaleIn {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        
        .popup-content h3 {
          font-size: 1.5rem;
          color: var(--cyan);
          margin-bottom: 15px;
        }
        
        .popup-content p {
          color: var(--gray-silver);
          line-height: 1.8;
        }
        
        .popup-close {
          position: absolute;
          top: 20px;
          right: 20px;
          background: var(--gray);
          border: none;
          color: var(--white);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 1.2rem;
        }
        
        .section {
          padding: 100px 80px 100px 120px;
          background: var(--black);
          position: relative;
        }
        
        .section:nth-child(even) {
          background: var(--gray-dark);
        }
        
        .section-header {
          text-align: center;
          margin-bottom: 60px;
        }
        
        .section-header h2 {
          font-size: 3rem;
          margin-bottom: 15px;
          background: linear-gradient(135deg, var(--white), var(--cyan));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .section-header p {
          color: var(--gray-silver);
          font-size: 1.1rem;
        }
        
        .tabs {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 40px;
          justify-content: center;
        }
        
        .tab {
          padding: 15px 25px;
          background: var(--gray);
          border: none;
          border-radius: 15px;
          color: var(--white);
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: 'DM Sans', sans-serif;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .tab:hover, .tab.active {
          background: linear-gradient(135deg, var(--cyan), var(--turquoise));
          color: var(--black);
        }
        
        .tab-content {
          background: linear-gradient(135deg, var(--gray-dark), var(--gray));
          border-radius: 20px;
          padding: 40px;
          border: 1px solid var(--gray-medium);
        }
        
        .features-grid {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          gap: 40px;
          align-items: center;
        }
        
        .features-left, .features-right {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .feature-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 20px;
          background: var(--gray);
          border-radius: 15px;
          transition: all 0.3s ease;
        }
        
        .feature-item:hover {
          transform: translateX(10px);
          background: var(--gray-medium);
        }
        
        .features-left .feature-item {
          flex-direction: row-reverse;
          text-align: right;
        }
        
        .feature-item .icon {
          font-size: 2rem;
          min-width: 50px;
        }
        
        .feature-item h4 {
          font-size: 1rem;
          margin-bottom: 5px;
        }
        
        .feature-item p {
          font-size: 0.85rem;
          color: var(--gray-silver);
        }
        
        .features-center {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .solar-panel-img {
          width: 200px;
          height: 300px;
          background: linear-gradient(135deg, var(--gray-dark), var(--gray));
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 5rem;
          border: 3px solid var(--cyan);
          box-shadow: 0 0 50px rgba(0, 212, 255, 0.3);
        }
        
        .services-grid, .offers-grid, .solutions-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 20px;
        }
        
        .service-card, .offer-card, .solution-card {
          background: linear-gradient(135deg, var(--gray-dark), var(--gray));
          border-radius: 20px;
          padding: 30px;
          transition: all 0.3s ease;
          border: 1px solid var(--gray-medium);
          cursor: pointer;
        }
        
        .service-card:hover, .offer-card:hover, .solution-card:hover {
          transform: translateY(-10px);
          border-color: var(--cyan);
          box-shadow: 0 20px 40px rgba(0, 212, 255, 0.15);
        }
        
        .service-card .icon, .offer-card .icon, .solution-card .icon {
          font-size: 2.5rem;
          margin-bottom: 15px;
        }
        
        .service-card h4, .offer-card h4, .solution-card h4 {
          font-size: 1.1rem;
          margin-bottom: 10px;
        }
        
        .service-card p, .offer-card p, .solution-card p {
          color: var(--gray-silver);
          font-size: 0.9rem;
        }
        
        .offer-card .price {
          font-size: 1.5rem;
          color: var(--cyan);
          font-weight: 700;
          margin-top: 15px;
        }
        
        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 20px;
        }
        
        .benefit-card {
          background: linear-gradient(135deg, var(--gray-dark), var(--gray));
          border-radius: 20px;
          padding: 30px;
          text-align: center;
          border: 1px solid var(--gray-medium);
          transition: all 0.3s ease;
        }
        
        .benefit-card:hover {
          transform: scale(1.05);
          border-color: var(--cyan);
        }
        
        .benefit-card .icon {
          font-size: 2.5rem;
          margin-bottom: 15px;
        }
        
        .benefit-card .value {
          font-size: 2rem;
          font-weight: 800;
          color: var(--cyan);
          margin-bottom: 5px;
        }
        
        .benefit-card h4 {
          font-size: 1rem;
          margin-bottom: 5px;
        }
        
        .benefit-card p {
          font-size: 0.85rem;
          color: var(--gray-silver);
        }
        
        .projects-tabs {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 40px;
          justify-content: center;
        }
        
        .project-card {
          background: linear-gradient(135deg, var(--gray-dark), var(--gray));
          border-radius: 20px;
          padding: 30px;
          border: 1px solid var(--gray-medium);
        }
        
        .project-card .icon {
          font-size: 3rem;
          margin-bottom: 15px;
        }
        
        .project-card h4 {
          font-size: 1.3rem;
          margin-bottom: 10px;
        }
        
        .project-card .meta {
          display: flex;
          gap: 15px;
          margin-top: 15px;
        }
        
        .project-card .meta span {
          background: var(--gray);
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
        }
        
        .planning-timeline {
          display: flex;
          flex-direction: column;
          gap: 20px;
          max-width: 800px;
          margin: 0 auto;
        }
        
        .planning-phase {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 25px;
          background: var(--gray);
          border-radius: 15px;
          transition: all 0.3s ease;
        }
        
        .planning-phase:hover {
          transform: translateX(10px);
          background: var(--gray-medium);
        }
        
        .planning-phase .number {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, var(--cyan), var(--turquoise));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--black);
        }
        
        .planning-phase .icon {
          font-size: 2rem;
        }
        
        .finance-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }
        
        .finance-capsule {
          perspective: 1000px;
          height: 200px;
          cursor: pointer;
        }
        
        .finance-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transition: transform 0.6s;
          transform-style: preserve-3d;
        }
        
        .finance-capsule.flipped .finance-inner {
          transform: rotateY(180deg);
        }
        
        .finance-front, .finance-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          border-radius: 20px;
          padding: 30px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
        }
        
        .finance-front {
          background: linear-gradient(135deg, var(--gray-dark), var(--gray));
          border: 2px solid var(--cyan);
        }
        
        .finance-back {
          background: linear-gradient(135deg, var(--cyan), var(--turquoise));
          transform: rotateY(180deg);
          color: var(--black);
        }
        
        .finance-front h4 {
          font-size: 1rem;
          color: var(--gray-silver);
          margin-bottom: 15px;
        }
        
        .finance-front .value {
          font-size: 2rem;
          font-weight: 800;
          color: var(--cyan);
        }
        
        .resources-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }
        
        .resource-card {
          background: linear-gradient(135deg, var(--gray-dark), var(--gray));
          border-radius: 20px;
          padding: 25px;
          border: 1px solid var(--gray-medium);
        }
        
        .resource-card h4 {
          font-size: 1.1rem;
          color: var(--cyan);
          margin-bottom: 15px;
          padding-bottom: 10px;
          border-bottom: 1px solid var(--gray-medium);
        }
        
        .resource-card ul {
          list-style: none;
        }
        
        .resource-card li {
          padding: 8px 0;
          color: var(--gray-silver);
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .resource-card li:hover {
          color: var(--cyan);
          padding-left: 5px;
        }
        
        .faq-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .faq-item {
          background: var(--gray);
          border-radius: 15px;
          overflow: hidden;
        }
        
        .faq-question {
          padding: 20px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 15px;
          transition: all 0.3s ease;
        }
        
        .faq-question:hover {
          background: var(--gray-medium);
        }
        
        .faq-question .icon {
          font-size: 1.5rem;
        }
        
        .faq-question h4 {
          flex: 1;
          font-size: 1rem;
        }
        
        .faq-answer {
          padding: 0 20px 20px 60px;
          color: var(--gray-silver);
          font-size: 0.9rem;
          display: none;
        }
        
        .faq-item.open .faq-answer {
          display: block;
        }
        
        .brands-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
        }
        
        .brand-item {
          background: var(--gray);
          border-radius: 10px;
          padding: 20px;
          text-align: center;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        
        .brand-item:hover {
          background: var(--cyan);
          color: var(--black);
          transform: scale(1.05);
        }
        
        .hr-tabs {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 40px;
          justify-content: center;
        }
        
        .hr-content {
          display: flex;
          gap: 30px;
          align-items: center;
          background: var(--gray);
          border-radius: 20px;
          padding: 40px;
        }
        
        .hr-avatar {
          width: 150px;
          height: 150px;
          background: linear-gradient(135deg, var(--cyan), var(--turquoise));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 4rem;
        }
        
        .dept-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 20px;
        }
        
        .dept-card {
          background: var(--gray);
          border-radius: 20px;
          padding: 30px;
          text-align: center;
          transition: all 0.3s ease;
        }
        
        .dept-card:hover {
          transform: translateY(-10px);
          background: var(--gray-medium);
        }
        
        .dept-card .icon {
          font-size: 2.5rem;
          margin-bottom: 15px;
        }
        
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 20px;
        }
        
        .testimonial-card {
          perspective: 1000px;
          height: 180px;
          cursor: pointer;
        }
        
        .testimonial-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transition: transform 0.6s;
          transform-style: preserve-3d;
        }
        
        .testimonial-card.flipped .testimonial-inner {
          transform: rotateY(180deg);
        }
        
        .testimonial-front, .testimonial-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          border-radius: 20px;
          padding: 25px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        
        .testimonial-front {
          background: linear-gradient(135deg, var(--gray-dark), var(--gray));
          border: 1px solid var(--gray-medium);
        }
        
        .testimonial-back {
          background: linear-gradient(135deg, var(--cyan), var(--turquoise));
          transform: rotateY(180deg);
          color: var(--black);
        }
        
        .testimonial-stars {
          color: var(--yellow);
          font-size: 1.2rem;
          margin-bottom: 10px;
        }
        
        .testimonial-front h4 {
          font-size: 1.1rem;
          margin-bottom: 10px;
        }
        
        .testimonial-front p {
          color: var(--gray-silver);
          font-size: 0.9rem;
        }
        
        .footer {
          background: var(--gray-dark);
          padding: 80px 80px 40px 120px;
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 40px;
        }
        
        .footer-col h4 {
          font-size: 1.1rem;
          margin-bottom: 20px;
          color: var(--cyan);
        }
        
        .footer-col p {
          color: var(--gray-silver);
          font-size: 0.9rem;
          line-height: 1.8;
        }
        
        .footer-col ul {
          list-style: none;
        }
        
        .footer-col li {
          padding: 8px 0;
          color: var(--gray-silver);
          font-size: 0.9rem;
          cursor: pointer;
          transition: color 0.3s ease;
        }
        
        .footer-col li:hover {
          color: var(--cyan);
        }
        
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
        }
        
        .footer-logo .icon {
          font-size: 3rem;
        }
        
        .footer-logo h3 {
          font-size: 1.5rem;
        }
        
        .social-icons {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }
        
        .social-icon {
          width: 40px;
          height: 40px;
          background: var(--gray);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1.2rem;
        }
        
        .social-icon:hover {
          background: var(--cyan);
          transform: translateY(-5px);
        }
        
        .schedule-item {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid var(--gray-medium);
        }
        
        .schedule-item:last-child {
          border-bottom: none;
        }
        
        .legal-section {
          background: var(--black);
          padding: 40px 80px 40px 120px;
          text-align: center;
          border-top: 1px solid var(--gray-medium);
        }
        
        .legal-section p {
          color: var(--gray-silver);
          font-size: 0.85rem;
        }
        
        .video-section {
          background: var(--gray-dark);
          border-radius: 30px;
          padding: 40px;
          margin-bottom: 40px;
        }
        
        .video-player {
          width: 100%;
          height: 400px;
          background: var(--black);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 30px;
          font-size: 5rem;
          border: 2px solid var(--gray-medium);
        }
        
        .video-descs {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 15px;
        }
        
        .video-desc {
          background: var(--gray);
          border-radius: 15px;
          padding: 20px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .video-desc:hover {
          background: var(--cyan);
          color: var(--black);
        }
        
        .video-desc .icon {
          font-size: 1.5rem;
          margin-bottom: 10px;
        }
        
        .video-desc h5 {
          font-size: 0.85rem;
        }
        
        @media (max-width: 1200px) {
          .hero {
            grid-template-columns: 1fr;
          }
          .hero-right {
            grid-template-columns: repeat(3, 1fr);
          }
          .features-grid {
            grid-template-columns: 1fr;
          }
          .footer {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (max-width: 768px) {
          .hero-left {
            padding: 80px 30px 30px 80px;
          }
          .hero-right {
            grid-template-columns: repeat(2, 1fr);
            padding: 30px;
          }
          .section {
            padding: 60px 30px 60px 70px;
          }
          .nav-icons {
            display: none;
          }
          .faq-grid {
            grid-template-columns: 1fr;
          }
          .brands-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .footer {
            grid-template-columns: 1fr;
            padding: 40px 30px 30px 70px;
          }
          .video-descs {
            grid-template-columns: repeat(2, 1fr);
          }
          .lang-selector {
            top: 10px;
            right: 10px;
            padding: 8px 10px;
          }
        }
      `}</style>

      <div className="lang-selector">
        {["en", "de", "es", "fr", "ro", "cz"].map((l) => (
          <button
            key={l}
            className={`lang-btn ${lang === l ? "active" : ""}`}
            onClick={() => setLang(l)}
          >
            {l.toUpperCase()}
          </button>
        ))}
      </div>

      <nav className="nav-icons">
        {icons.map((item, i) => (
          <div
            key={i}
            className="nav-icon"
            onClick={() => {
              if (i === 0) scrollToSection("hero");
              else if (i === 1) scrollToSection("about");
              else if (i === 2) scrollToSection("video");
              else if (i === 3) scrollToSection("features");
              else if (i === 4) scrollToSection("services");
              else if (i === 5) scrollToSection("offers");
              else if (i === 6) scrollToSection("benefits");
              else if (i === 7) scrollToSection("projects");
              else if (i === 8) scrollToSection("planning");
              else if (i === 9) scrollToSection("solutions");
              else if (i === 10) scrollToSection("advisory");
              else if (i === 11) scrollToSection("finance");
              else if (i === 12) scrollToSection("resources");
              else if (i === 13) scrollToSection("faq");
              else if (i === 14) scrollToSection("brands");
              else if (i === 15) scrollToSection("hr");
              else if (i === 16) scrollToSection("departments");
              else if (i === 17) scrollToSection("testimonials");
              else if (i === 18) scrollToSection("footer");
              else if (i === 19) scrollToSection("legal");
            }}
          >
            {item.icon}
            <span className="tooltip">{item.name}</span>
          </div>
        ))}
      </nav>

      <section id="hero" className="hero">
        <div className="hero-left">
          <div className="hero-carousel">
            {heroSlides.map((slide, i) => (
              <div key={i} className={`hero-slide ${currentSlide === i ? "active" : ""}`}>
                <h1 className="hero-title">{slide.title}</h1>
                <p className="hero-subtitle">{slide.subtitle}</p>
              </div>
            ))}
          </div>
          
          <div className="hero-icons">
            {heroIcons.map((item, i) => (
              <div key={i} className="hero-icon" onClick={() => setPopupContent(item.text)}>
                {item.icon}
                <span className="popup">{item.text}</span>
              </div>
            ))}
          </div>
          
          <div className="profile-box">
            <h3>{t.companyProfile}</h3>
            <p>{t.profileText}</p>
          </div>
          
          <div className="hero-buttons">
            <button className="btn btn-primary">{t.moreInfo}</button>
            <button className="btn btn-secondary">{t.contactUs}</button>
          </div>
        </div>
        
        <div className="hero-right">
          {rightCards.map((card, i) => (
            <div key={i} className="right-card" onClick={() => setPopupContent(card.desc)}>
              <div className="icon">{card.icon}</div>
              <h4>{card.title}</h4>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {popupContent && (
        <div className="popup-overlay" onClick={() => setPopupContent(null)}>
          <div className="popup-content">
            <h3>Información</h3>
            <p>{popupContent}</p>
          </div>
        </div>
      )}

      <section id="about" className="section">
        <div className="section-header">
          <h2>{t.about}</h2>
          <p>{t.aboutDesc}</p>
        </div>
        
        <div className="tabs">
          {aboutTabs.map((tab, i) => (
            <button
              key={i}
              className={`tab ${activeTab === i ? "active" : ""}`}
              onClick={() => setActiveTab(i)}
            >
              <span>{tab.icon}</span>
              {tab.title}
            </button>
          ))}
        </div>
        
        <div className="tab-content">
          <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
            <span style={{ fontSize: "4rem" }}>{aboutTabs[activeTab].icon}</span>
            <div>
              <h3 style={{ fontSize: "1.8rem", marginBottom: "10px" }}>{aboutTabs[activeTab].title}</h3>
              <p style={{ color: "var(--gray-silver)", fontSize: "1.1rem", lineHeight: "1.8" }}>{aboutTabs[activeTab].desc}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="video" className="section">
        <div className="section-header">
          <h2>{t.video}</h2>
          <p>{t.videoDesc}</p>
        </div>
        
        <div className="video-section">
          <div className="video-player">
            <span>▶</span>
          </div>
          
          <div className="video-descs">
            {videoDescs.map((v, i) => (
              <div key={i} className="video-desc" onClick={() => setPopupContent(v.desc)}>
                <div className="icon">{v.icon}</div>
                <h5>{v.title}</h5>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="section">
        <div className="section-header">
          <h2>{t.features}</h2>
          <p>{t.featuresDesc}</p>
        </div>
        
        <div className="features-grid">
          <div className="features-left">
            {features.slice(0, 10).map((f, i) => (
              <div key={i} className="feature-item">
                <span className="icon">{f.icon}</span>
                <div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="features-center">
            <div className="solar-panel-img">☀</div>
          </div>
          
          <div className="features-right">
            {features.slice(0, 10).map((f, i) => (
              <div key={i} className="feature-item">
                <span className="icon">{f.icon}</span>
                <div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="section-header">
          <h2>{t.services}</h2>
          <p>{t.servicesDesc}</p>
        </div>
        
        <div className="services-grid">
          {services.map((s, i) => (
            <div key={i} className="service-card" onClick={() => setPopupContent(s.desc)}>
              <div className="icon">{s.icon}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="offers" className="section">
        <div className="section-header">
          <h2>{t.offers}</h2>
          <p>{t.offersDesc}</p>
        </div>
        
        <div className="offers-grid">
          {offers.map((o, i) => (
            <div key={i} className="offer-card" onClick={() => setPopupContent(o.desc)}>
              <div className="icon">{o.icon}</div>
              <h4>{o.title}</h4>
              <p>{o.desc}</p>
              <div className="price">{o.price}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="benefits" className="section">
        <div className="section-header">
          <h2>{t.benefits}</h2>
          <p>{t.benefitsDesc}</p>
        </div>
        
        <div className="benefits-grid">
          {benefits.map((b, i) => (
            <div key={i} className="benefit-card">
              <div className="icon">{b.icon}</div>
              <div className="value">{b.value}</div>
              <h4>{b.title}</h4>
              <p>{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <div className="section-header">
          <h2>{t.projects}</h2>
          <p>{t.projectsDesc}</p>
        </div>
        
        <div className="projects-tabs">
          {projects.map((p, i) => (
            <button
              key={i}
              className={`tab ${activeProjectTab === i ? "active" : ""}`}
              onClick={() => setActiveProjectTab(i)}
            >
              <span>{p.icon}</span>
              {p.title}
            </button>
          ))}
        </div>
        
        <div className="project-card">
          <div className="icon">{projects[activeProjectTab].icon}</div>
          <h4>{projects[activeProjectTab].title}</h4>
          <p style={{ color: "var(--gray-silver)" }}>{projects[activeProjectTab].location}</p>
          <div className="meta">
            <span>{projects[activeProjectTab].status}</span>
            <span>{projects[activeProjectTab].capacity}</span>
          </div>
        </div>
      </section>

      <section id="planning" className="section">
        <div className="section-header">
          <h2>{t.planning}</h2>
          <p>{t.planningDesc}</p>
        </div>
        
        <div className="planning-timeline">
          {planningPhases.map((p, i) => (
            <div key={i} className="planning-phase">
              <span className="number">{i + 1}</span>
              <span className="icon">{p.icon}</span>
              <div>
                <h4>{p.title}</h4>
                <p style={{ color: "var(--gray-silver)" }}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="solutions" className="section">
        <div className="section-header">
          <h2>{t.solutions}</h2>
          <p>{t.solutionsDesc}</p>
        </div>
        
        <div className="solutions-grid">
          {solutions.map((s, i) => (
            <div key={i} className="solution-card" onClick={() => setPopupContent(s.desc)}>
              <div className="icon">{s.icon}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="advisory" className="section">
        <div className="section-header">
          <h2>{t.advisory}</h2>
          <p>{t.advisoryDesc}</p>
        </div>
        
        <div className="solutions-grid">
          {advisoryCards.map((a, i) => (
            <div key={i} className="solution-card" onClick={() => setPopupContent(a.desc)}>
              <div className="icon">{a.icon}</div>
              <h4>{a.title}</h4>
              <p>{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="finance" className="section">
        <div className="section-header">
          <h2>{t.finance}</h2>
          <p>{t.financeDesc}</p>
        </div>
        
        <div className="finance-grid">
          {financeCapsules.map((f, i) => (
            <div
              key={i}
              className={`finance-capsule ${flippedCards.has(i) ? "flipped" : ""}`}
              onClick={() => toggleFlip(i)}
            >
              <div className="finance-inner">
                <div className="finance-front">
                  <h4>{f.title}</h4>
                  <div className="value">{f.front}</div>
                </div>
                <div className="finance-back">
                  <p>{f.back}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="resources" className="section">
        <div className="section-header">
          <h2>{t.resources}</h2>
          <p>{t.resourcesDesc}</p>
        </div>
        
        <div className="resources-grid">
          {resources.map((r, i) => (
            <div key={i} className="resource-card">
              <h4>{r.category}</h4>
              <ul>
                {r.items.map((item, j) => (
                  <li key={j}>▸ {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="section">
        <div className="section-header">
          <h2>{t.faq}</h2>
          <p>{t.faqDesc}</p>
        </div>
        
        <div className="faq-grid">
          {faqItems.map((item, i) => (
            <div
              key={i}
              className={`faq-item ${activeFaq === i ? "open" : ""}`}
              onClick={() => setActiveFaq(activeFaq === i ? null : i)}
            >
              <div className="faq-question">
                <span className="icon">?</span>
                <h4>{item.q}</h4>
                <span>{activeFaq === i ? "−" : "+"}</span>
              </div>
              <div className="faq-answer">
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="brands" className="section">
        <div className="section-header">
          <h2>{t.brands}</h2>
          <p>{t.brandsDesc}</p>
        </div>
        
        <div className="brands-grid">
          {brands.map((brand, i) => (
            <div key={i} className="brand-item">{brand}</div>
          ))}
        </div>
      </section>

      <section id="hr" className="section">
        <div className="section-header">
          <h2>{t.hr}</h2>
          <p>{t.hrDesc}</p>
        </div>
        
        <div className="hr-tabs">
          {hrTabs.map((tab, i) => (
            <button
              key={i}
              className={`tab ${activeHRTab === i ? "active" : ""}`}
              onClick={() => setActiveHRTab(i)}
            >
              {tab.title}
            </button>
          ))}
        </div>
        
        <div className="hr-content">
          <div className="hr-avatar">👤</div>
          <div>
            <h3 style={{ fontSize: "1.8rem", marginBottom: "10px" }}>{hrTabs[activeHRTab].name}</h3>
            <p style={{ color: "var(--cyan)", marginBottom: "10px" }}>{hrTabs[activeHRTab].role}</p>
            <p style={{ color: "var(--gray-silver)" }}>{hrTabs[activeHRTab].desc}</p>
          </div>
        </div>
      </section>

      <section id="departments" className="section">
        <div className="section-header">
          <h2>{t.departments}</h2>
          <p>{t.departmentsDesc}</p>
        </div>
        
        <div className="dept-grid">
          {departments.map((d, i) => (
            <div key={i} className="dept-card" onClick={() => setPopupContent(d.desc)}>
              <div className="icon">{d.icon}</div>
              <h4>{d.title}</h4>
              <p>{d.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="testimonials" className="section">
        <div className="section-header">
          <h2>{t.testimonials}</h2>
          <p>{t.testimonialsDesc}</p>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`testimonial-card ${flippedCards.has(i + 100) ? "flipped" : ""}`}
              onClick={() => toggleFlip(i + 100)}
            >
              <div className="testimonial-inner">
                <div className="testimonial-front">
                  <div className="testimonial-stars">{"★".repeat(t.stars)}</div>
                  <h4>{t.name}</h4>
                  <p>{t.text}</p>
                </div>
                <div className="testimonial-back">
                  <div className="testimonial-stars">{"★".repeat(t.stars)}</div>
                  <p>{t.text}</p>
                  <p style={{ marginTop: "10px", fontWeight: "600" }}>- {t.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer id="footer" className="footer">
        <div className="footer-col">
          <div className="footer-logo">
            <span className="icon">☀</span>
            <h3>SolarVista</h3>
          </div>
          <p>{t.profileText}</p>
          <div className="social-icons">
            <span className="social-icon">f</span>
            <span className="social-icon">in</span>
            <span className="social-icon">X</span>
            <span className="social-icon">▶</span>
            <span className="social-icon">in</span>
            <span className="social-icon">@</span>
          </div>
        </div>
        
        <div className="footer-col">
          <h4>Sobre Nosotros</h4>
          <p>Empresa líder en soluciones fotovoltaicas con años de experiencia en el sector de energía renovable.</p>
        </div>
        
        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li>Centro de Ayuda</li>
            <li>Documentación</li>
            <li>Garantías</li>
            <li>Contacto Técnico</li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h4>Noticias</h4>
          <ul>
            <li>Novedades del Sector</li>
            <li>Legislación FV</li>
            <li>Energías Renovables</li>
            <li>Tecnología Solar</li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h4>Contacto</h4>
          <ul>
            <li>📍 Calle Solar 123</li>
            <li>📞 +34 900 000 000</li>
            <li>✉ info@solarvista.es</li>
            <li>🌐 www.solarvista.es</li>
          </ul>
          <div style={{ marginTop: "20px" }}>
            <h4>{t.schedule}</h4>
            <div className="schedule-item">
              <span>{t.mondayFriday}</span>
              <span>6:00 - 16:00</span>
            </div>
            <div className="schedule-item">
              <span>{t.saturday}</span>
              <span>8:00 - 14:00</span>
            </div>
            <div className="schedule-item">
              <span>{t.sunday}</span>
              <span>{t.closed}</span>
            </div>
          </div>
        </div>
      </footer>

      <section id="legal" className="legal-section">
        <p>© 2024 SolarVista. Todos los derechos reservados. | Diseño y desarrollo por SolarVista</p>
        <p style={{ marginTop: "10px" }}>Política de Privacidad | Términos y Condiciones | Cookies | Protección de Datos</p>
      </section>
    </>
  );
}
