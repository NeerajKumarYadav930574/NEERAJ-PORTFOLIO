import { PROFILE, PROJECTS, RESUME_DATA } from './portfolioData';

/* Personalized multi-intent knowledge-retrieval engine answering ANY natural question about Neeraj.
   No invented facts—strictly grounded in Neeraj's verified resume, GitHub, and IIT Bombay post. */

const KNOWLEDGE_BASE = [
  {
    id: 'greeting',
    priority: 1,
    patterns: [/\b(hi|hello|hey|yo|namaste|hola|sup|good morning|good evening|good afternoon)\b/i],
    answer: () =>
      `Hey! I'm Neeraj's personal portfolio assistant. Ask me literally anything about Neeraj—his IIT Bombay ₹1,00,000 win, projects like CyberForge or ClinIQ+, skills, internship, VIT Bhopal life, resume, or how to reach him!`,
  },
  {
    id: 'identity',
    priority: 2,
    patterns: [
      /\bwho (is|are) (he|neeraj|you)\b/i,
      /\btell me about (neeraj|him|yourself)\b/i,
      /\bintroduce\b/i,
      /\babout neeraj\b/i,
      /\bbio\b/i,
      /\bsummary\b/i,
      /\bfull name\b/i,
    ],
    answer: () =>
      `Neeraj Kumar Yadav is a Computer Science undergrad at VIT Bhopal University (2025–Ongoing), Python Developer Intern at Pinnacle Labs, and GSSoC 2026 Ambassador. He builds full-stack web apps, AI/ML pipelines, and fintech fraud-detection tools—and his team won Special Recognition + ₹1,00,000 at Health-a-thon 2026, IIT Bombay for ClinIQ.`,
  },
  {
    id: 'iit-bombay',
    priority: 4,
    patterns: [
      /iit/i,
      /bombay/i,
      /health[\s-]?a[\s-]?thon/i,
      /1,?00,?000|1\s?lakh|lakh|cash prize|prize|award|won|win|achievement|recognition|top\s?30|finalist|biggest/i,
    ],
    answer: () =>
      `Neeraj's biggest recent milestone: Special Recognition + a ₹1,00,000 cash prize at Health-a-thon 2026, held at IIT Bombay (28 November 2026)! His team was shortlisted among the Top 30 finalist teams for ClinIQ—an AI healthcare solution connecting patients and doctors.`,
  },
  {
    id: 'cliniq',
    priority: 4,
    patterns: [/cliniq|diabet|hba1c|kidney|health\s?care|doctor|medical|hospital|patient/i],
    answer: () =>
      `ClinIQ+ (ClinIQ) is Neeraj's award-winning AI healthcare platform presented at Health-a-thon 2026, IIT Bombay (Top 30 Finalist, Special Recognition & ₹1,00,000 prize). It consolidates patient records, HbA1c trend curves, diabetes classification, kidney-risk analytics, and reports in one clinician dashboard. Live demo: https://diabetes-care-assistant-f1c5203c2b56.herokuapp.com/`,
  },
  {
    id: 'cyberforge',
    priority: 4,
    patterns: [/cyber\s?forge|biometric|keystroke|isolation forest|impossible travel|banking fraud|haversine/i],
    answer: () =>
      `CyberForge is an adaptive AI banking fraud-prevention & MFA platform built with Python, FastAPI, Isolation Forest ML, MySQL, keystroke biometrics, Haversine impossible-travel detection, and physical ESP32 hardware approval. Live demo: https://cyberforge-kappa.vercel.app · Repo: https://github.com/arush89013/cyberforge`,
  },
  {
    id: 'sentinel',
    priority: 4,
    patterns: [/sentinel|hardware token|esp32|oled|nodemcu|micropython|push button|bank auth/i],
    answer: () =>
      `Sentinel is an AI digital banking defense system that scores logins & transactions (0–100) in real time and dispatches a 30-second 6-digit approval prompt straight to a physical NodeMCU ESP32 OLED hardware token (short press approves, 2s hold rejects). Live: https://bank-authentication-hardware-token.vercel.app`,
  },
  {
    id: 'silent-guard',
    priority: 4,
    patterns: [/silent\s?guard|mental|distress|stress|depression|textblob|mind[\s-]?sentinel|sentiment/i],
    answer: () =>
      `Silent Guard is a passive NLP mental health early-detection prototype that spots hidden distress using sentiment scoring and behavioral patterns—with dynamic Low/Medium/High risk levels and explainable trigger highlights. Built with TypeScript, React, Express 5, Drizzle, PostgreSQL & Tailwind. Repo: https://github.com/NeerajKumarYadav930574/silent_guard`,
  },
  {
    id: 'cloudfrontier',
    priority: 4,
    patterns: [/cloud\s?frontier|razorpay|webhook|failed payment|payment recovery|retry/i],
    answer: () =>
      `CloudFrontier is a failed-payment recovery platform that ingests Razorpay webhooks, classifies failures, predicts recoverability, and picks the next-best recovery action. Built with Python, FastAPI, SQLAlchemy, PostgreSQL, Next.js, TypeScript, and Docker. Repo: https://github.com/NeerajKumarYadav930574/CloudFrontier`,
  },
  {
    id: 'kavach',
    priority: 4,
    patterns: [/kavach|scam|upi|call detection|speech api|social engineering/i],
    answer: () =>
      `Kavach is a bilingual (English/Hindi) digital payment scam analyzer with a 0–100 risk engine covering unknown payees, high transfers, and screen-sharing apps—plus live Web Speech API scam-call detection and spoken audio warnings. Repo: https://github.com/NeerajKumarYadav930574/Kavach-Scam-Risk-Analysis`,
  },
  {
    id: 'phishing',
    priority: 4,
    patterns: [/phish|spam|naive bayes|tf[\s-]?idf|email detector|malicious url/i],
    answer: () =>
      `Email Phishing Detector uses scikit-learn (TF-IDF + Multinomial Naive Bayes) to classify spam/phishing messages with fraud probability percentages, suspicious keyword highlighting, and regex malicious URL detection. Live: https://email-phising-detector.vercel.app`,
  },
  {
    id: 'skycast',
    priority: 4,
    patterns: [/sky\s?cast|weather|openweather|forecast|temperature|customtkinter/i],
    answer: () =>
      `SkyCast Pro is a dark-themed weather dashboard powered by Python and the OpenWeather API with real-time city search, °C/°F toggle, wind/humidity/pressure telemetry, and 5-day forecasts. Live: https://sky-cast-pro-zeta.vercel.app/`,
  },
  {
    id: 'fintrack',
    priority: 4,
    patterns: [/fintrack|fin track/i],
    answer: () =>
      `FinTrack is a hackathon fintech project listed on Neeraj's resume focusing on modern finance tracking & analytics alongside CyberForge, Sentinel, and CloudFrontier.`,
  },
  {
    id: 'all-projects',
    priority: 2,
    patterns: [/project|portfolio|built|made|create|app|work|demo|live link|vercel/i],
    answer: () =>
      `Neeraj has 14 public GitHub repos and 8 featured builds here:\n• ClinIQ+ (IIT Bombay ₹1L prize)\n• CyberForge (AI fraud + ESP32 MFA — live)\n• Sentinel Hardware Token (live)\n• Silent Guard (NLP mental health)\n• CloudFrontier (Razorpay recovery)\n• Kavach (bilingual UPI scam analyzer)\n• Email Phishing Detector (live)\n• SkyCast Pro (live)\nClick any folder card in Work to inspect the full case study!`,
  },
  {
    id: 'experience',
    priority: 3,
    patterns: [/intern|pinnacle|experience|job|company|worked|work history|gssoc|ambassador|open[\s-]?source|keploy|codesplash/i],
    answer: () =>
      `Experience & community:\n• Python Developer Intern at Pinnacle Labs — built application-oriented Python programs.\n• GSSoC 2026 Ambassador (GirlScript Summer of Code) — open-source collaboration & community leadership.\n• Also active in hackathons (IIT Bombay Health-a-thon 2026, CodeSplash) and open-source forks like Keploy.`,
  },
  {
    id: 'skills',
    priority: 3,
    patterns: [/\b(skill|skills|stack|tech|technology|technologies|language|languages|framework|frameworks|tool|tools|python|java|c\+\+|react|next\.?js|fastapi|flask|sql|docker|ml|ai|nlp|cyber|cybersecurity|security|frontend|backend|fullstack|full-stack|database|postgres|postgresql|mongo|mongodb|mysql|aws)\b/i],
    answer: (q) => {
      if (/\b(frontend|ui|css|tailwind|react|next)\b/i.test(q)) {
        return `Yes! On the frontend Neeraj works with React, Next.js, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS, and Bootstrap—this very portfolio runs on React 19, Vite, Tailwind v4, and Framer Motion.`;
      }
      if (/\b(backend|api|server|python|flask|fastapi|node|express)\b/i.test(q)) {
        return `Backend is one of Neeraj's strongest areas: Python (Flask, FastAPI), Express 5, Node.js, REST APIs, webhooks (Razorpay), MySQL, PostgreSQL, MongoDB, SQLAlchemy, Drizzle ORM, and Docker.`;
      }
      if (/\b(ai|ml|machine learning|nlp|model|data)\b/i.test(q)) {
        return `In AI/ML & NLP, Neeraj builds practical applied systems: scikit-learn Isolation Forest anomaly detection (CyberForge), TF-IDF + Multinomial Naive Bayes phishing classification, TextBlob/NLP distress risk scoring (Silent Guard), and clinical dashboards (ClinIQ+).`;
      }
      return `Core stack:\n• Languages: ${RESUME_DATA.skills.Languages}\n• Frameworks & Tools: ${RESUME_DATA.skills['Frameworks & Tools']}\n• Focus Areas: ${RESUME_DATA.skills.Areas}`;
    },
  },
  {
    id: 'education',
    priority: 3,
    patterns: [/education|college|university|school|study|studying|degree|b\.?tech|vit|bhopal|aps|army public|lucknow|branch|major|cse|year/i],
    answer: () =>
      `Neeraj is pursuing B.Tech in Computer Science at VIT Bhopal University (2025 – Ongoing). Before that, he completed Class XII (2024) and Class X (2022) at Army Public School Nehru Road, Lucknow.`,
  },
  {
    id: 'certifications',
    priority: 3,
    patterns: [/certif|hackerrank|course|badge|credential|problem solving|dsa/i],
    answer: () =>
      `Certifications & achievements:\n• Health-a-thon 2026, IIT Bombay — Special Recognition & ₹1,00,000 Prize\n• HackerRank — Problem Solving & Python (Basics / Intermediate)\n• VIT Bhopal — Introduction to Problem Solving using Python\n• Fundamentals of AI / ML\n• GSSoC 2026 Ambassador`,
  },
  {
    id: 'contact',
    priority: 4,
    patterns: [/\b(contact|email|e-mail|mail|phone|number|call|whatsapp|reach|linkedin|github|social|connect|dm|message|link|links)\b/i],
    answer: () =>
      `Reach Neeraj directly:\n• Email: ${PROFILE.email}\n• Phone / WhatsApp: +91 ${PROFILE.phone}\n• GitHub: ${PROFILE.githubUrl}\n• LinkedIn: ${PROFILE.linkedinUrl}\nHe usually replies within 24 hours.`,
  },
  {
    id: 'hire',
    priority: 3,
    patterns: [/hire|why|strength|stand out|unique|role|opportunity|available|availability|freelance|collab|team|join|recruit|good fit|resume|cv|pdf/i],
    answer: (q) => {
      if (/resume|cv|pdf/i.test(q)) {
        return `Scroll to the tilted ~/resume.pdf card right below the Process section (or click the "Resume" button on the landing screen) to preview and download/print Neeraj's full PDF resume.`;
      }
      return `Why hire Neeraj? He ships complete end-to-end systems—not just notebooks or mockups. He has already paired FastAPI + ML with ESP32 hardware tokens (CyberForge & Sentinel), won Special Recognition + ₹1,00,000 at IIT Bombay for ClinIQ, interned at Pinnacle Labs, and serves as a GSSoC 2026 Ambassador. He's open to SWE, Python/Backend, Full-Stack, and AI/ML internships or hackathon teams.`;
    },
  },
  {
    id: 'location-lang',
    priority: 2,
    patterns: [/where|city|state|country|india|live|from|based|location|hindi|english|speak|language spoken|timezone|ist/i],
    answer: () =>
      `Neeraj is based in India (${PROFILE.location}, IST timezone) and speaks both English and Hindi fluently.`,
  },
  {
    id: 'motto-personality',
    priority: 2,
    patterns: [/motto|quote|mindset|goal|dream|interest|passion|hobby|fun fact|superpower|weakness|inspire|motivation|philosophy/i],
    answer: (q) => {
      if (/weakness/i.test(q)) {
        return `Honestly, like most builders who love hard problems, he sometimes dives deep refining architecture and UI details—but his focus on shipping live Vercel/Render demos keeps momentum strong.`;
      }
      return `Neeraj's motto from his GitHub README is: "${PROFILE.motto}" He's driven by Web Development, AI/ML, Cybersecurity, Fintech, and Open Source—especially building tools that protect people (anti-scam, banking fraud, mental health, healthcare).`;
    },
  },
  {
    id: 'joke-casual',
    priority: 4,
    patterns: [/\b(joke|funny|roast|superhero|coffee|chai|food|pizza|movie|music|cricket|age|height|girlfriend|married|salary|grade|cgpa|gpa|marks|percentage)\b/i],
    answer: (q) => {
      if (/cgpa|gpa|marks|grade|percentage/i.test(q)) {
        return `Neeraj prefers letting his shipped projects, IIT Bombay ₹1,00,000 win, Pinnacle Labs internship, and GSSoC 2026 ambassadorship do the talking rather than listing grades here!`;
      }
      if (/joke|funny|roast/i.test(q)) {
        return `Why did Neeraj connect an ESP32 hardware token to his banking app? Because even scammers deserve a physical rejection button. 😄`;
      }
      if (/superhero/i.test(q)) {
        return `Definitely Iron Man energy—building software + hardware prototypes (ESP32 OLED tokens + AI risk engines) that actually light up on a desk!`;
      }
      return `That's a fun question, though Neeraj hasn't published personal details like that on his portfolio—ask me about his projects, IIT Bombay win, skills, internship, or how to reach him and I'll give you the real story!`;
    },
  },
];

