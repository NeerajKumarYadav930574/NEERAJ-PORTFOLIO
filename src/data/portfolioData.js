export const PROFILE = {
  name: 'Neeraj Kumar Yadav',
  shortName: 'Neeraj',
  role: 'CS Student · Full-Stack, AI/ML & Fintech Developer',
  college: 'VIT Bhopal',
  collegeFull: 'VIT Bhopal University',
  degree: 'B.Tech in Computer Science (2025 – Ongoing)',
  location: 'Lucknow / Bhopal, India',
  motto: "It's not over until I win.",
  email: 'neerajkumar930574@gmail.com',
  phone: '9305745702',
  githubUrl: 'https://github.com/NeerajKumarYadav930574',
  githubHandle: 'github.com/NeerajKumarYadav930574',
  linkedinUrl: 'https://www.linkedin.com/in/neeraj-kumar-062901309/',
  linkedinHandle: 'linkedin.com/in/neeraj-kumar-062901309/',
  portraitUrl: '/images/neeraj-portrait.jpg',
  avatarUrl: 'https://avatars.githubusercontent.com/u/245502078?v=4',
  repoCount: 14,
};

export const PROJECTS = [
  {
    id: 'cyberforge',
    title: 'CyberForge',
    shortDesc: 'Adaptive AI banking fraud prevention with behavioral biometrics & ESP32 MFA',
    year: '2026',
    category: 'Fintech & Security',
    image: '/images/cyberforge.jpg',
    gallery: ['/images/sentinel.jpg', '/images/cyberforge.jpg', '/images/kavach.jpg'],
    glow: 'rgba(217, 255, 47, 0.45)',
    github: 'https://github.com/arush89013/cyberforge',
    live: 'https://cyberforge-kappa.vercel.app',
    description:
      'End-to-end banking fraud prevention and adaptive MFA platform combining 8-dimension behavioral biometrics, Isolation Forest anomaly detection, impossible-travel checks, and physical ESP32 hardware sentinel approval.',
    highlights: [
      '8-dimension AI risk engine with scikit-learn Isolation Forest anomaly detection',
      'Zero-friction step-up MFA: Auto-Approve → Email OTP → ESP32 Hardware Approval → Block',
      'Keystroke flight/dwell-time behavioral biometrics & Haversine impossible-travel detection',
      'Fernet encryption, SHA-256/bcrypt hashing, and tamper-evident audit logging',
    ],
    tags: ['Python', 'FastAPI', 'Isolation Forest', 'MySQL', 'C++ / ESP32', 'JavaScript'],
  },
  {
    id: 'cliniq-plus',
    title: 'CLINIQ+',
    shortDesc: 'IIT Bombay Health-a-thon 2026 Special Recognition (₹1L Prize) · AI diabetes platform',
    year: '2026',
    category: 'AI / ML',
    image: '/images/cliniq-plus.jpg',
    gallery: ['/images/silent-guard.jpg', '/images/cliniq-plus.jpg', '/images/skycast-pro.jpg'],
    glow: 'rgba(16, 185, 129, 0.42)',
    github: 'https://github.com/NeerajKumarYadav930574',
    description:
      'Award-winning centralized AI-powered clinical support platform presented at Health-a-thon 2026, IIT Bombay (Top 30 Finalist, Special Recognition & ₹1,00,000 cash prize). Helps doctors monitor diabetes patients effortlessly—bringing patient records, HbA1c trends, diabetes types, kidney-risk insights, reports, and analytics into one calm interface.',
    highlights: [
      'Special Recognition & ₹1,00,000 cash prize at Health-a-thon 2026, IIT Bombay (Top 30 Finalist)',
      'Centralized clinician dashboard consolidating patient histories & lab trends',
      'HbA1c progression curves and automated kidney-risk analytics views',
      'Built to strengthen collaboration between patients and healthcare professionals',
    ],
    tags: ['IIT Bombay ₹1L', 'AI / ML', 'Python', 'Analytics', 'Healthcare UI', 'Dashboards'],
  },
  {
    id: 'sentinel',
    title: 'Sentinel Token',
    shortDesc: 'Real-time digital banking fraud scoring with physical ESP32 hardware approval',
    year: '2026',
    category: 'Fintech & Security',
    image: '/images/sentinel.jpg',
    gallery: ['/images/cyberforge.jpg', '/images/sentinel.jpg', '/images/cloudfrontier.jpg'],
    glow: 'rgba(217, 255, 47, 0.38)',
    github: 'https://github.com/NeerajKumarYadav930574/bank-authentication-hardware-token',
    live: 'https://bank-authentication-hardware-token.vercel.app',
    description:
      'AI-powered digital banking defense system that scores every login and transaction in real time (0–100). Low risk clears instantly, medium triggers OTP, and high risk pushes a 30-second 6-digit approval prompt to a NodeMCU ESP32 OLED hardware token.',
    highlights: [
      'Real-time 0–100 risk engine checking device ID, location, velocity & recipient trust',
      'MicroPython ESP32 hardware token with 0.96" I2C OLED & tactile button approval',
      'Weighted transaction scoring: pattern (30%), device (25%), recipient (30%), velocity (15%)',
      'Short press approves, 2s hold rejects, 60s timeout auto-rejects high-risk transfers',
    ],
    tags: ['Python', 'JavaScript', 'MicroPython', 'ESP32', 'Risk Engine'],
  },
  {
    id: 'silent-guard',
    title: 'Silent Guard',
    shortDesc: 'Passive NLP mental health distress detection with explainable risk scoring',
    year: '2026',
    category: 'AI / ML',
    image: '/images/silent-guard.jpg',
    gallery: ['/images/cliniq-plus.jpg', '/images/silent-guard.jpg', '/images/phishing-detector.jpg'],
    glow: 'rgba(34, 197, 94, 0.36)',
    github: 'https://github.com/NeerajKumarYadav930574/silent_guard',
    description:
      'Hackathon-built AI early-intervention prototype that detects hidden mental distress before a user asks for help using NLP sentiment scoring, behavioral patterns, dynamic Low/Medium/High risk levels, and explainable triggering-factor alerts.',
    highlights: [
      'Live chat monitor with dynamic Low / Medium / High distress risk panel',
      'Explainable rule-based + sentiment insights showing exact triggering phrases',
      'Anonymous global analytics dashboard (/dashboard) for trend visibility',
      'Full-stack TypeScript monorepo with React, Vite, Express 5, Drizzle & PostgreSQL',
    ],
    tags: ['TypeScript', 'React', 'Express 5', 'NLP / TextBlob', 'PostgreSQL', 'Tailwind'],
  },
  {
    id: 'cloudfrontier',
    title: 'CloudFrontier',
    shortDesc: 'Intelligent failed-payment recovery platform with Razorpay webhook analytics',
    year: '2026',
    category: 'Fintech & Security',
    image: '/images/cloudfrontier.jpg',
    gallery: ['/images/fintrack.jpg', '/images/cloudfrontier.jpg', '/images/cyberforge.jpg'],
    glow: 'rgba(217, 255, 47, 0.35)',
    github: 'https://github.com/NeerajKumarYadav930574/CloudFrontier',
    description:
      'Fintech payment-recovery platform that ingests Razorpay webhook events, classifies failed payments, predicts recoverability, and intelligently recommends the next-best retry or recovery action.',
    highlights: [
      'Razorpay webhook ingestion & automated failure-reason classification',
      'Recoverability scoring engine recommending optimal next-best actions',
      'Modern FastAPI + SQLAlchemy + PostgreSQL backend paired with Next.js UI',
      'Containerized Docker Compose workflow with idempotent demo seeding',
    ],
    tags: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'skycast-pro',
    title: 'SkyCast Pro',
    shortDesc: 'Modern weather forecasting dashboard with live OpenWeather API insights',
    year: '2026',
    category: 'Full-Stack',
    image: '/images/skycast-pro.jpg',
    gallery: ['/images/cliniq-plus.jpg', '/images/skycast-pro.jpg', '/images/silent-guard.jpg'],
    glow: 'rgba(56, 189, 248, 0.32)',
    github: 'https://github.com/NeerajKumarYadav930574/SkyCast-Pro',
    live: 'https://sky-cast-pro-zeta.vercel.app/',
    description:
      'Clean dark-themed weather dashboard powered by Python and the OpenWeather API, delivering real-time atmospheric conditions, city search, °C/°F switching, wind/humidity/pressure telemetry, and 5-day forecasts.',
    highlights: [
      'Real-time OpenWeather API integration with live city search',
      '5-day forecast breakdown with temperature unit toggle (°C / °F)',
      'Tracks wind speed, humidity, visibility, and air pressure stats',
      'Deployed live web preview alongside Python/CustomTkinter desktop version',
    ],
    tags: ['Python', 'REST API', 'OpenWeather', 'CustomTkinter', 'Vercel'],
  },
  {
    id: 'kavach',
    title: 'Kavach Scam Risk',
    shortDesc: 'Bilingual digital payment scam analyzer with live call-risk speech detection',
    year: '2026',
    category: 'Fintech & Security',
    image: '/images/kavach.jpg',
    gallery: ['/images/sentinel.jpg', '/images/kavach.jpg', '/images/cyberforge.jpg'],
    glow: 'rgba(217, 255, 47, 0.4)',
    github: 'https://github.com/NeerajKumarYadav930574/Kavach-Scam-Risk-Analysis',
    description:
      'Interactive digital payment scam detection & social-engineering analyzer helping everyday users score suspicious UPI/bank transfers before paying—complete with live Web Speech API call detection and bilingual English/Hindi UI.',
    highlights: [
      '0–100 scam risk score checking unknown payees, high amounts & screen-share apps',
      'Live browser Speech Recognition to detect scam-call stages in real time',
      'Bilingual English / Hindi interface with spoken audio warning synthesis',
      'Payee network visualization, guardian alerts, and interactive analytics',
    ],
    tags: ['JavaScript', 'HTML5 / CSS3', 'Web Speech API', 'Rule Engine', 'Bilingual UI'],
  },
  {
    id: 'phishing-detector',
    title: 'Phishing Detector',
    shortDesc: 'ML/NLP email & spam phishing classifier using TF-IDF & Naive Bayes',
    year: '2026',
    category: 'AI / ML',
    image: '/images/phishing-detector.jpg',
    gallery: ['/images/silent-guard.jpg', '/images/phishing-detector.jpg', '/images/sentinel.jpg'],
    glow: 'rgba(16, 185, 129, 0.38)',
    github: 'https://github.com/NeerajKumarYadav930574/email-phising-detector',
    live: 'https://email-phising-detector.vercel.app',
    description:
      'Explainable Machine Learning and NLP classification engine trained to flag spam and phishing emails with fraud probability percentages, regex malicious URL checks, and suspicious keyword highlighting.',
    highlights: [
      'TF-IDF vectorizer (unigrams + bigrams) paired with Multinomial Naive Bayes',
      'Outputs percentage fraud probability & highlights suspicious trigger words',
      'Regex-powered malicious URL extraction and risk inspection',
      'Serialized scikit-learn pipeline deployed with live Vercel interface',
    ],
    tags: ['Python', 'scikit-learn', 'NLP', 'TF-IDF', 'Naive Bayes', 'Vercel'],
  },
];

