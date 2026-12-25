import {
  clientServices,
  clientStats,
  openSourceRepos,
  processSteps,
  profile,
  skillGroups,
  techCapabilities,
  techStats,
  timeline,
  whyChooseMe,
} from "./profile";
import { projects } from "./projects";
import type {
  ClientService,
  Lang,
  OpenSourceRepo,
  ProcessStep,
  Project,
  SkillGroup,
  StatItem,
  TechCapability,
  TechFilter,
  WhyPoint,
} from "./types";

export const uiCopy = {
  en: {
    nav: {
      backToTop: "Back to top",
      sections: "Page sections",
      forClients: "For Clients",
      forTech: "For Tech Teams",
      clientsShort: "Clients",
      techShort: "Tech",
      work: "Work",
      services: "Services",
      stack: "Stack",
      about: "About",
      contact: "Contact",
      sound: "Audio",
      playAudio: "Play Quran recitation (El-Minshawi — Al-Baqarah)",
      pauseAudio: "Pause Quran recitation (El-Minshawi — Al-Baqarah)",
      motion: "Motion",
      dark: "Dark",
      light: "Light",
      switchToDark: "Switch to dark mode",
      switchToLight: "Switch to light mode",
      switchLangLabel: "العربية",
      switchLangAria: "التبديل إلى اللغة العربية",
    },
    hero: {
      nowAt: "Now at Maat, Cairo",
      aboutCta: "About me ↓",
      portraitCursor: "ABOUT ME",
      clientEyebrow: "Cairo, Egypt · Mobile & Web App Developer",
      clientHeadline: "I build mobile apps your customers love to open.",
      clientSub:
        "From first screen to Google Play, the App Store, and the web — fast, reliable apps explained in plain English and backed by live products.",
      clientPrimary: "See My Work",
      clientSecondary: "Start a Project",
      techEyebrow: "React Native · React · Flutter · TypeScript · Cairo",
      techHeadline: "Production mobile & web engineering. Real\u2011time, offline\u2011first, fast.",
      techSub:
        "Currently at Maat building Maat Stays in an Nx/pnpm monorepo (React 19 + React Native / Expo Router). I also ship modular Flutter apps with BLoC/MVVM, real-time messaging, and fast local storage.",
      techPrimary: "Inspect Work & Code",
      techSecondary: "GitHub Profile",
      gatewayAria: "Choose which section of the portfolio to explore",
      gateways: {
        client: {
          tag: "01 · Non-technical overview",
          title: "For Clients & Founders",
          desc: "See the real apps I’ve launched, what I can build for you, and how we go from idea to store launch.",
          meta: "Work first · Outcomes · Process",
        },
        technical: {
          tag: "02 · Engineering overview",
          title: "For Technical Teams",
          desc: "Explore React Native & React monorepo architecture, Flutter BLoC/MVVM systems, stack matrix, and open-source code.",
          meta: "Specs · Stack · GitHub repos",
        },
      },
      activeView: "Active view",
      switchView: "Switch view",
    },
    showreel: {
      leftMeta: "19-second product reel · Maat Stays & mobile craft",
      rightMeta: "Click to watch with sound",
      playReel: "Play reel",
      cursor: "PLAY REEL",
      pauseCursor: "PAUSE",
      playCursor: "PLAY",
      pause: "Pause",
      play: "Play",
      mute: "Mute",
      unmute: "Unmute",
      close: "Close",
    },
    clientShowcase: {
      eyebrow: "Selected results · Proof before promises",
      title: "Real apps I’ve built",
      subtitle:
        "Start with the finished products — live on Google Play and the App Store, plus focused apps solving real everyday problems.",
      readStory: "Read Full Story",
      moreTitle: "More apps I’ve designed & built",
      projectsCount: (n: number) => `${n} projects`,
      viewStory: "View story",
      cursor: "VIEW STORY",
    },
    clientServices: {
      eyebrow: "Services · Plain-English scope",
      title: "What I can build for you",
      subtitle:
        "No technical jargon — just clear outcomes backed by real apps already in users’ hands.",
      serviceOf: (num: string) => `Service ${num} of 04`,
      whatYouGet: "What you get",
      bestFor: "Best for:",
    },
    clientProcess: {
      workflowEyebrow: "Simple workflow · Zero guesswork",
      workflowTitle: "How we go from idea to the App Store",
      whyEyebrow: "Why clients work with me",
      whyTitle: "Direct, dependable, and focused on real results",
      cta: "Start a conversation",
      languages: "Arabic (native) · English (intermediate)",
    },
    techWork: {
      eyebrow: "Engineering portfolio · Architecture & shipping",
      title: "Shipped systems & engineering work",
      filterLabels: {
        All: "All",
        Live: "Live",
        "React Native": "React Native",
        Flutter: "Flutter",
        "Real-Time": "Real-Time",
        Offline: "Offline",
      } as Record<TechFilter, string>,
      inspectSpec: "Inspect spec",
      cursor: "INSPECT SPEC",
      moreTitle: "More open-source work",
      privateNote: "Maat Stays commercial monorepo is private",
      github: "GitHub",
    },
    techCapabilities: {
      eyebrow: "Core engineering · Production patterns",
      title: "Architecture & engineering depth",
      patternLabel: (n: number) => `Pattern 0${n} / Data & State Flow`,
      runtimeFlow: "Typical runtime flow",
    },
    techStack: {
      eyebrow: "Toolbox · Verified production skills",
      title: "Technical stack",
      subtitle:
        "Focused on predictable cross-platform delivery across mobile, desktop, real-time data, and store operations.",
    },
    techAbout: {
      eyebrow: "Background · Team & workflow",
      agileNote:
        "Comfortable collaborating inside Agile/Scrum squads with product designers, backend engineers, and QA — from code reviews to production incident fixes. Arabic is my first language; I work in English at an intermediate level.",
      downloadCv: "Download latest CV (PDF)",
      timelineCaption: "Experience and education",
    },
    viewBridge: {
      viewingClient: "Viewing: Client Section",
      viewingTech: "Viewing: Technical Section",
      clientHeading: "Hiring an engineer or evaluating my technical depth?",
      techHeading: "Prefer a plain-English overview focused on product outcomes?",
      clientBody:
        "Switch to the Technical Section to inspect React Native & React monorepo architecture, Flutter BLoC/MVVM patterns, integrations, and open-source repos.",
      techBody:
        "Switch to the Client Section to see live app results, services offered, and the step-by-step path from idea to App Store launch.",
      toTech: "Switch to Technical Section",
      toClient: "Switch to Client Section",
    },
    caseStudy: {
      clientStory: "Client Story",
      techSpec: "Technical Spec",
      close: "Close",
      year: "Year",
      forLabel: "For",
      context: "Context",
      category: "Category",
      role: "Role",
      highlight: "Highlight",
      architecture: "Architecture",
      challenge: "The challenge",
      delivered: "What was delivered",
      engOverview: "Engineering overview",
      stack: "Stack",
      techImpl: "Technical implementation",
      screens: "Screens",
      nextProject: "Next project",
      dragCursor: "DRAG",
    },
    contact: {
      clientEyebrow: "Start a project · Cairo & Remote",
      techEyebrow: "Engineering roles & collaboration",
      clientHeading: "Ready to build your app?",
      techHeading: "Let’s ship something solid.",
      clientSub:
        "Tell me your idea in a few lines — no technical document needed. I’ll reply with clear next steps.",
      techSub:
        "Open to React Native, React, and Flutter engineering, architecture reviews, and mobile/web delivery roles.",
      copyIdle: "Copy email",
      copyDone: "Copied",
      copyFail: "Select it to copy",
      downloadCv: "Download CV",
      backToTop: "Back to top",
      recitation: "Quran recitation: Sheikh Mohamed Siddiq El-Minshawi, from",
    },
  },
  ar: {
    nav: {
      backToTop: "العودة للأعلى",
      sections: "أقسام الصفحة",
      forClients: "للعملاء",
      forTech: "للفرق التقنية",
      clientsShort: "عملاء",
      techShort: "تقني",
      work: "الأعمال",
      services: "الخدمات",
      stack: "التقنيات",
      about: "عني",
      contact: "تواصل",
      sound: "الصوت",
      playAudio: "تشغيل تلاوة سورة البقرة (الشيخ المنشاوي)",
      pauseAudio: "إيقاف تلاوة سورة البقرة (الشيخ المنشاوي)",
      motion: "الحركة",
      dark: "داكن",
      light: "فاتح",
      switchToDark: "التبديل إلى الوضع الداكن",
      switchToLight: "التبديل إلى الوضع الفاتح",
      switchLangLabel: "EN",
      switchLangAria: "Switch to English",
    },
    hero: {
      nowAt: "حاليًا في ماعت، القاهرة",
      aboutCta: "تعرّف عليّ ↓",
      portraitCursor: "عني",
      clientEyebrow: "القاهرة، مصر · مطوّر تطبيقات موبايل وويب",
      clientHeadline: "أبني تطبيقات موبايل يحب عملاؤك استخدامها كل يوم.",
      clientSub:
        "من أول شاشة حتى النشر على Google Play و App Store والويب — تطبيقات سريعة وموثوقة بشرح واضح وبعيد عن التعقيد، ومدعومة بمنتجات حقيقية.",
      clientPrimary: "شاهد أعمالي",
      clientSecondary: "ابدأ مشروعك",
      techEyebrow: "React Native · React · Flutter · TypeScript · القاهرة",
      techHeadline: "هندسة تطبيقات موبايل وويب للإنتاج. تواصل فوري، عمل بدون إنترنت، وأداء سريع.",
      techSub:
        "أعمل حاليًا في ماعت على Maat Stays داخل Nx/pnpm monorepo يجمع React 19 و React Native (Expo Router)، كما أبني تطبيقات Flutter منظمة بـ BLoC/MVVM مع محادثات فورية وتخزين محلي سريع.",
      techPrimary: "استعرض الأعمال والكود",
      techSecondary: "حساب GitHub",
      gatewayAria: "اختر القسم المناسب لك في معرض الأعمال",
      gateways: {
        client: {
          tag: "01 · عرض مبسّط لغير التقنيين",
          title: "للعملاء وأصحاب المشاريع",
          desc: "شاهد التطبيقات الحقيقية التي بنيتها، وما الذي يمكنني تنفيذه لمشروعك، وكيف نصل معًا من الفكرة إلى المتاجر.",
          meta: "الأعمال أولًا · النتائج · خطوات العمل",
        },
        technical: {
          tag: "02 · عرض هندسي وتقني",
          title: "للفرق التقنية والمطوّرين",
          desc: "استعرض معمارية React Native و React monorepo، أنظمة Flutter بـ BLoC/MVVM، مصفوفة المهارات، والمشاريع مفتوحة المصدر.",
          meta: "المواصفات · التقنيات · مستودعات GitHub",
        },
      },
      activeView: "القسم النشط",
      switchView: "انتقل للقسم",
    },
    showreel: {
      leftMeta: "عرض سريع 19 ثانية · Maat Stays وتجربة الموبايل",
      rightMeta: "اضغط للمشاهدة بالصوت",
      playReel: "تشغيل العرض",
      cursor: "شاهد العرض",
      pauseCursor: "إيقاف",
      playCursor: "تشغيل",
      pause: "إيقاف مؤقت",
      play: "تشغيل",
      mute: "كتم",
      unmute: "إلغاء الكتم",
      close: "إغلاق",
    },
    clientShowcase: {
      eyebrow: "نتائج مختارة · أعمالي تتحدث قبل الوعود",
      title: "تطبيقات حقيقية قمت ببنائها",
      subtitle:
        "ابدأ برؤية المنتجات الفعلية — تطبيقات منشورة على Google Play و App Store والويب، ومشاريع تحل مشاكل يومية حقيقية.",
      readStory: "اقرأ قصة المشروع",
      moreTitle: "تطبيقات أخرى صممتها وطوّرتها",
      projectsCount: (n: number) => `${n} مشاريع`,
      viewStory: "عرض القصة",
      cursor: "عرض القصة",
    },
    clientServices: {
      eyebrow: "الخدمات · بدون تعقيد تقني",
      title: "ماذا يمكنني أن أبني لمشروعك؟",
      subtitle:
        "بدون مصطلحات معقدة — فقط نتائج واضحة مدعومة بتطبيقات فعلية يستخدمها الناس اليوم.",
      serviceOf: (num: string) => `الخدمة ${num} من 04`,
      whatYouGet: "ما الذي ستحصل عليه",
      bestFor: "مناسبة لـ:",
    },
    clientProcess: {
      workflowEyebrow: "خطوات واضحة · بدون مفاجآت",
      workflowTitle: "كيف نحوّل فكرتك إلى تطبيق على المتاجر",
      whyEyebrow: "لماذا يختارني العملاء",
      whyTitle: "تواصل مباشر، التزام حقيقي، وتركيز على النتيجة",
      cta: "تحدث معي عن مشروعك",
      languages: "العربية (اللغة الأم) · الإنجليزية (متوسط)",
    },
    techWork: {
      eyebrow: "المعرض الهندسي · المعمارية والتنفيذ",
      title: "الأنظمة والمشاريع الهندسية",
      filterLabels: {
        All: "الكل",
        Live: "منشور",
        "React Native": "React Native",
        Flutter: "Flutter",
        "Real-Time": "تواصل فوري",
        Offline: "بدون إنترنت",
      } as Record<TechFilter, string>,
      inspectSpec: "استعرض التفاصيل",
      cursor: "استعراض تقني",
      moreTitle: "مشاريع أخرى مفتوحة المصدر",
      privateNote: "مستودع Maat Stays التجاري خاص",
      github: "GitHub",
    },
    techCapabilities: {
      eyebrow: "العمق الهندسي · أنماط الإنتاج",
      title: "المعمارية والخبرة الهندسية",
      patternLabel: (n: number) => `النمط 0${n} / تدفّق البيانات والحالة`,
      runtimeFlow: "مسار التنفيذ الفعلي",
    },
    techStack: {
      eyebrow: "الأدوات · مهارات إنتاجية مثبتة",
      title: "المهارات والتقنيات",
      subtitle:
        "تركيز على تسليم تطبيقات مستقرة وسريعة عبر الموبايل، الويب، الديسكتوب، الأنظمة الفورية، ومتاجر التطبيقات.",
    },
    techAbout: {
      eyebrow: "نبذة · العمل ضمن الفرق",
      agileNote:
        "خبرة في العمل ضمن فرق Agile/Scrum مع مصممي الواجهات ومطوّري الباك إند وفريق QA — بدءًا من مراجعات الكود وحتى إصلاح مشاكل الإنتاج. العربية لغتي الأم، وأعمل بالإنجليزية بمستوى متوسط.",
      downloadCv: "تحميل أحدث سيرة ذاتية (PDF)",
      timelineCaption: "الخبرات والتعليم",
    },
    viewBridge: {
      viewingClient: "أنت تتصفح الآن: قسم العملاء",
      viewingTech: "أنت تتصفح الآن: القسم التقني",
      clientHeading: "تبحث عن مطوّر أو تريد تقييم الجانب التقني؟",
      techHeading: "تفضّل عرضًا مبسّطًا يركّز على نتائج المنتجات؟",
      clientBody:
        "انتقل إلى القسم التقني لاستعراض معمارية React Native و React monorepo، وأنماط Flutter (BLoC/MVVM)، والتكاملات، والكود المفتوح.",
      techBody:
        "انتقل إلى قسم العملاء لمشاهدة التطبيقات المنشورة، الخدمات المتاحة، وخطوات تحويل فكرتك إلى تطبيق جاهز على المتاجر.",
      toTech: "الانتقال إلى القسم التقني",
      toClient: "الانتقال إلى قسم العملاء",
    },
    caseStudy: {
      clientStory: "قصة المشروع",
      techSpec: "المواصفات التقنية",
      close: "إغلاق",
      year: "السنة",
      forLabel: "لصالح",
      context: "السياق",
      category: "التصنيف",
      role: "الدور",
      highlight: "أبرز نتيجة",
      architecture: "المعمارية",
      challenge: "التحدي",
      delivered: "ما تم تسليمه",
      engOverview: "نظرة هندسية",
      stack: "التقنيات المستخدمة",
      techImpl: "التنفيذ التقني",
      screens: "شاشات التطبيق",
      nextProject: "المشروع التالي",
      dragCursor: "اسحب للمقارنة",
    },
    contact: {
      clientEyebrow: "ابدأ مشروعك · القاهرة وعن بُعد",
      techEyebrow: "فرص هندسية وتعاون تقني",
      clientHeading: "جاهز لبناء تطبيقك؟",
      techHeading: "لنبنِ منتجًا قويًا معًا.",
      clientSub:
        "اكتب لي فكرتك في بضعة سطور — لا تحتاج إلى مستند تقني. سأرد عليك بخطوات واضحة للبدء.",
      techSub:
        "متاح لفرص العمل الهندسي في React Native و React و Flutter، ومراجعة المعمارية وتسليم التطبيقات.",
      copyIdle: "نسخ البريد",
      copyDone: "تم النسخ",
      copyFail: "حدده للنسخ",
      downloadCv: "تحميل السيرة الذاتية",
      backToTop: "العودة للأعلى",
      recitation: "تلاوة القرآن: الشيخ محمد صديق المنشاوي، من",
    },
  },
} as const;

