/**
 * Single source of truth for the Wonderful Jainism · Muniraj Shri 108 Samatva
 * Sagar Ji Maharaj digital sanctuary.
 *
 * Every biography fact, date, schedule, link, count, and devotional text comes
 * directly from the REA deep-dive extraction of wonderfuljainism.com (37 pages),
 * its 8 linked sister Taplink hubs, and wonderfuljainism.in (13 pages).
 */

export const site = {
  name: "Wonderful Jainism",
  hindiName: "अद्भुत जिनधर्म",
  tagline: "The Divine Lifestyle · एक उत्कृष्ट जीवन पद्धति",
  saintName: "Muniraj Shri 108 Samatva Sagar Ji Maharaj",
  saintHindiName: "श्रमण मुनि श्री 108 समत्व सागर जी महाराज",
  upadhi: "युवा श्रुत संवाहक · वैज्ञानिक संत · Key of Youth",
  /** The address of this site. Used for link previews, the sitemap and robots.txt. */
  url: "https://samatvasagar.com",
  /** The original Wonderful Jainism portal this content comes from (linked in the footer). */
  officialUrl: "https://wonderfuljainism.com",
  companionUrl: "https://wonderfuljainism.in",
  /** The Wonderful Jainism YouTube channel, where the daily pravachan are streamed. */
  youtubeUrl: "https://www.youtube.com/@wonderful_jainism",
  copyright: "© 2026 Wonderful Jainism",
  developedBy: {
    name: "Sagar Jain",
    place: "Agra",
    domain: "mrsagarjain.com",
    url: "https://mrsagarjain.com",
  },
  disclaimerHindi:
    "यह Website पूज्य मुनि श्री 108 समत्व सागर जी महाराज के भक्तों द्वारा निर्मित श्रुत संवर्धक समूह द्वारा जिन धर्म की प्रभावना हेतु चलाई जा रही है। ध्यान रहे आचार्य भगवन् और उनके सभी शिष्य निर्दोष मुनि चर्या का पालन करते हुए किसी भी प्रकार के परिग्रह को अपने पास नहीं रखते हैं।",
  disclaimerEnglish:
    "Maintained by devotees of the Shrut Samvardhak community for Dharma Prabhavana. Revered Acharya Bhagwan and all Digambar Munis strictly observe Aparigraha (non-possession) and keep no worldly belongings or digital accounts.",
} as const;

export const metrics = {
  discourses: "668+",
  samadhan: "223",
  granthDocs: "110+",
  pagesArchived: "58",
  directoryLinks: "350+",
} as const;

export interface NavItem {
  label: string;
  href: string;
  hindi?: string;
  /** Set for links that jump to a section of the home page (an id in homeSections). */
  sectionId?: string;
}

export const navLinks: NavItem[] = [
  { label: "Discourses", href: "/discourses", hindi: "प्रवचन" },
  { label: "Samadhan", href: "/samadhan", hindi: "जिज्ञासा" },
  { label: "Devotion", href: "/devotion", hindi: "भक्ति" },
  { label: "Library", href: "/library", hindi: "ग्रंथालय" },
  { label: "Directory", href: "/directory", hindi: "जैन धर्म" },
  { label: "Archive", href: "/archive", hindi: "संग्रह" },
];

/**
 * Everything in the top bar: the six pages plus the home page sections that have no page of
 * their own (About, Life Journey, Galleries, Connect), in the order a visitor meets them.
 * The other home sections are already here: Sanctuary is the logo link, Discourses and
 * Devotion are pages, and Scriptures is the Library page.
 */
export const mainNav: NavItem[] = [
  { label: "About", href: "/#vision", sectionId: "vision" },
  { label: "Discourses", href: "/discourses", hindi: "प्रवचन" },
  { label: "Samadhan", href: "/samadhan", hindi: "जिज्ञासा" },
  { label: "Life Journey", href: "/#journey", sectionId: "journey" },
  { label: "Devotion", href: "/devotion", hindi: "भक्ति" },
  { label: "Library", href: "/library", hindi: "ग्रंथालय" },
  { label: "Galleries", href: "/#gallery", sectionId: "gallery" },
  { label: "Directory", href: "/directory", hindi: "जैन धर्म" },
  { label: "Archive", href: "/archive", hindi: "संग्रह" },
  { label: "Connect", href: "/#connect", sectionId: "connect" },
];