export const HERO_STRIP = [
  { img: '/images/cyberforge.jpg', label: 'CyberForge' },
  { img: '/images/cliniq-plus.jpg', label: 'CLINIQ+' },
  { img: '/images/kavach.jpg', label: 'Kavach' },
  { img: '/images/silent-guard.jpg', label: 'Silent Guard' },
  { img: '/images/cloudfrontier.jpg', label: 'CloudFrontier' },
  { img: '/images/phishing-detector.jpg', label: 'Phishing Detector' },
  { img: '/images/sentinel.jpg', label: 'Sentinel' },
  { img: '/images/skycast-pro.jpg', label: 'SkyCast Pro' },
];

export const CAPABILITIES = [
  {
    num: '01',
    title: 'Full-Stack Web',
    subtitle: 'Python · React · APIs',
    desc: 'Building responsive, fast web applications with clean UI architecture, REST APIs, and relational/NoSQL databases.',
    tags: ['Flask', 'FastAPI', 'React', 'JavaScript', 'SQL & PostgreSQL'],
    highlightTag: 'FastAPI',
    preview: '/images/cliniq-plus.jpg',
  },
  {
    num: '02',
    title: 'AI / ML & NLP',
    subtitle: 'Intelligent Scoring',
    desc: 'Designing practical machine learning pipelines—from Isolation Forest anomaly detection and TF-IDF phishing classifiers to explainable NLP risk scoring.',
    tags: ['Python', 'scikit-learn', 'TextBlob', 'TF-IDF', 'Explainable AI'],
    highlightTag: 'Explainable AI',
    preview: '/images/phishing-detector.jpg',
  },
  {
    num: '03',
    title: 'Fintech & Security',
    subtitle: 'Fraud Prevention',
    desc: 'Protecting payments and logins with behavioral biometrics, impossible-travel checks, scam-call detection, and ESP32 hardware MFA tokens.',
    tags: ['Risk Engines', 'Biometrics', 'ESP32 OLED', 'Razorpay', 'Zero Trust'],
    highlightTag: 'ESP32 OLED',
    preview: '/images/kavach.jpg',
  },
  {
    num: '04',
    title: 'DSA & Core CS',
    subtitle: 'Strong Foundations',
    desc: 'Solving algorithmic challenges across Python, C++, and Java backed by verified HackerRank certifications and B.Tech CSE coursework at VIT Bhopal.',
    tags: ['Python', 'C++', 'Java', 'Algorithms', 'Problem Solving'],
    highlightTag: 'Problem Solving',
    preview: '/images/sentinel.jpg',
  },
  {
    num: '05',
    title: 'Open Source',
    subtitle: 'Community & Tooling',
    desc: 'Active GSSoC 2026 Ambassador contributing to open-source communities, clean Git workflows, and collaborative hackathon repositories.',
    tags: ['GSSoC 2026', 'Git & GitHub', 'Docker', 'Hackathons'],
    highlightTag: 'GSSoC 2026',
    preview: '/images/cloudfrontier.jpg',
  },
  {
    num: '06',
    title: 'Rapid Prototyping',
    subtitle: 'Hackathon MVPs',
    desc: 'Turning ambitious hackathon ideas into working, deployed Vercel and Render prototypes under tight deadlines.',
    tags: ['Vercel', 'Render', 'Bootstrap', 'Tailwind CSS', 'Live Demos'],
    highlightTag: 'Live Demos',
    preview: '/images/skycast-pro.jpg',
  },
];