const arProfile = {
  ...profile,
  name: "علاء مرسي فتحي",
  role: "مطوّر تطبيقات موبايل وويب",
  city: "القاهرة",
  country: "مصر",
  bio: "أبني تطبيقات موبايل وويب متعددة المنصات باستخدام React Native و React و TypeScript و Flutter — من أول شاشة حتى الإطلاق على المتاجر. أعمل حاليًا في ماعت بالقاهرة داخل Nx/pnpm monorepo يجمع واجهات React 19 وتطبيق React Native (Expo Router) لمنصة Maat Stays.",
  clientBio:
    "أحوّل أفكار التطبيقات إلى منتجات متقنة على iOS و Android والويب تتميز بالسرعة والموثوقية وتصل فعلًا إلى متجري App Store و Google Play.",
};

const arClientStats: StatItem[] = [
  { value: "ويب · iOS · Android", label: "منصة حقيقية منشورة على كل المنصات" },
  { value: "Stripe و Paymob", label: "تكامل دفع محلي وعالمي آمن" },
  { value: "يعمل بدون إنترنت", label: "تطبيقات سريعة لا تتوقف عند انقطاع الشبكة" },
  { value: "عربي و English", label: "دعم كامل للغتين واتجاه من اليمين لليسار" },
];

const arTechStats: StatItem[] = [
  { value: "RN · React · Flutter", label: "iOS و Android والويب والديسكتوب" },
  { value: "Nx + Module Fed", label: "Monorepo و BLoC / MVVM" },
  { value: "MMKV + Hive", label: "تخزين محلي سريع وعمل بدون إنترنت" },
  { value: "OpenAPI + Stripe", label: "عقود API ومدفوعات و SDKs إنتاجية" },
];