export const homeSections = [
  { id: "hero", label: "Sanctuary" },
  { id: "vision", label: "About" },
  { id: "discourses", label: "Discourses" },
  { id: "journey", label: "Life Journey" },
  { id: "devotion", label: "Devotion" },
  { id: "library", label: "Scriptures" },
  { id: "gallery", label: "Galleries" },
  { id: "connect", label: "Connect" },
] as const;

/** Tab titles while reading the home page. The hero keeps the page's own title (seo.title). */
export const sectionTitles: Record<string, string> = {
  vision: "About Samatva | Wonderful Jainism",
  discourses: "Pravachan & Sessions | Wonderful Jainism",
  journey: "Microchips to Asceticism | Muniraj Samatva Sagar Ji",
  devotion: "Bhajans, Stotras & Aarti | Wonderful Jainism",
  library: "Scriptures, Sahitya & Acharya Shri | Wonderful Jainism",
  gallery: "HD Galleries & Golden Moments | Wonderful Jainism",
  connect: "Community & Seva | Wonderful Jainism",
};

export const hero = {
  badge: "श्रमण मुनि श्री 108 समत्व सागर जी महाराज · Yuva Shrut Samvahak",
  /** The big home page headline, one entry per line. Read together it says his full name. */
  headline: {
    line1: "The path of",
    line2: "Samatva Sagar",
    line3: "Ji Maharaj.",
  },
  hindiSubtitle: "अद्भुत जिनधर्म, एक उत्कृष्ट जीवन पद्धति",
  intro:
    "Timeless Jain philosophy and inner equanimity for modern life.",
  /** The name between the two parts is a link to the page about him (see HeroSection). */
  detail: {
    before: "Inspired by ",
    after: ". Bridging ancient Jinavani, rational inquiry, and compassionate living.",
  },
  primaryCta: { label: "Explore Discourses", href: "/discourses" },
  secondaryCta: { label: "Jigyasa Samadhan", href: "/samadhan" },
  photo: {
    src: "/images/muniraj-hd.webp",
    alt: "Revered Digambar Jain Muni Shri 108 Samatva Sagar Ji Maharaj",
  },
  dailyTimes: [
    { time: "8:45 AM", label: "Morning Swadhyaya" },
    { time: "3:30 PM", label: "Afternoon Granth" },
    { time: "6:30 PM", label: "Jigyasa Samadhan" },
  ],
} as const;

export const vision = {
  id: "vision",
  title: "About Samatva",
  paragraphs: [
    "Wonderful Jainism is a spiritual and motivational initiative inspired by the timeless teachings of Jain philosophy and the principle of Samatva: balance and inner harmony.",
    "Guided by the wisdom of Muniraj Shri 108 Samatva Sagar Ji Maharaj, this sanctuary aims to awaken self-awareness, discipline, and compassion through thought-provoking discourses, creative storytelling, Sanskrit stotras, and clear answers to everyday human questions.",
    "It serves as a calm bridge between ancient Jinavani and contemporary life, helping seekers, students, and families walk the path of clarity, purpose, and peaceful living while staying rooted in the essence of Jain values.",
  ],
  pillarsLabel: "Focus a spiritual theme",
  pillarsHint: "Select any theme to highlight related discourses and scriptures below.",
  pillarGroups: [
    {
      name: "Philosophy",
      items: ["Karma & Tatva", "Dravya Sangrah", "Jain Conduct"],
    },
    {
      name: "Practice",
      items: ["Youth & Modern Life", "Meditation & Samatva", "Bhakti & Stotra"],
    },
    {
      name: "Lineage",
      items: ["Acharya Lineage"],
    },
  ],
  coreLinks: [
    {
      label: "Lecture Transcripts",
      href: "https://doc-transcribe-ui.vercel.app/",
      note: "Read searchable transcripts",
    },
    {
      label: "Upload / View Docs",
      href: "https://affectionate-nobel.103-191-208-118.plesk.page/",
      note: "Community Jain repository",
    },
    {
      label: "Palm-Leaf Granths",
      href: "tel:+918839481571",
      note: "Nirgranth Creations (ताड़पत्र ग्रन्थ)",
    },
  ],
} as const;

export interface JourneyMilestone {
  id: string;
  years: string;
  phase: string;
  place: string;
  subtitle?: string;
  summary: string;
  highlight?: string;
  tags: string[];
  current?: boolean;
}