export const HIGHLIGHTS = [
  {
    id: 'iit-bombay',
    label: 'IIT Bombay',
    eyebrow: 'National Recognition · ₹1,00,000 Prize',
    quote:
      'Our team received Special Recognition and a ₹1,00,000 cash prize at Health-a-thon 2026, IIT Bombay (28 Nov 2026)—shortlisted among the Top 30 finalist teams for ClinIQ, supporting real-world collaboration between patients and healthcare professionals.',
    meta: 'TOP 30 FINALIST · SPECIAL RECOGNITION · ₹1,00,000 · IIT BOMBAY',
    linkLabel: 'View credentials on LinkedIn',
    linkUrl: 'https://www.linkedin.com/in/neeraj-kumar-062901309/',
  },
  {
    id: 'pinnacle',
    label: 'Pinnacle Labs',
    eyebrow: 'Internship Experience',
    quote:
      'Completed a Python Developer Internship at Pinnacle Labs—shipping application-oriented programming tasks that sharpened core Python architecture, problem solving, and end-to-end delivery.',
    meta: 'PYTHON DEVELOPER INTERN · PINNACLE LABS',
    linkLabel: 'View GitHub work',
    linkUrl: 'https://github.com/NeerajKumarYadav930574',
  },
  {
    id: 'gssoc',
    label: 'GSSoC 2026',
    eyebrow: 'Open Source Leadership',
    quote:
      'Selected as a GirlScript Summer of Code (GSSoC) 2026 Ambassador—championing open-source collaboration, mentoring peers, and building public repositories on GitHub.',
    meta: 'AMBASSADOR · OPEN SOURCE COMMUNITY',
    linkLabel: 'Explore repositories',
    linkUrl: 'https://github.com/NeerajKumarYadav930574?tab=repositories',
  },
  {
    id: 'vit',
    label: 'VIT Bhopal',
    eyebrow: 'Academic Foundation',
    quote:
      'Pursuing B.Tech in Computer Science Engineering at VIT Bhopal University (2025 – Ongoing), focused on Data Structures, Web Development, AI/ML, and Cybersecurity.',
    meta: 'B.TECH CSE · VIT BHOPAL · 2025 – ONGOING',
    linkLabel: 'View credentials on LinkedIn',
    linkUrl: 'https://www.linkedin.com/in/neeraj-kumar-062901309/',
  },
  {
    id: 'hackerrank',
    label: 'Certifications',
    eyebrow: 'Verified Skills',
    quote:
      'Certified by HackerRank in Problem Solving and Python (Basics & Intermediate), alongside VIT Bhopal Python Problem Solving and Fundamentals of AI/ML certifications.',
    meta: 'HACKERRANK · AI/ML · PYTHON',
    linkLabel: 'See featured projects',
    linkUrl: '#work',
  },
  {
    id: 'hackathons',
    label: 'Hackathons',
    eyebrow: 'Real-World Builds',
    quote:
      'Built and shipped real hackathon prototypes including CyberForge (live on Vercel), Sentinel Hardware Token, Silent Guard, Kavach Scam Risk, and FinTrack—bridging AI, fintech, and social impact.',
    meta: 'CYBERFORGE · SENTINEL · SILENT GUARD · FINTRACK',
    linkLabel: 'Try live CyberForge demo',
    linkUrl: 'https://cyberforge-kappa.vercel.app',
  },
];