const arClientServices: ClientService[] = [
  {
    number: "01",
    title: "تطبيقات الحجز والأسواق الإلكترونية",
    summary:
      "منصات تتيح للعملاء تصفح العروض على الخريطة، الدفع بأمان عبر Stripe أو Paymob، توثيق الهوية، والحجز بسهولة — عبر الويب و iOS و Android.",
    whatYouGet: [
      "تجربة متكاملة للعميل والمضيف والإدارة عبر الويب والموبايل",
      "دفع عبر Stripe و Paymob، خرائط Google Maps، وتوثيق هوية",
      "تسجيل دخول ميسّر وإشعارات فورية لحالة الحجز",
    ],
    bestFor: "تأجير الوحدات، السياحة، الخدمات المحلية، والمنصات متعددة الأطراف.",
    proof: { label: "شاهد Maat Stays", slug: "maat-stays" },
  },
  {
    number: "02",
    title: "تطبيقات المحادثة والتواصل الفوري",
    summary:
      "محادثات فورية ومكالمات صوت/فيديو وتنبيهات تصل في لحظتها — لتبقى على تواصل مع عملائك أو مستخدميك حتى عندما يكون التطبيق مغلقًا.",
    whatYouGet: [
      "محادثات مباشرة مع إرفاق الصور والملفات ومكالمات صوتية ومرئية",
      "إشعارات موثوقة تصل حتى عند إغلاق التطبيق",
      "خيارات دخول كضيف مجهول أو حسابات موثّقة حسب طبيعة مشروعك",
    ],
    bestFor: "الأسواق الإلكترونية، الاستشارات الطبية، خدمة العملاء، والمجتمعات.",
    proof: { label: "شاهد تجربة Pulse", slug: "pulse" },
  },
  {
    number: "03",
    title: "تطبيقات إدارة المحلات والأعمال (بدون إنترنت)",
    summary:
      "أدوات عملية لإدارة الطلبات والمخزون والطلاب والمهام اليومية — مصممة لتفتح فورًا وتستمر بالعمل بسلاسة حتى لو انقطع الإنترنت.",
    whatYouGet: [
      "يعمل بسلاسة كاملة بدون اتصال بالإنترنت",
      "لوحات متابعة واضحة وتنبيهات نقص المخزون والمبيعات اليومية",
      "دعم كامل للعربية والإنجليزية بتصميم متناسق للاتجاهين",
    ],
    bestFor: "المحلات التجارية، الفرق الصغيرة، المدرسين، وأدوات الإدارة الداخلية.",
    proof: { label: "جرّب Board System (عربي / EN)", slug: "board-system" },
  },
  {
    number: "04",
    title: "النشر على المتاجر وتحسين التجربة",
    summary:
      "تحتاج إلى تجهيز تطبيقك للنشر على Google Play و App Store، أو إضافة الوضع الداكن والدفع والخرائط وجعل كل شاشة سلسة وسريعة؟",
    whatYouGet: [
      "تجهيز وإطلاق التطبيق على Google Play و Apple App Store",
      "ربط الخرائط وبوابات الدفع والإشعارات والوضع الليلي والنهاري",
      "بنية نظيفة تسهّل إضافة المزايا والتحديثات مستقبلًا",
    ],
    bestFor: "أصحاب المشاريع عند الإطلاق الأول أو الفرق التي تطوّر تطبيقًا قائمًا.",
    proof: { label: "شاهد EduManage (فاتح / داكن)", slug: "edumanage" },
  },
];