export const journey = {
  id: "journey",
  eyebrow: "जीवन परिचय · Biography",
  title: "Microchips to asceticism.",
  lead: "From BITS-Pilani and Qualcomm in San Diego to the Digambar monastic path under Ganacharya Shri 108 Vishuddha Sagar Ji Maharaj.",
  nowLabel: "Present",
  milestones: [
    {
      id: "muni-diksha",
      years: "29 Aug 2015 – Present",
      phase: "Digambar Jain Muni · Yuva Shrut Samvahak",
      place: "Bhilwara (Raj.) → Pan-India Vihar",
      subtitle: "Charyashiromani Ganacharya Shri 108 Vishuddha Sagar Ji Sangh",
      summary:
        "Initiated into the sacred Digambar Muni order on 29 August 2015 in Bhilwara, Rajasthan by Pratham Pattacharya Ganacharya Shri 108 Vishuddha Sagar Ji Maharaj. Today guides hundreds of thousands of youth and householders through daily scripture discourses, 5 seasons of youth sessions, jail & university symposiums, Sanskrit stotras, and Jigyasa Samadhan.",
      highlight:
        "Honoured with the titles युवा श्रुत संवाहक (Yuva Shrut Samvahak), वैज्ञानिक संत (Scientific Saint), and Key of Youth.",
      tags: ["Acharya", "Sangh", "Diksha", "Samatva"],
      current: true,
    },
    {
      id: "brahmacharya",
      years: "2013",
      phase: "Vidisha Panchkalyanak & Brahmacharya Vrat",
      place: "Vidisha (M.P.)",
      subtitle: "17 June 2013 · Tap Kalyanak",
      summary:
        "During the 2013 Vidisha Panchkalyanak, his mother portrayed Mata Marudevi, his father portrayed Maharaja Nabhiraya, and young Ankur Ji portrayed Bahubali. Deeply awakened by vairagya, he renounced worldly ambitions and embraced the lifelong vow of Brahmacharya and Sangh Pravesh.",
      highlight: "“पंचम काल के बाहुबली ने राज त्याग ब्रह्मचर्य व्रत अपनाया।”",
      tags: ["Diksha", "Samatva"],
    },
    {
      id: "qualcomm",
      years: "2011 – 2013",
      phase: "Senior Software Engineer, Qualcomm",
      place: "Hyderabad & San Diego, California",
      subtitle: "Mantra & Mastery: From Microchips to Asceticism",
      summary:
        "Worked as a Senior Software Engineer at Qualcomm in Hyderabad and on assignment in San Diego, California. Amidst every modern comfort of Silicon Valley and Southern California, he remained steadfast in sanskar, driving 200 km every single weekend just to take darshan at the Jain temple.",
      highlight:
        "Inspired the published biography Mantra & Mastery: From Microchips to Asceticism.",
      tags: ["Youth", "Samatva"],
    },
    {
      id: "motorola",
      years: "2009 – 2011",
      phase: "Engineer, Google-Acquired Motorola Mobility",
      place: "Bengaluru",
      summary:
        "Joined Motorola Mobility (acquired by Google) in Bengaluru right after postgraduate studies, working on mobile communication engineering.",
      tags: ["Youth"],
    },
    {
      id: "education",
      years: "2002 – 2009",
      phase: "M.E. (BITS-Pilani) & B.E. (SATI Vidisha)",
      place: "Vidisha & Pilani",
      subtitle: "Electronics, Telecommunication & Communication Systems",
      summary:
        "Completed early schooling in rural villages before earning a B.E. in Electronics & Telecommunication from SATI Vidisha and an M.E. in Communication Systems from BITS-Pilani, one of India’s premier engineering institutes.",
      tags: ["Youth", "Tatva"],
    },
    {
      id: "birth",
      years: "31 May 1984",
      phase: "Birth as Ankur Ji Jain",
      place: "Jabalpur (M.P.)",
      summary:
        "Born on 31 May 1984 in Jabalpur, Madhya Pradesh to Dr. Shri Abhay Kumar Ji Jain (Vidisha) and Smt. Anita Ji Jain. Raised with deep devotion to Jinavani and scholarly Jain traditions.",
      tags: ["Sangh"],
    },
  ] as JourneyMilestone[],
  vitals: [
    { label: "पूर्व नाम", value: "बा. ब्र. अंकुर जी जैन" },
    { label: "पिता श्री", value: "डॉ. श्री अभय कुमार जी जैन, विदिशा" },
    { label: "माता श्री", value: "श्रीमती अनिता जी जैन" },
    { label: "जन्म", value: "31 मई 1984 · जबलपुर (म. प्र.)" },
    { label: "शिक्षा", value: "B.E. (SATI) · M.E. (BITS-Pilani)" },
    { label: "ब्रह्मचर्य", value: "जनवरी / 17 जून 2013 · विदिशा" },
    { label: "मुनि दीक्षा", value: "29 अगस्त 2015 · भीलवाड़ा (राज.)" },
    {
      label: "दीक्षा गुरु",
      value: "गणाचार्य श्री 108 विशुद्ध सागर जी महाराज",
    },
    { label: "भाषाएँ", value: "हिंदी, अंग्रेजी, संस्कृत, प्राकृत" },
    { label: "उपाधि", value: "युवा श्रुत संवाहक · वैज्ञानिक संत" },
  ],
} as const;