export const FAQS = [
  {
    num: '01',
    q: 'What roles or internships is Neeraj currently open to?',
    a: 'I am actively open to Software Engineering, Python/Backend, Full-Stack Web, and AI/ML internships, as well as open-source collaborations and hackathon teams.',
  },
  {
    num: '02',
    q: 'Which projects best demonstrate his engineering skills?',
    a: 'CyberForge (AI fraud prevention + FastAPI + ESP32 hardware MFA, deployed live on Vercel), Sentinel Hardware Token (real-time login/transaction risk scoring), Silent Guard (TypeScript + NLP distress monitoring), Kavach Scam Risk, and CloudFrontier (Razorpay payment recovery).',
  },
  {
    num: '03',
    q: 'What is his primary tech stack?',
    a: 'Languages: Python, C++, Java, JavaScript, TypeScript, SQL, HTML/CSS. Frameworks & Tools: Flask, FastAPI, React, Next.js, Express, Tailwind CSS, scikit-learn, TextBlob, MySQL, PostgreSQL, Docker, Git, and GitHub.',
  },
  {
    num: '04',
    q: 'What experience and certifications does he hold?',
    a: 'Python Developer Intern at Pinnacle Labs, GSSoC 2026 Ambassador, HackerRank certified in Problem Solving & Python (Basics/Intermediate), Fundamentals of AI/ML, and VIT Bhopal Introduction to Problem Solving using Python.',
  },
  {
    num: '05',
    q: 'How can recruiters or collaborators get in touch quickly?',
    a: 'Email neerajkumar930574@gmail.com, call/WhatsApp +91 9305745702, or connect directly on LinkedIn and GitHub. I usually respond within 24 hours.',
  },
];