const arProcessSteps: ProcessStep[] = [
  {
    number: "01",
    title: "وضوح الفكرة والخطة",
    detail:
      "نحوّل فكرتك إلى خطة واضحة بلغة بسيطة: الشاشات الأساسية، رحلة المستخدم، وهدف إطلاق محدد بدون أي تعقيد.",
    note: "خارطة طريق واضحة",
  },
  {
    number: "02",
    title: "معاينة تفاعلية مبكرة",
    detail:
      "تجرّب شاشات حقيقية مبكرًا على هاتفك أو متصفحك لتعطيني ملاحظاتك بينما التعديلات سهلة وسريعة.",
    note: "تقدّم ملموس سريعًا",
  },
  {
    number: "03",
    title: "بناء متكامل لكل الشاشات",
    detail:
      "الاعتماد على بنية موحّدة للموبايل والويب يوفّر الميزانية ويضمن نفس الجودة والسرعة على iPhone و Android والويب.",
    note: "iOS و Android والويب",
  },
  {
    number: "04",
    title: "الإطلاق والدعم",
    detail:
      "أجهّز نسخ الإطلاق وأتابع النشر على Google Play و App Store مع تحسين الأداء الفعلي بعد وصول المستخدمين.",
    note: "جاهز في يد عملائك",
  },
];