export const connect = {
  id: "connect",
  eyebrow: "Community & Seva",
  title: "Walk with the Sangh.",
  lead: "Join Team Wonderful Jainism, submit Jain community information, contribute documents, or stay connected with daily Jinavani updates.",
  primaryForm: {
    label: "Provide Us Information",
    subtitle: "Fill the form to contribute Jainism resources or join the team",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSctSRtlj3-ompP2aKtzqbCuewOeUfflkVYGqpI-n6uoO6MMDQ/viewform?usp=sf_link",
  },
  chatSms: {
    label: "Chat with us",
    phone: "+91 82348 88340",
    href: "sms:+918234888340?&body=I%20want%20to%20know%20more%20about%20Wonderful%20Jainism",
  },
  adityaContact: {
    label: "Help & Support (Aditya Jain)",
    phone: "+91 78800 16851",
    href: "tel:+917880016851",
  },
} as const;

/**
 * Title and description of the home page, and the site name that link previews show.
 * Keep the title under about 60 characters and the description under about 160, or Google
 * cuts them off. Page titles and descriptions for the other pages are written in each page file.
 */
export const seo = {
  title: "Samatva Sagar Ji Maharaj | Pravachan & Jain Discourses",
  description:
    "Muni Shri 108 Samatva Sagar Ji Maharaj is a Digambar Jain muni who gives daily live pravachan. Read his discourses, Q&A, bhajans and Jain granths.",
  siteName: "Wonderful Jainism",
};

export interface MuniFaqLink {
  label: string;
  href: string;
  /** True for a link that leaves this site. */
  external?: boolean;
}

export interface MuniFaq {
  question: string;
  answer: string;
  links: MuniFaqLink[];
}

/** The Google Books page of the book that tells his earlier life. */
const bookUrl = "https://books.google.co.in/books?id=sG4OEgAAQBAJ";

/**
 * The page about Muni Shri Samatva Sagar Ji (/samatva-sagar-ji-maharaj) and the structured
 * data about him.
 *
 * Only facts that are verified or that the Wonderful Jainism portal publishes go in here.
 * His earlier life is told only as "according to the book description" and linked to its
 * source. Do not add a birth date, schools, his guru or the date and place of diksha until
 * they are confirmed in writing by the sangh.
 */