/* Structured Resume Data (zero CGPA/marks anywhere) */
export const RESUME_DATA = {
  headline: 'Computer Science Student | Java, C++, Python | Web Development | Fintech & AI/ML Enthusiast',
  summary:
    'Computer Science undergraduate at VIT Bhopal passionate about building secure, scalable, and intelligent software across Full-Stack Web Development, AI/ML, Cybersecurity, and Fintech.',
  education: [
    {
      degree: 'B.Tech (Computer Science)',
      school: 'VIT Bhopal University',
      period: '2025 – Ongoing',
    },
    {
      degree: 'Class XII (Senior Secondary)',
      school: 'Army Public School Nehru Road, Lucknow',
      period: '2024',
    },
    {
      degree: 'Class X (Secondary)',
      school: 'Army Public School Nehru Road, Lucknow',
      period: '2022',
    },
  ],
  experience: [
    {
      role: 'Python Developer Intern',
      org: 'Pinnacle Labs',
      desc: 'Worked on application-oriented Python programming tasks, strengthening core fundamentals, problem solving, and end-to-end project development.',
    },
    {
      role: 'GSSoC 2026 Ambassador',
      org: 'GirlScript Summer of Code',
      desc: 'Open-source community ambassador driving collaboration, contributor onboarding, and public repository development.',
    },
  ],
  projects: [
    {
      name: 'CLINIQ+',
      desc: 'AI-powered healthcare dashboard for diabetes monitoring, HbA1c trends, kidney-risk insights, and patient analytics.',
    },
    {
      name: 'CyberForge',
      desc: 'Adaptive banking fraud prevention platform with Isolation Forest ML, behavioral biometrics, and ESP32 hardware MFA.',
    },
    {
      name: 'Silent Guard',
      desc: 'Passive NLP mental health distress detection prototype with dynamic risk scoring and explainable alerts.',
    },
    {
      name: 'Sentinel',
      desc: 'Real-time digital banking fraud scoring paired with an ESP32 OLED hardware approval token.',
    },
    {
      name: 'CloudFrontier',
      desc: 'Razorpay failed-payment recovery engine predicting recoverability and next-best retry actions.',
    },
    {
      name: 'Kavach Scam Risk',
      desc: 'Bilingual digital payment scam analyzer with live Web Speech API call-scam risk detection.',
    },
  ],
  skills: {
    Languages: 'Python, C++, Java, JavaScript, TypeScript, HTML, CSS, SQL',
    'Frameworks & Tools': 'Flask, FastAPI, React, Next.js, Tailwind CSS, Bootstrap, TextBlob, scikit-learn, Docker, Git, GitHub',
    Areas: 'Data Structures & Algorithms, Full-Stack Web, AI/ML & NLP, Fintech Security, Hackathons',
  },
  certifications: [
    'Health-a-thon 2026, IIT Bombay — Special Recognition & ₹1,00,000 Cash Prize (Top 30 Finalist, ClinIQ)',
    'HackerRank — Problem Solving & Python (Basics / Intermediate)',
    'VIT Bhopal — Introduction to Problem Solving using Python',
    'Fundamentals of AI / ML Certification',
    'GSSoC 2026 Ambassador & Open-Source Community Involvement',
    'Hackathons — CyberForge, Silent Guard, Kavach, FinTrack',
  ],
  languages: 'English, Hindi',
};