const arWhyChooseMe: WhyPoint[] = [
  {
    title: "منتج حقيقي منشور على الويب و iOS و Android",
    detail:
      "منصة Maat Stays تعمل بالفعل اليوم على الويب و Google Play و App Store بمدفوعات وخرائط ومستخدمين حقيقيين — وليست مجرد تصاميم تجريبية.",
  },
  {
    title: "تجربة عربية وإنجليزية أصلية",
    detail:
      "العربية لغتي الأم، لذلك أصمّم وأبني واجهات عربية من اليمين لليسار وتطبيقات ثنائية اللغة تبدو طبيعية ومريحة لكل مستخدم.",
  },
  {
    title: "تعمل مباشرة مع المنفّذ",
    detail:
      "بدون وسطاء أو فقدان تفاصيل. تتحدث مباشرة مع المطوّر الذي يخطط ويبني ويطلق منتجك خطوة بخطوة.",
  },
];

const arTechCapabilities: TechCapability[] = [
  {
    title: "معمارية Monorepo للويب والموبايل",
    detail:
      "بيئات Nx و pnpm تجمع واجهات React 19 المصغّرة (Vite + Module Federation لتطبيقات Guest و Host و Shell و Admin) مع تطبيق React Native (Expo Router) وحزم مشتركة للـ store والترجمة والـ feature flags وعقود OpenAPI.",
    pipeline: ["Nx + pnpm Workspace", "React 19 (Module Fed.)", "React Native (Expo Router)", "Shared Store & OpenAPI"],
    tools: ["TypeScript", "React 19", "React Native", "Expo Router", "Nx", "pnpm", "Vite", "Module Federation"],
    proof: { label: "استعرض مواصفات Maat Stays", slug: "maat-stays" },
  },
  {
    title: "المدفوعات وتوثيق الهوية والتواصل الفوري",
    detail:
      "تكامل حزم إنتاجية حساسة وأنظمة فورية: بوابات دفع Stripe و Paymob، مكالمات صوت/فيديو عبر Agora، توثيق الهوية Didit KYC، خرائط Google Maps، ومحادثات WebSocket/Firestore مع إشعارات FCM.",
    pipeline: ["Native SDK Bridge", "Real-Time Stream / Checkout", "Optimistic UI", "Verified Webhook / FCM"],
    tools: ["Stripe", "Paymob", "Agora", "Didit KYC", "Google Maps", "WebSocket", "Firestore", "FCM"],
    proof: { label: "استعرض مواصفات Pulse", slug: "pulse" },
  },
  {
    title: "العمل بدون إنترنت والتخزين المحلي",
    detail:
      "تخزين محلي سريع باستخدام MMKV في React Native و Hive في Flutter لتفتح التطبيقات فورًا وتعمل بكفاءة بدون شبكة، مع دعم كامل لتبديل الاتجاه بين الإنجليزية والعربية.",
    pipeline: ["MMKV / Hive Store", "Reactive State", "Adaptive Layout", "EN / AR Mirror"],
    tools: ["MMKV", "Hive", "Shared Preferences", "i18n (RTL/LTR)", "Responsive UI"],
    proof: { label: "استعرض مواصفات Board System", slug: "board-system" },
  },
  {
    title: "المعمارية النظيفة والتسليم للمتاجر",
    detail:
      "فصل واضح للطبقات عبر BLoC/Cubit/MVVM وحزم العمل المشتركة لتطوير المزايا بأمان، مدعومًا بفحوصات الأنواع و ESLint و Knip وإطلاق النسخ على Google Play و App Store.",
    pipeline: ["Presentation Layer", "BLoC / Shared Store", "Typed Contracts", "Store Release"],
    tools: ["Flutter", "Dart", "BLoC", "Cubit", "MVVM", "SOLID", "ESLint", "Knip"],
    proof: { label: "استعرض مواصفات EduManage", slug: "edumanage" },
  },
];