export const muni = {
  path: "/samatva-sagar-ji-maharaj",
  shortName: "Samatva Sagar Ji Maharaj",
  honorific: "Muni Shri 108",
  alternateNames: [
    "Muni Shri Samatva Sagar Ji Maharaj",
    "Muniraj Shri 108 Samatva Sagar Ji Maharaj",
    "Samatva Sagar Ji",
    "Samatva Sagar",
    "समत्व सागर जी महाराज",
    "श्रमण मुनि श्री 108 समत्व सागर जी महाराज",
  ],
  jobTitle: "Digambar Jain Muni",
  summary:
    "Digambar Jain muni who gives daily live pravachan (discourses) on Jain granths and answers questions on Jain philosophy and everyday life.",
  knowsAbout: [
    "Jainism",
    "Digambar Jain philosophy",
    "Samatva (equanimity)",
    "Jain scriptures",
    "Brihad Dravya Sangrah",
    "Tattvartha Sutra",
  ],
  eyebrow: "परिचय · Introduction",
  title: "Samatva Sagar Ji Maharaj.",
  pageTitle: "Muni Shri Samatva Sagar Ji Maharaj | Digambar Jain Muni",
  pageDescription:
    "Who is Samatva Sagar Ji Maharaj (समत्व सागर जी महाराज)? A Digambar Jain muni who gives daily live pravachan. His name, teachings and where to listen.",
  lead: "Muni Shri 108 Samatva Sagar Ji Maharaj is a Digambar Jain muni who gives pravachan (discourses) on Jain granths every day, live. This page answers the questions people ask most: who he is, what his name means and where to listen.",
  /** The title the Wonderful Jainism portal uses for him. */
  portalTitle: "Yuva Shrut Samvahak (युवा श्रुत संवाहक)",
  bookTitle: "Mantra & Mastery: From Microchips to Asceticism",
  bookUrl,
  /** Questions are shown on the page and sent to search engines as FAQ data, word for word. */
  faq: [
    {
      question: "Who is Samatva Sagar Ji Maharaj?",
      answer:
        "Muni Shri 108 Samatva Sagar Ji Maharaj is a Digambar Jain muni. A Digambar muni is a monk who observes complete non-possession (aparigraha) and keeps no worldly belongings or digital accounts. He gives pravachan (discourses) in Hindi every day, live, explaining Jain granths, and he answers questions on Jain philosophy and everyday life in the Jigyasa Samadhan session. A large archive of his talks is online.",
      links: [
        { label: "Pravachan & Discourses", href: "/discourses" },
        { label: "Jigyasa Samadhan", href: "/samadhan" },
      ],
    },
    {
      question: "What does Samatva Sagar mean?",
      answer:
        "Samatva (समत्व) means equanimity: evenness of mind, balance and inner harmony. Sagar (सागर) means ocean. Read together, the name can be understood as an ocean of equanimity. Samatva is also the central idea of the Wonderful Jainism initiative, which is guided by his teachings.",
      links: [{ label: "About Samatva", href: "/#vision" }],
    },
    {
      question: "What does Samatva Sagar Ji Maharaj teach?",
      answer:
        "His pravachan series explain Jain granths such as Brihad Dravya Sangrah, Panchastikaya Sangraha, Tattvartha Sutra, Ratnakarandaka Shravakachara and Purusharthasiddhyupaya, and the Vishapahar Stotra. Other series speak to young people and householders about practical questions: Life Management Skills, five seasons of youth sessions, the Rahasya web series on the Jain doctrine of karma, and the Digital Pathshala.",
      links: [{ label: "Pravachan & Discourses", href: "/discourses" }],
    },
    {
      question: "When are the daily pravachan?",
      answer:
        "Wonderful Jainism lists three daily pravachan times in India Standard Time: Morning Swadhyaya at 8:45 AM, Afternoon Granth at 3:30 PM and Jigyasa Samadhan at 6:30 PM. Times can change, so check the Wonderful Jainism YouTube channel before you plan around them. Recordings are collected on this site, and each entry links to its video.",
      links: [
        { label: "Wonderful Jainism on YouTube", href: site.youtubeUrl, external: true },
        { label: "Pravachan & Discourses", href: "/discourses" },
      ],
    },
    {
      question: "What is Jigyasa Samadhan?",
      answer:
        "Jigyasa means the wish to know and samadhan means a solution or an answer. Jigyasa Samadhan is the daily question and answer session in which Muni Shri answers questions on Jain philosophy, karma, family, the mind and daily spiritual practice. This site lists the questions and links each one to its video answer.",
      links: [{ label: "Jigyasa Samadhan", href: "/samadhan" }],
    },
    {
      question: "Was Samatva Sagar Ji an engineer before becoming a monk?",
      answer:
        "According to the description of the book Mantra & Mastery: From Microchips to Asceticism, yes. It says he was formerly known as Ankur Jain and worked as an engineer at companies including Google, Motorola and Qualcomm before he left that career for the Digambar path. The Life Journey section on the home page tells the story as the Wonderful Jainism portal publishes it.",
      links: [
        { label: "Mantra & Mastery on Google Books", href: bookUrl, external: true },
        { label: "Life Journey", href: "/#journey" },
      ],
    },
    {
      question: `Is ${new URL(site.url).host} the official website of Samatva Sagar Ji Maharaj?`,
      answer:
        "No. Digambar munis keep no worldly belongings or digital accounts, so he does not run a website. This site is maintained by devotees of the Shrut Samvardhak community and draws on the Wonderful Jainism portal, wonderfuljainism.com. The footer names the developer.",
      links: [{ label: "wonderfuljainism.com", href: site.officialUrl, external: true }],
    },
  ] as MuniFaq[],
  /** Where to go next, shown beside the answers. */
  explore: [
    { label: "Pravachan & Discourses", hindi: "प्रवचन", href: "/discourses" },
    { label: "Jigyasa Samadhan", hindi: "जिज्ञासा समाधान", href: "/samadhan" },
    { label: "Bhajans, Stotras & Aarti", hindi: "भक्ति", href: "/devotion" },
    { label: "Jain Granth Library", hindi: "ग्रंथालय", href: "/library" },
    { label: "Life Journey", hindi: "जीवन परिचय", href: "/#journey" },
  ],
} as const;