export function answerUserQuestion(rawQuestion) {
  const q = rawQuestion.trim();
  if (!q) return `Ask me anything about Neeraj Kumar Yadav!`;

  const lower = q.toLowerCase();
  const scored = [];

  for (const item of KNOWLEDGE_BASE) {
    let hits = 0;
    for (const pat of item.patterns) {
      if (pat.test(lower)) hits += 1;
    }
    if (hits > 0) {
      scored.push({ item, score: hits * 10 + item.priority });
    }
  }

  // Sort by highest relevance score
  scored.sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    // Personalized smart fallback referencing real keyword clues instead of generic canned text
    const cleanTopic = q.replace(/[?!.]+$/, '').slice(0, 60);
    const projectMatch = PROJECTS.find((p) =>
      lower.includes(p.title.toLowerCase().split(' ')[0])
    );
    if (projectMatch) {
      return `${projectMatch.title} (${projectMatch.year} · ${projectMatch.category}): ${projectMatch.description} ${projectMatch.live ? `Live: ${projectMatch.live}` : `GitHub: ${projectMatch.github}`}`;
    }
    return `Good question about "${cleanTopic}"! I only answer from Neeraj's verified profile—so while I don't have that exact detail listed here, I can tell you about his IIT Bombay ₹1,00,000 win (ClinIQ), all 8 projects, tech stack, Pinnacle Labs internship, GSSoC '26 role, or share his email (${PROFILE.email}) if you want to ask him directly!`;
  }

  if (/tell me a joke|\bjoke\b|\bfunny\b/i.test(lower)) {
    return `Why did Neeraj connect an ESP32 hardware token to his banking app? Because even scammers deserve a physical rejection button. 😄`;
  }

  // If user asked a compound question hitting 2 distinct high-priority intents (excluding greetings), combine top 2 cleanly!
  const meaningful = scored.filter((s) => s.item.id !== 'greeting');
  if (meaningful.length >= 2 && meaningful[0].score >= 12 && meaningful[1].score >= 12 && meaningful[0].item.id !== meaningful[1].item.id) {
    return `${meaningful[0].item.answer(lower)}\n\n${meaningful[1].item.answer(lower)}`;
  }

  const best = (meaningful[0] || scored[0]).item;
  return best.answer(lower);
}