const arSkillGroups: SkillGroup[] = [
  {
    category: "أُطر الموبايل والويب",
    subtitle: "بناء متعدد المنصات",
    items: ["React Native", "Expo Router", "React 19", "Flutter", "TypeScript", "Dart"],
  },
  {
    category: "Monorepo و Micro-Frontends",
    subtitle: "معمارية قابلة للتوسع",
    items: ["Nx", "pnpm Workspaces", "Vite", "Module Federation", "Shared Store", "Feature Flags", "i18n"],
  },
  {
    category: "إدارة الحالة والمعمارية",
    subtitle: "كود نظيف وسهل الصيانة",
    items: ["BLoC", "Cubit", "GetX", "Clean Architecture", "MVVM", "SOLID Principles"],
  },
  {
    category: "الدفع والخرائط والـ SDKs",
    subtitle: "تكاملات إنتاجية",
    items: ["Stripe", "Paymob", "Agora", "Didit KYC", "Google Maps", "Push Notifications"],
  },
  {
    category: "الباك إند و APIs والتخزين",
    subtitle: "بيانات فورية ومحلية",
    items: ["OpenAPI / Spectral", "REST APIs", "WebSocket", "Firebase (Auth, Firestore, FCM)", "MMKV", "Hive", "Dio"],
  },
  {
    category: "الجودة والتسليم",
    subtitle: "الأدوات ونشر المتاجر",
    items: ["ESLint", "Prettier", "Knip", "Git", "Postman", "Agile / Scrum", "Google Play & App Store"],
  },
];

const arOpenSourceRepos: OpenSourceRepo[] = [
  {
    name: "Flashcard Quiz",
    context: "تدريب CodeAlpha",
    description: "تطبيق بطاقات تعليمية للاختبار الذاتي مع حفظ البطاقات محليًا على الجهاز.",
    stack: ["Flutter", "BLoC / Cubit", "Hive"],
    href: "https://github.com/alaamorsi/CodeAlpha_flashcard_quiz_app",
  },
  {
    name: "Random Quotes",
    context: "تدريب CodeAlpha",
    description: "تطبيق اقتباسات مع الحفظ والمشاركة وفحص الاتصال والعمل بدون إنترنت.",
    stack: ["Flutter", "BLoC / Cubit", "Dio", "Hive"],
    href: "https://github.com/alaamorsi/CodeAlpha_random_quote_generator_app",
  },
];

const arTimeline = [
  {
    period: "أغسطس 2025–الآن",
    what: "مطوّر موبايل وواجهات أمامية",
    where: "ماعت، القاهرة — Maat Stays (React & React Native monorepo)",
  },
  {
    period: "نوفمبر–ديسمبر 2024",
    what: "متدرّب تطوير تطبيقات",
    where: "CodeAlpha، عن بُعد",
  },
  {
    period: "2020–2024",
    what: "بكالوريوس علوم الحاسب",
    where: "كلية الحاسبات والذكاء الاصطناعي، جامعة الفيوم",
  },
];

const arProjectsBySlug: Record<
  string,
  {
    year: string;
    context: string;
    role: string;
    client: Project["client"];
    technical: Omit<Project["technical"], "tags" | "stack">;
    framesNote: string;
    linkLabels?: Record<string, string>;
  }
> = {
  "maat-stays": {
    year: "2025–الآن",
    context: "ماعت · القاهرة",
    role: "مطوّر موبايل وواجهات أمامية",
    client: {
      category: "السياحة والحجوزات · ويب و iOS و Android",
      tagline: "منصة حجوزات واحدة للضيوف والمضيفين والإدارة — عبر الويب و iOS و Android.",
      brief:
        "تتيح منصة Maat Stays للمسافرين استكشاف الوحدات والتواصل مع المضيفين وحجز الإقامات في مصر، بينما توفّر للمضيفين والإدارة أدوات مخصصة لإدارة العقارات. بُنيت كمنصة موحّدة تشمل الدفع المحلي والعالمي وتوثيق الهوية والبحث على الخريطة.",
      outcomes: [
        "تجربة موحّدة للضيف والمضيف والإدارة عبر الويب و iOS و Android من قاعدة كود مترابطة",
        "دفع سلس يدعم Stripe و Paymob، بالإضافة إلى توثيق الهوية Didit وخرائط Google Maps",
        "تواصل فوري عبر Agora وتخزين محلي سريع ودعم متعدد اللغات",
      ],
      highlightMetric: "منشور على الويب و iOS و Android",
    },
    technical: {
      architecture: "Nx · pnpm Monorepo · React 19 · React Native (Expo Router) · TypeScript",
      summary:
        "Monorepo متعدد التطبيقات يوحّد واجهات React 19 المصغّرة (\u2066@maat/shell\u2069 و \u2066@maat/guest\u2069 و \u2066@maat/host\u2069 و \u2066@maat/admin\u2069 عبر Vite Module Federation) مع تطبيق موبايل React Native + Expo Router وحزم store مشتركة وخدمات موثّقة بـ OpenAPI.",
      built: [
        "التطوير داخل Nx + pnpm monorepo مع مشاركة حزم العمل (store و i18n و feature-flags) بين واجهات React 19 (Vite + Module Federation) وتطبيق React Native (Expo Router و TypeScript)",
        "تكامل خدمات الإنتاج للموبايل والتجارة: مدفوعات Stripe و Paymob، مكالمات Agora الصوتية والمرئية، توثيق الهوية Didit KYC، خرائط Google Maps، وتخزين MMKV السريع",
        "ضمان الجودة عبر فحص عقود OpenAPI / Spectral وإعدادات ESLint المخصصة وتحليل Knip واختبارات TypeScript للتطبيق",
      ],
    },
    framesNote:
      "صفحات عامة من maatstays.com في ديسمبر 2026. جزء من منصة Maat Stays المبنية بـ React و React Native monorepo والمتاحة على الويب و Google Play و App Store.",
    linkLabels: {
      "Google Play": "متجر Google Play",
      "App Store": "متجر App Store",
    },
  },
  pulse: {
    year: "2025",
    context: "مشروع شخصي",
    role: "تصميم وتطوير",
    client: {
      category: "الرعاية الصحية والمحادثات · تطبيق عربي",
      tagline: "اسأل طبيبًا بخصوصية تامة دون الكشف عن هويتك.",
      brief:
        "بعض الأسئلة الصحية يصعب طرحها علنًا أو ربطها باسمك الشخصي. يتيح Pulse للمرضى مراسلة أطباء موثّقين بهوية مجهولة تمامًا بدون تسجيل أو بيانات شخصية، مع تمكين الأطباء من تنظيم المحادثات وبناء الثقة عبر التقييمات.",
      outcomes: [
        "يبدأ المريض المحادثة كضيف مجهول خلال ثوانٍ بدون أي بيانات شخصية",
        "حسابات أطباء موثّقة مع ردود فورية وتقييمات وبحث ذكي حسب التخصص",
        "واجهة عربية أصيلة من اليمين لليسار مصممة للراحة والوضوح",
      ],
      highlightMetric: "محادثة فورية مجهولة الهوية",
    },
    technical: {
      architecture: "BLoC · MVVM · Firestore وتخزين محلي",
      summary:
        "تطبيق محادثات طبية عربي ثنائي الأطراف يفصل بين دخول الضيوف وحسابات الأطباء الموثّقة، مع بث فوري للمحادثات عبر Firestore وتخزين محلي بـ Hive.",
      built: [
        "تسجيل دخول كضيف للمرضى وحسابات موثّقة بالبريد الإلكتروني للأطباء",
        "محادثة فورية عبر Cloud Firestore مع الإشعارات واستعلامات تقييم الأطباء",
        "بحث وتصفية بالاسم أو التخصص أو التقييم داخل واجهة عربية RTL متكاملة",
      ],
    },
    framesNote: "شاشات حقيقية من التطبيق ببيانات تجريبية.",
    linkLabels: { "Code on GitHub": "الكود على GitHub" },
  },
  "board-system": {
    year: "2026",
    context: "مشروع شخصي",
    role: "تصميم وتطوير",
    client: {
      category: "إدارة الأعمال · موبايل وديسكتوب",
      tagline: "طلبات المحل والمخزون والمبيعات في شاشة واحدة — حتى بدون إنترنت.",
      brief:
        "أصحاب المحلات يضيعون وقتًا طويلًا بين الدفاتر والرسائل وجداول البيانات — وانقطاع الإنترنت لا يجب أن يوقف البيع. يجمع Board System المخزون والطلبات وتنبيهات النقص والمبيعات اليومية على الجهاز مباشرة بالعربية والإنجليزية.",
      outcomes: [
        "يعمل بالكامل بدون إنترنت لتستمر الطلبات حتى عند انقطاع الشبكة",
        "متابعة المخزون وتنبيهات قرب النفاد والطلبات والإيرادات اليومية من لوحة واحدة",
        "تطبيق واحد يعمل بسلاسة على الهاتف والديسكتوب مع تبديل فوري بين العربية والإنجليزية",
      ],
      highlightMetric: "بدون إنترنت + عربي/EN",
      interactiveBadge: "مقارنة عربي / EN بالداخل",
    },
    technical: {
      architecture: "BLoC · قاعدة بيانات Hive · واجهة متجاوبة RTL/LTR",
      summary:
        "نظام إدارة مخزون وطلبات يعمل بدون إنترنت من قاعدة كود Flutter واحدة تتكيّف من الموبايل حتى شاشات الديسكتوب مع دعم كامل للغتين والاتجاهين.",
      built: [
        "تخزين محلي أولًا للمخزون والطلبات وتنبيهات النقص وتحليلات الإيرادات عبر Hive",
        "عكس كامل للواجهة والترجمة بين الإنجليزية (LTR) والعربية (RTL)",
        "تصميم متجاوب يعمل على الموبايل والديسكتوب من نفس الكود",
      ],
    },
    framesNote: "شاشات حقيقية من التطبيق ببيانات تجريبية.",
    linkLabels: { "Code on GitHub": "الكود على GitHub" },
  },
  edumanage: {
    year: "2024",
    context: "مشروع شخصي",
    role: "تصميم وتطوير",
    client: {
      category: "التعليم · مساعد للمدرّس",
      tagline: "كل طلابك ومواعيدك ودرجاتك وملفاتك في مكان واحد هادئ ومنظم.",
      brief:
        "يضطر المدرّسون لتشتيت قوائم الطلاب ودرجات الامتحانات وجداول الحصص والملفات بين الدفاتر والمحادثات. يجمع EduManage الجانب الإداري للتدريس في تطبيق موبايل واحد بوضعين نهاري وداكن مريحين.",
      outcomes: [
        "وصول فوري لأي طالب أو نتيجة امتحان أو مجموعة حصص خلال ثوانٍ",
        "تنظيم جدول الحصص والملاحظات وملفات PDF القابلة للطباعة مع نسخ سحابي",
        "وضع داكن مدمج وتأكيد البريد واستعادة كلمة المرور بسهولة",
      ],
      highlightMetric: "وضع فاتح وداكن",
      interactiveBadge: "مقارنة فاتح / داكن بالداخل",
    },
    technical: {
      architecture: "Cubit · خدمات Firebase · Shared Preferences",
      summary:
        "تطبيق إنتاجية للمدرّسين يدمج Firebase Auth والتخزين السحابي للملفات وفهرسة بحث الطلاب مع حفظ تفضيلات الثيم محليًا.",
      built: [
        "تصنيف الطلاب حسب المرحلة الدراسية مع بحث فوري وتسجيل درجات الامتحانات",
        "منظّم لجدول الدروس والملاحظات وتخزين سحابي للملفات جاهز للطباعة",
        "توثيق البريد الإلكتروني واستعادة كلمة المرور وحفظ الوضع الفاتح/الداكن",
      ],
    },
    framesNote: "شاشات حقيقية من التطبيق ببيانات تجريبية.",
    linkLabels: { "Code on GitHub": "الكود على GitHub" },
  },
  befit: {
    year: "2024",
    context: "تدريب CodeAlpha",
    role: "متدرّب تطوير تطبيقات",
    client: {
      category: "الصحة واللياقة · تمارين موجّهة",
      tagline: "يعرض لك طريقة التمرين الصحيحة، ثم يحسب تقدّمك تلقائيًا.",
      brief:
        "البدء في روتين رياضي يصبح صعبًا عندما لا تعرف أداء كل تمرين أو مدى تقدّمك. يوجّه BeFit المستخدمين عبر تمارين مقسّمة حسب عضلات الجسم مع تسجيل تلقائي للجلسات والدقائق والسعرات.",
      outcomes: [
        "دليل تمارين واضح ومقسّم إلى ست مجموعات عضلية",
        "خطتان جاهزتان (يومية وكامل الجسم) للبدء فورًا",
        "حفظ إجمالي التمارين وملخص النشاط الأسبوعي مرتبطًا بحساب المستخدم",
      ],
      highlightMetric: "6 مجموعات عضلية + إحصائيات",
    },
    technical: {
      architecture: "Cubit · Firebase Auth/Firestore · REST API",
      summary:
        "تطبيق تتبع تمارين متعددة المنصات ضمن تدريب CodeAlpha، يجمع بيانات التمارين من REST API مع حفظ نشاط المستخدم في Firestore.",
      built: [
        "دليل تمارين ديناميكي لست مناطق بالجسم يتم تحميله من REST API",
        "خطتان تدريبيتان جاهزتان (يومي وكامل الجسم) مع شاشة إعداد أولية",
        "حفظ نشاط المستخدم (عدد التمارين والدقائق والسعرات) ومزامنته مع Firestore",
      ],
    },
    framesNote: "شاشات حقيقية من التطبيق ببيانات تجريبية.",
    linkLabels: { "Code on GitHub": "الكود على GitHub" },
  },
};

export function getLocalizedData(lang: Lang) {
  if (lang === "en") {
    return {
      profile,
      clientStats,
      techStats,
      clientServices,
      processSteps,
      whyChooseMe,
      techCapabilities,
      skillGroups,
      openSourceRepos,
      timeline,
    };
  }
  return {
    profile: arProfile,
    clientStats: arClientStats,
    techStats: arTechStats,
    clientServices: arClientServices,
    processSteps: arProcessSteps,
    whyChooseMe: arWhyChooseMe,
    techCapabilities: arTechCapabilities,
    skillGroups: arSkillGroups,
    openSourceRepos: arOpenSourceRepos,
    timeline: arTimeline,
  };
}

export function getLocalizedProjects(lang: Lang): Project[] {
  if (lang === "en") return projects;
  return projects.map((project) => {
    const tr = arProjectsBySlug[project.slug];
    if (!tr) return project;
    return {
      ...project,
      year: tr.year,
      context: tr.context,
      role: tr.role,
      client: tr.client,
      technical: {
        ...project.technical,
        ...tr.technical,
      },
      framesNote: tr.framesNote,
      links: project.links.map((link) => ({
        ...link,
        label: tr.linkLabels?.[link.label] ?? link.label,
      })),
    };
  });
}
