"use client";

import React, { useEffect, useRef, useState } from "react";
import InquiryForm from "./InquiryForm";
import { installGlobalLogging } from "./services/logger";
import { LangProvider, useLang } from "./i18n";
import TrinityMark from "./TrinityMark";
import RevealStrip, { PhotoViewer } from "./RevealStrip";

const navigationLinks = [
  { id: "church", label: "Our church", items: [
    { href: "#about", label: "About us" }, { href: "#learn", label: "Tradition & Amharic" }, { href: "#gallery", label: "Life at Holy Trinity" } ] },
  { id: "worship", label: "Worship", items: [
    { href: "#worship", label: "Worship & sacraments" }, { href: "#community", label: "Children & youth" }, { href: "#ministries", label: "Ministries" } ] },
  { id: "community", label: "Community", items: [
    { href: "#news", label: "Services & celebrations" }, { href: "#volunteer", label: "Volunteer" }, { href: "#support", label: "Give & support" } ] },
  { id: "visit", label: "Visit", items: [
    { href: "#visit", label: "Plan your visit" }, { href: "#members", label: "Members & visitors" }, { href: "#contact", label: "Contact & directions" } ] },
];

const siteSearchItems = [
  { href: "#about", title: "Our church", keywords: "holy trinity orthodox faith community about" },
  { href: "#worship", title: "Worship and services", keywords: "liturgy worship service times sunday sacraments" },
  { href: "#learn", title: "Tradition and Amharic", keywords: "ethiopian orthodox tewahedo tradition language alphabet fidel" },
  { href: "#community", title: "Community and programs", keywords: "community sunday school youth teen curriculum bible study stem math tutoring" },
  { href: "#news", title: "Church events", keywords: "events calendar celebrations genna timkat fasika kidane mihiret silase" },
  { href: "#resources", title: "Church resources", keywords: "resources forms information" },
  { href: "#volunteer", title: "Volunteer", keywords: "volunteer serve help community" },
  { href: "#support", title: "Support the church", keywords: "support giving donation stewardship offering tithe" },
  { href: "#members", title: "Membership and visits", keywords: "new member signup visitor plan a visit membership profile" },
  { href: "#visit", title: "Plan a visit", keywords: "visit location directions address chantilly virginia 20151" },
  { href: "#giving", title: "Giving", keywords: "giving donation support charity" },
  { href: "#contact", title: "Contact us", keywords: "contact phone call email dmmeotc@gmail.com 571 776 6519" },
];

const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61574980444871&mibextid=ZbWKwL" },
  { name: "WhatsApp", href: "https://wa.me/15717766519" },
  { name: "Telegram", href: "https://t.me/+7GMEc-Bl9LkzNTlh" },
  { name: "YouTube", href: "https://youtube.com/channel/UC3j7G8IKmDu8mkanZw6YGwQ?si=YdDYzv5MOS0LqAqb" },
];

const services = [
  {
    id: "worship-sacraments",
    title: "Worship & Sacraments",
    text: "Learn about worship and ask the church for details about its sacraments.",
    offerings: ["Baptism Services", "Sunday Liturgy", "Matrimony", "Holy Communion"],
    icon: "church",
  },
  {
    id: "learning-enrichment",
    title: "Learning & Enrichment",
    text: "Bible study for ages 4 to 18, plus math tutoring, STEM activities, and church music for children and youth.",
    offerings: ["Kids Bible Study (4–7)", "Preteen Bible Study (8–11)", "Teen Class (12–18)", "Math tutoring & STEM"],
    icon: "book",
  },
  {
    id: "community-charity",
    title: "Community & Charity",
    text: "Fellowship, outreach, and service that build connections among members, families, and visitors.",
    offerings: ["Community fellowship", "Outreach", "Volunteering"],
    icon: "heart",
  },
];

const worshipHighlights = [
  {
    id: "sunday-liturgy",
    title: "Sunday Liturgy",
    text: "Every Sunday, 4:00 AM – 11:00 AM EST: prayer, praise, Holy Communion, and fellowship.",
    icon: "church",
  },
  {
    id: "service-times-worship",
    title: "Service Times",
    text: "Sunday 4:00 AM – 11:00 AM EST. Saturday Deacon Education for Children, 6:00 – 7:00 PM EST.",
    icon: "book",
  },
];

const aboutHighlights = [
  {
    id: "our-church",
    title: "Our Church",
    text: "A newly established Ethiopian Orthodox Tewahedo parish in Chantilly, Virginia.",
    icon: "church",
  },
  {
    id: "rooted-tradition",
    title: "Rooted in Tradition",
    text: "The Ethiopian Orthodox Tewahedo tradition is part of the ancient Christian heritage.",
    icon: "book",
  },
  {
    id: "faith-community",
    title: "Faith & Community",
    text: "Worship, prayer, and community life shape this living Christian tradition.",
    icon: "people",
  },
];

const learningHighlights = [
  {
    id: "tradition-overview",
    title: "The Tradition",
    text: "Explore an introduction to the Ethiopian Orthodox Tewahedo tradition.",
    icon: "church",
  },
  {
    id: "amharic-alphabet",
    title: "Amharic Alphabet",
    text: "Discover Amharic fidel and the Ethiopic writing system.",
    icon: "book",
  },
  {
    id: "sacred-music",
    title: "Sacred Music",
    text: "Sacred music is part of worship and community life in the tradition.",
    icon: "music",
  },
];

const visitHighlights = [
  {
    id: "location-visit",
    title: "Location",
    text: "14595 Avion Pkwy, Chantilly, Virginia 20151.",
    icon: "church",
  },
  {
    id: "service-times-visit",
    title: "Service Times",
    text: "Sunday 4:00 AM – 11:00 AM EST. Saturday Deacon Education for Children, 6:00 – 7:00 PM EST.",
    icon: "book",
  },
  {
    id: "first-time-visitors",
    title: "First-Time Visitors",
    text: "Everyone is welcome. Come as you are; no registration is needed unless we tell you otherwise.",
    icon: "people",
  },
];

const givingHighlights = [
  {
    id: "giving-information",
    title: "Giving Information",
    text: "Give by Cash App, Zelle, or Square, or support the parish with your time and church materials.",
    icon: "heart",
  },
  {
    id: "support-community",
    title: "Support the Community",
    text: "Volunteer, share your talents, or donate needed church materials. Call 571-776-6519.",
    icon: "people",
  },
];

const contactHighlights = [
  {
    id: "visit-us",
    title: "Visit Us",
    text: "14595 Avion Pkwy, Chantilly, Virginia 20151.",
    icon: "church",
  },
  {
    id: "email-us",
    title: "Email Us",
    text: "Send us an email with questions about the church or a visit.",
    offerings: ["dmmeotc@gmail.com"],
    icon: "email",
  },
  {
    id: "call-us",
    title: "Call Us",
    text: "Call us with questions about services, programs, or visiting.",
    offerings: ["+1 (571) 776-6519", "ይደውሉ"],
    icon: "phone",
  },
];

const ministryCards = [
  {
    id: "children-youth-ministry",
    title: "Children’s & Youth Ministry",
    text: "Age-based Bible study for children ages 4–7, preteens ages 8–11, and teenagers ages 12–18.",
    icon: "people",
    visual: "children",
  },
  {
    id: "stem-learning",
    title: "Education & STEM Enrichment",
    text: "Math tutoring, STEM activities, and hands-on design projects that build creativity and problem-solving.",
    icon: "stem",
    visual: "stem",
  },
  {
    id: "worship-music-ministry",
    title: "Worship & Music",
    text: "Grow through prayer, Sunday worship, and learning the spiritual songs of our tradition.",
    icon: "music",
    visual: "bible",
  },
  {
    id: "community-outreach-ministry",
    title: "Community Fellowship & Outreach",
    text: "Strengthen relationships, support one another, and serve members, families, and visitors.",
    icon: "heart",
    visual: "adults",
  },
];

const featureCardDetails = {
  "worship-sacraments": {
    eyebrow: "Worship and sacramental life",
    summary: "Worship is at the heart of our life as an Ethiopian Orthodox Tewahedo community. Through prayer, praise, Holy Communion, and fellowship we strengthen our faith and grow closer to God.",
    sections: [
      { title: "Sacraments and church services", text: "Holy Communion is the central sacrament of our life in Christ. We also serve families seeking Baptism and couples seeking Holy Matrimony. For blessings, pastoral support, and other spiritual services, please contact the parish." },
      { title: "Preparation and inquiries", text: "Some sacraments and services need advance preparation, guidance, or coordination with the priest. To learn about requirements and scheduling, contact the Parish Council at 571-776-6519." },
    ],
    note: { title: "Sunday worship", text: "Every Sunday, 4:00 AM – 11:00 AM EST, at 14595 Avion Pkwy, Chantilly, VA 20151." },
    actionHref: "#contact",
    actionLabel: "Ask about worship and sacraments",
  },
  "learning-enrichment": {
    eyebrow: "Learning and enrichment",
    summary: "We nurture the spiritual, intellectual, and personal growth of our children and youth with age-appropriate Bible study and academic enrichment.",
    sections: [
      { title: "Sunday School & Bible Study", text: "Kids Bible Study (ages 4–7) introduces Bible stories and the foundations of faith. Preteen Bible Study (ages 8–11) deepens understanding of Scripture and Christian living. Teen Class (ages 12–18) helps teenagers strengthen their faith and build a meaningful relationship with God." },
      { title: "STEM & academic enrichment", text: "Math tutoring, STEM activities, and ergonomic design projects encourage curiosity, critical thinking, and practical skills." },
      { title: "Music & song learning", text: "Children and youth are encouraged to appreciate church music, spiritual songs, and our Ethiopian Orthodox Tewahedo heritage." },
    ],
    note: { title: "Schedules and enrollment", text: "For class schedules, enrollment, and volunteer opportunities, contact the Parish Council at 571-776-6519." },
    actionHref: "#contact",
    actionLabel: "Ask about learning programs",
  },
  "community-charity": {
    eyebrow: "Community and charity",
    summary: "Faith grows stronger through fellowship, service, and supporting one another. Our community life is built around caring for members, families, and visitors.",
    sections: [
      { title: "Community fellowship & outreach", text: "We strengthen relationships, encourage mutual support, and build connections within the community. Church members, families, and visitors are all welcome." },
      { title: "How to take part", text: "Attend services, join church activities, and volunteer your time and talents. Call 571-776-6519 to ask about current needs." },
    ],
    actionHref: "#volunteer",
    actionLabel: "Volunteer with us",
  },
  "sunday-liturgy": {
    eyebrow: "Worship",
    summary: "Join us every Sunday for worship, prayer, spiritual fellowship, and the richness of our Ethiopian Orthodox Tewahedo tradition.",
    sections: [
      { title: "When and where", text: "Every Sunday, 4:00 AM – 11:00 AM EST, at 14595 Avion Pkwy, Chantilly, VA 20151." },
      { title: "Visiting for the first time", text: "Everyone is welcome. Families and children are welcome, and you are free to ask questions about our worship and traditions." },
    ],
    actionHref: "#visit",
    actionLabel: "Plan your visit",
  },
  "service-times-worship": {
    eyebrow: "Worship schedule",
    summary: "Our weekly services for worship and children’s education.",
    sections: [
      { title: "Sunday Church Service", text: "Every Sunday, 4:00 AM – 11:00 AM EST." },
      { title: "Saturday Deacon Education for Children", text: "Every Saturday, 6:00 PM – 7:00 PM EST." },
    ],
    note: { title: "Schedule changes", text: "Please call 571-776-6519 to confirm times before holidays or special services." },
    actionHref: "#contact",
    actionLabel: "Confirm service times",
  },
  "our-church": {
    eyebrow: "About Holy Trinity",
    summary: "Menbere Tsebaot Holy Trinity is a growing Ethiopian Orthodox Tewahedo community in Chantilly, Virginia.",
    sections: [
      { title: "Our mission", text: "To build a strong, faith-centered church community where children, families, and individuals grow together in faith, prayer, and fellowship, guided by the Ethiopian Orthodox Tewahedo tradition." },
      { title: "Our parish", text: "A newly established parish under the Washington DC and Surrounding Area Diocese, founded through prayer, dedication, and community support, and committed to building a spiritual home for generations to come." },
    ],
    actionHref: "#contact",
    actionLabel: "Contact the church",
  },
  "rooted-tradition": {
    eyebrow: "Faith and heritage",
    summary: "The Ethiopian Orthodox Tewahedo Church is part of the ancient Oriental Orthodox Christian tradition.",
    sections: [
      { title: "A living Christian tradition", text: "Worship and community life draw on scripture, prayer, liturgy, and sacred music. These traditions continue to shape the faith and practice of Ethiopian Orthodox communities." },
      { title: "A general introduction", text: "This overview describes the tradition broadly; parish-specific customs and service arrangements may vary. Contact Holy Trinity with questions about local practice." },
    ],
    actionHref: "#contact",
    actionLabel: "Ask about the tradition",
  },
  "faith-community": {
    eyebrow: "Faith and community",
    summary: "Prayer, worship, learning, and service connect people through church life.",
    sections: [
      { title: "Growing together", text: "Sunday worship, age-based Bible study, music, STEM enrichment, and fellowship all help families grow in faith side by side." },
      { title: "Find a way to connect", text: "Call 571-776-6519 or explore our ministries to find a place to belong." },
    ],
    actionHref: "#ministries",
    actionLabel: "Explore ministries",
  },
  "tradition-overview": {
    eyebrow: "Learn and explore",
    summary: "The Ethiopian Orthodox Tewahedo Church is part of the Oriental Orthodox Christian tradition. Its worship and community life draw on scripture, prayer, liturgy, and sacred music.",
    sections: [
      { title: "A living tradition", text: "Learn about the faith and heritage through an introduction to the tradition and an overview of the Amharic writing system." },
      { title: "Explore further", text: "The learning section includes a short introduction to the tradition and a character chart for Amharic fidel." },
    ],
    actionHref: "#contact",
    actionLabel: "Ask a question about the tradition",
  },
  "amharic-alphabet": {
    eyebrow: "Amharic language",
    summary: "Amharic is written with the Ethiopic script, often called fidel. The script is an abugida: characters generally represent a consonant-vowel syllable.",
    sections: [
      { title: "Reading the character families", text: "The site's chart groups common character forms into families and displays seven forms for each family." },
      { title: "Pronunciation and learning", text: "English sound guides can vary. The chart focuses on the characters themselves; ask the church about local teaching and learning opportunities." },
    ],
    actionHref: "#contact",
    actionLabel: "Ask about Amharic learning",
  },
  "sacred-music": {
    eyebrow: "Worship and music",
    summary: "Sacred music is part of worship and community life in the Ethiopian Orthodox Tewahedo tradition.",
    sections: [
      { title: "Music in church life", text: "The website identifies sacred music as an area of interest alongside worship and community learning." },
      { title: "Learn more", text: "Contact Holy Trinity to ask about music, instruction, or opportunities that may be available locally." },
    ],
    note: { title: "Local program information in development", text: "Specific music programs, practice times, and participation details are not listed on this website yet." },
    actionHref: "#contact",
    actionLabel: "Ask about sacred music",
  },
  "location-visit": {
    eyebrow: "Plan your visit",
    summary: "Holy Trinity Ethiopian Orthodox Church is located at 14595 Avion Pkwy, Chantilly, Virginia 20151.",
    sections: [
      { title: "Getting directions", text: "Use the directions link below to open this address in your maps application. Confirm your route before travelling." },
      { title: "Before you arrive", text: "For current service times or visitor arrangements, contact the church before your visit." },
    ],
    actionHref: "https://www.google.com/maps/search/?api=1&query=14595+Avion+Pkwy%2C+Chantilly%2C+VA+20151",
    actionLabel: "Get directions",
  },
  "service-times-visit": {
    eyebrow: "Visitor information",
    summary: "Plan your visit around our weekly services.",
    sections: [
      { title: "Sunday Church Service", text: "Every Sunday, 4:00 AM – 11:00 AM EST." },
      { title: "Saturday Deacon Education for Children", text: "Every Saturday, 6:00 PM – 7:00 PM EST." },
    ],
    note: { title: "Questions before you come?", text: "Call 571-776-6519 or send a visit inquiry and we will follow up." },
    actionHref: "#members",
    actionLabel: "Send a visit inquiry",
  },
  "first-time-visitors": {
    eyebrow: "Your first visit",
    summary: "Visiting a new church is a special step, and we want you to feel at home. Everyone is welcome.",
    sections: [
      { title: "What to expect", text: "Come as you are. No prior registration is necessary unless otherwise communicated. Families and children are welcome, and you may ask questions about our worship, traditions, and church community." },
      { title: "Let us know you are coming", text: "If you would like more information, use the visit inquiry form or call 571-776-6519 ahead of your visit." },
    ],
    actionHref: "#members",
    actionLabel: "Open the visitor inquiry form",
  },
  "giving-information": {
    eyebrow: "Stewardship",
    summary: "Your generosity, time, and contributions strengthen our parish and support the growth of our community.",
    sections: [
      { title: "Ways to give", text: "Give by Cash App, Zelle, or Square from the giving section of this site. Gifts go directly to the church; this website never collects or stores card or bank details." },
      { title: "Other ways to help", text: "Monthly membership contributions, voluntary donations, volunteering, and donations of church materials all support the parish." },
    ],
    actionHref: "#support",
    actionLabel: "View giving information",
  },
  "support-community": {
    eyebrow: "Community support",
    summary: "There are many ways to support the community beyond giving: your time, your talents, and needed church materials.",
    sections: [
      { title: "Volunteer", text: "Teach, mentor, help set up for worship, or support fundraising. See the volunteer page for open roles." },
      { title: "Donate church materials", text: "Church supplies and materials that support worship and parish operations are welcome. Call 571-776-6519 to arrange a donation." },
    ],
    actionHref: "#volunteer",
    actionLabel: "See volunteer roles",
  },
  "visit-us": {
    eyebrow: "Find Holy Trinity",
    summary: "Visit Holy Trinity Ethiopian Orthodox Church at 14595 Avion Pkwy, Chantilly, Virginia 20151.",
    sections: [
      { title: "Directions", text: "Open the address in a maps application to plan your route." },
      { title: "Confirm your visit", text: "For the current worship schedule or visitor information, contact the church before travelling." },
    ],
    actionHref: "https://www.google.com/maps/search/?api=1&query=14595+Avion+Pkwy%2C+Chantilly%2C+VA+20151",
    actionLabel: "Get directions",
  },
  "email-us": {
    eyebrow: "Contact by email",
    summary: "Email the church at dmmeotc@gmail.com with questions about worship, programs, membership, or visiting.",
    sections: [
      { title: "Helpful details to include", text: "A short description of your question and any relevant dates can help the church understand what information you need." },
      { title: "Other ways to connect", text: "If you prefer, call the church or use the visitor and membership forms on this website." },
    ],
    actionHref: "mailto:dmmeotc@gmail.com",
    actionLabel: "Send an email",
  },
  "call-us": {
    eyebrow: "Contact by phone",
    summary: "Call Holy Trinity at +1 (571) 776-6519 with questions about worship, programs, or a visit.",
    sections: [
      { title: "What you can ask", text: "Contact the church to confirm service times, ask about current programs, or get help planning a visit." },
      { title: "Availability", text: "Calling hours are not listed on this website. If you cannot reach the church, consider sending an email." },
    ],
    actionHref: "tel:+15717766519",
    actionLabel: "Call the church",
  },
  "children-youth-ministry": {
    eyebrow: "Children’s & Youth Ministry",
    summary: "Nurturing spiritual growth, Christian values, and fellowship for children and teenagers.",
    sections: [
      { title: "Who we serve", text: "Children ages 4–7, preteens ages 8–11, and teenagers ages 12–18, each in an age-based Bible study class." },
      { title: "Get involved", text: "Join a Bible study class and youth activities. For schedules and enrollment, call the Parish Council at 571-776-6519." },
    ],
    actionHref: "#community",
    actionLabel: "See age groups and the Teen Class",
  },
  "stem-learning": {
    eyebrow: "Education & STEM Enrichment",
    summary: "Encouraging academic achievement, creativity, and practical learning for children and youth.",
    sections: [
      { title: "What we offer", text: "Math tutoring to strengthen math skills, STEM activities that promote critical thinking, and ergonomic design projects for hands-on learning." },
      { title: "Get involved", text: "Participate in math tutoring, STEM learning, and design activities. Call 571-776-6519 for details." },
    ],
    actionHref: "#contact",
    actionLabel: "Ask about STEM enrichment",
  },
  "worship-music-ministry": {
    eyebrow: "Worship & Music",
    summary: "Spiritual growth through prayer, worship, and learning spiritual songs.",
    sections: [
      { title: "Who we serve", text: "Children, youth, and adults." },
      { title: "Get involved", text: "Join Sunday worship and ask about opportunities to take part in church music and song learning." },
    ],
    actionHref: "#worship",
    actionLabel: "See worship details",
  },
  "community-outreach-ministry": {
    eyebrow: "Community Fellowship & Outreach",
    summary: "Strengthening relationships, encouraging mutual support, and building connections within the community.",
    sections: [
      { title: "Who we serve", text: "Church members, families, and visitors." },
      { title: "Get involved", text: "Attend services, join church activities, and volunteer your time and talents." },
    ],
    actionHref: "#volunteer",
    actionLabel: "Volunteer with us",
  },
};

const featureCards = [
  ...services,
  ...worshipHighlights,
  ...aboutHighlights,
  ...learningHighlights,
  ...visitHighlights,
  ...givingHighlights,
  ...contactHighlights,
  ...ministryCards,
];

const footerLinks = [
  { href: "#about", label: "Our Church" },
  { href: "#learn", label: "Tradition & Amharic" },
  { href: "#worship", label: "Worship" },
  { href: "#community", label: "Community" },
  { href: "#news", label: "Events" },
  { href: "#resources", label: "Resources" },
  { href: "#volunteer", label: "Volunteer" },
  { href: "#support", label: "Support the Church" },
  { href: "#members", label: "Members & Visitors" },
  { href: "#visit", label: "Plan a Visit" },
  { href: "#contact", label: "Contact" },
];

const fidelFamilies = [
  "ሀሁሂሃሄህሆ",
  "ለሉሊላሌልሎ",
  "ሐሑሒሓሔሕሖ",
  "መሙሚማሜምሞ",
  "ሠሡሢሣሤሥሦ",
  "ረሩሪራሬርሮ",
  "ሰሱሲሳሴስሶ",
  "ሸሹሺሻሼሽሾ",
  "ቀቁቂቃቄቅቆ",
  "በቡቢባቤብቦ",
  "ተቱቲታቴትቶ",
  "ቸቹቺቻቼችቾ",
  "ኀኁኂኃኄኅኆ",
  "ነኑኒናኔንኖ",
  "ኘኙኚኛኜኝኞ",
  "አኡኢኣኤእኦ",
  "ከኩኪካኬክኮ",
  "ኸኹኺኻኼኽኾ",
  "ወዉዊዋዌውዎ",
  "ዐዑዒዓዔዕዖ",
  "ዘዙዚዛዜዝዞ",
  "ዠዡዢዣዤዥዦ",
  "የዩዪያዬይዮ",
  "ደዱዲዳዴድዶ",
  "ጀጁጂጃጄጅጆ",
  "ገጉጊጋጌግጎ",
  "ጠጡጢጣጤጥጦ",
  "ጨጩጪጫጬጭጮ",
  "ጰጱጲጳጴጵጶ",
  "ጸጹጺጻጼጽጾ",
  "ፀፁፂፃፄፅፆ",
  "ፈፉፊፋፌፍፎ",
  "ፐፑፒፓፔፕፖ",
].map((family) => Array.from(family));

function LogoMark({ language, footer = false, withMark = false }: { language: string; footer?: boolean; withMark?: boolean }) {
  const isAmharic = language === "amharic";
  const { t } = useLang();

  return (
    <a
      className={`brand brand-${language}${footer ? " footer-brand" : ""}${withMark ? " brand-with-mark" : ""}`}
      href="#home"
      aria-label={t("Holy Trinity Ethiopian Orthodox Church home")}
      lang={isAmharic ? "am" : undefined}
    >
      {withMark && <TrinityMark className="brand-mark" />}
      <span className="brand-version">
        <img
          className={isAmharic ? "brand-amharic-image" : "brand-image"}
          src={isAmharic ? "/holy-trinity-logo-amharic.png" : "/holy-trinity-logo.png"}
          alt=""
        />
      </span>
    </a>
  );
}

function Brand({ footer = false }) {
  return (
    <div className={`brand-pair${footer ? " footer-brand-pair" : ""}`}>
      {footer && <TrinityMark className="brand-mark footer-mark" />}
      <LogoMark language="english" footer={footer} />
      <LogoMark language="amharic" footer={footer} />
    </div>
  );
}


function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [overHero, setOverHero] = useState(true);
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountNotice, setAccountNotice] = useState("");
  const { lang, setLang, t } = useLang();

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setOpenDropdown(null);
        setAccountOpen(false);
        setAccountNotice("");
      }
    }

    function closeOnDesktop() {
      if (window.matchMedia("(min-width: 901px)").matches) {
        setMenuOpen(false);
        setOpenDropdown(null);
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, []);

  useEffect(() => {
    function updateHeaderTheme() {
      const hero = document.getElementById("home");
      const headerHeight = window.matchMedia("(max-width: 680px)").matches ? 72 : 88;
      setOverHero(Boolean(hero && hero.getBoundingClientRect().bottom > headerHeight));
    }

    updateHeaderTheme();
    window.addEventListener("scroll", updateHeaderTheme, { passive: true });
    window.addEventListener("resize", updateHeaderTheme);
    return () => {
      window.removeEventListener("scroll", updateHeaderTheme);
      window.removeEventListener("resize", updateHeaderTheme);
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
    setOpenDropdown(null);
    setAccountOpen(false);
  }

  return (
    <header className={`site-header${overHero ? " is-over-hero" : ""}`}>
      <div className="header-inner">
        <LogoMark language="amharic" withMark />
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={t(menuOpen ? "Close navigation menu" : "Open navigation menu")}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-toggle-label">{t(menuOpen ? "Close" : "Menu")}</span>
          <span className="menu-icon" aria-hidden="true"><i /><i /></span>
        </button>
        <nav
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label={t("Main navigation")}
        >
          {navigationLinks.map((link) => (
            <div
              className={`nav-dropdown${openDropdown === link.id ? " is-open" : ""}`}
              key={link.id}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") setOpenDropdown(link.id); }}
              onPointerLeave={(e) => { if (e.pointerType === "mouse") setOpenDropdown((open) => (open === link.id ? null : open)); }}
            >
              <button
                aria-controls={`navigation-menu-${link.id}`}
                aria-expanded={openDropdown === link.id}
                className="nav-dropdown-trigger"
                onClick={() => setOpenDropdown((open) => open === link.id ? null : link.id)}
                type="button"
              >
                {t(link.label)}
                <svg aria-hidden="true" viewBox="0 0 16 16"><path d="m3 6 5 5 5-5" /></svg>
              </button>
              <div className="nav-dropdown-menu" id={`navigation-menu-${link.id}`}>
                {link.items.map((item) => (
                  <a href={item.href} key={item.label} onClick={closeMenu}>{t(item.label)}</a>
                ))}
              </div>
            </div>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>{t("Contact us")}</a>
          <div className="header-tools">
            <LanguageToggle lang={lang} setLang={setLang} label={t("Choose language")} />
            <div className={`account-menu${accountOpen ? " is-open" : ""}`}>
              <div className="account-menu-buttons">
                <button
                  aria-controls="account-menu-panel"
                  aria-expanded={accountOpen}
                  className="login-toggle"
                  onClick={() => {
                    setAccountOpen(true);
                    setAccountNotice(t("Member login is not available yet. Please contact the church for assistance."));
                  }}
                  type="button"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <circle cx="12" cy="8" r="3.5" />
                    <path d="M5 20a7 7 0 0 1 14 0" />
                  </svg>
                  <span>{t("Log in")}</span>
                </button>
                <button
                  aria-controls="account-menu-panel"
                  aria-expanded={accountOpen}
                  aria-label={t(accountOpen ? "Close account menu" : "Open account menu")}
                  className="account-menu-caret"
                  onClick={() => {
                    setAccountOpen((open) => !open);
                    setAccountNotice("");
                  }}
                  type="button"
                >
                  <svg className="account-caret" aria-hidden="true" viewBox="0 0 12 12">
                    <path d="m2 4 4 4 4-4" />
                  </svg>
                </button>
              </div>
              {accountOpen && (
                <div className="account-menu-panel" id="account-menu-panel">
                  <h2>{t("Member account")}</h2>
                  <a className="account-menu-action" href="#members" onClick={closeMenu}>{t("Sign Up / Membership")}</a>
                  <a className="account-menu-action" href="#members" onClick={closeMenu}>{t("Plan a Visit")}</a>
                  {accountNotice && <p aria-live="polite">{accountNotice}</p>}
                </div>
              )}
            </div>
          </div>
        </nav>
        <LogoMark language="english" />
      </div>
    </header>
  );
}






function LanguageToggle({ lang, setLang, label }) {
  return (
    <div className="lang-toggle" role="group" aria-label={label}>
      <button aria-pressed={lang === "en"} className="lang-option" lang="en" onClick={() => setLang("en")} type="button">EN</button>
      <button aria-pressed={lang === "am"} className="lang-option" lang="am" onClick={() => setLang("am")} type="button">አማ</button>
    </div>
  );
}

function TraditionGuide() {
  const [activeTab, setActiveTab] = useState("tradition");
  const tabRefs = useRef([]);
  const { lang, t } = useLang();
  const tabs = [
    { id: "tradition", label: "The tradition" },
    { id: "fidel", label: "Amharic alphabet" },
  ];

  function handleTabKeyDown(event, index) {
    let nextIndex;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;

    event.preventDefault();
    setActiveTab(tabs[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <section className="tradition section-pad" id="learn" aria-labelledby="learn-title">
      <div className="tradition-heading">
        <div>
          <p className="eyebrow">{t("Learn & explore")}</p>
          <h2 id="learn-title">{t("Faith, language")}<br /><em>{t("& heritage.")}</em></h2>
        </div>
        <p className="section-description">{t("Explore a short introduction to the Ethiopian Orthodox Tewahedo tradition and the Amharic writing system.")}</p>
      </div>

      <div className="feature-grid tradition-highlights">
        {learningHighlights.map((card) => (
          <FeatureCard card={card} key={card.title} />
        ))}
      </div>

      <div className="tradition-tabs" id="tradition-tabs" role="tablist" aria-label={t("Learn about the tradition and Amharic")}>
        {tabs.map((tab, index) => (
          <button
            aria-controls={`${tab.id}-panel`}
            aria-selected={activeTab === tab.id}
            className="tradition-tab"
            id={`${tab.id}-tab`}
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
            ref={(element) => { tabRefs.current[index] = element; }}
            role="tab"
            tabIndex={activeTab === tab.id ? 0 : -1}
            type="button"
          >
            {t(tab.label)}
          </button>
        ))}
      </div>

      <div
        aria-labelledby="tradition-tab"
        className="tradition-panel"
        id="tradition-panel"
        role="tabpanel"
        tabIndex={0}
        hidden={activeTab !== "tradition"}
      >
        <div className="tradition-panel-intro">
          <div>
            <h3>{t("A living Christian tradition")}</h3>
            <p>{t("The Ethiopian Orthodox Tewahedo Church is part of the Oriental Orthodox Christian tradition. Its worship and community life draw on scripture, prayer, liturgy, and sacred music.")}</p>
            <p>{t("This is a general introduction, not a description of this parish’s specific customs or service schedule.")}</p>
          </div>
        </div>
      </div>

      <div
        aria-labelledby="fidel-tab"
        className="tradition-panel"
        id="fidel-panel"
        role="tabpanel"
        tabIndex={0}
        hidden={activeTab !== "fidel"}
      >
        <div className="alphabet-intro">
          <div>
            <h3>{t("Meet Amharic fidel")}</h3>
            <p>{t("Amharic is written with the Ethiopic script, often called")} <em>{t("fidel")}</em>{t(". It is an abugida: characters generally represent a consonant-vowel syllable. Each family below shows seven forms. English sound guides vary, so this chart focuses on the characters themselves.")}</p>
          </div>
          <span className="alphabet-feature" lang="am" aria-hidden="true">አ</span>
        </div>
        <div className="fidel-chart" role="region" aria-label={t("Amharic fidel character families")} tabIndex={0}>
          <div className="fidel-order-labels" aria-hidden="true">
            {Array.from({ length: 7 }, (_, index) => <span key={index}>{t("Form")} {index + 1}</span>)}
          </div>
          {fidelFamilies.map((family) => (
            <div className="fidel-family" key={family[0]} role="group" aria-label={`${t("Character family beginning with")} ${family[0]}`}>
              {family.map((character, index) => (
                <span
                  className={index === 0 ? "fidel-character fidel-character-base" : "fidel-character"}
                  key={character}
                  lang="am"
                >
                  {character}
                </span>
              ))}
            </div>
          ))}
        </div>
        <p className="alphabet-note">{t("Scroll horizontally on smaller screens to see every form. Shown here are common character families; local teaching conventions and romanized pronunciations may differ.")}</p>
      </div>
    </section>
  );
}


function MinistriesSection() {
  const trackRef = useRef(null);
  const [canScrollPrevious, setCanScrollPrevious] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    function updateScrollControls() {
      const maxScroll = track.scrollWidth - track.clientWidth;
      setCanScrollPrevious(track.scrollLeft > 3);
      setCanScrollNext(maxScroll > 3 && track.scrollLeft < maxScroll - 3);
    }

    updateScrollControls();
    track.addEventListener("scroll", updateScrollControls, { passive: true });
    window.addEventListener("resize", updateScrollControls);
    const resizeObserver = new ResizeObserver(updateScrollControls);
    resizeObserver.observe(track);
    return () => {
      track.removeEventListener("scroll", updateScrollControls);
      window.removeEventListener("resize", updateScrollControls);
      resizeObserver.disconnect();
    };
  }, []);

  function scrollMinistries(direction) {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.querySelector(".ministry-card");
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 16;
    const distance = firstCard ? firstCard.getBoundingClientRect().width + gap : track.clientWidth;
    track.scrollBy({ left: direction * distance, behavior: "instant" });
    const maxScroll = track.scrollWidth - track.clientWidth;
    setCanScrollPrevious(track.scrollLeft > 3);
    setCanScrollNext(maxScroll > 3 && track.scrollLeft < maxScroll - 3);
  }

  return (
    <section className="ministries-explore" id="ministries" aria-labelledby="ministries-title">
      <div className="ministries-heading">
        <div>
          <p className="eyebrow">{t("Grow in faith and community")}</p>
          <h2 id="ministries-title">{t("Explore Ministries")}</h2>
        </div>
        <p>{t("Four ways to learn, worship, and serve together. Call the Parish Council at 571-776-6519 to get involved.")}</p>
      </div>
      <div className="ministries-track" aria-label={t("Ministry areas")} ref={trackRef} role="region" tabIndex={0}>
        {ministryCards.map((ministry) => (
          <article className={`ministry-card ministry-card-${ministry.visual}`} key={ministry.id}>
            <a className="ministry-card-link" href={`#details/${ministry.id}`}>
              <div aria-hidden="true" className="ministry-card-visual">
                <ServiceIcon name={ministry.icon} />
              </div>
              <div className="ministry-card-content">
                <h3>{t(ministry.title)}</h3>
                <p>{t(ministry.text)}</p>
                <span className="ministry-card-cta">{t("Explore ministry")} <span aria-hidden="true">→</span></span>
              </div>
            </a>
          </article>
        ))}
      </div>
      <div className="ministries-controls" role="group" aria-label={t("Browse ministry cards")}>
        <button
          aria-label={t("Show previous ministries")}
          className="ministries-control"
          disabled={!canScrollPrevious}
          onClick={() => scrollMinistries(-1)}
          type="button"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7" /></svg>
        </button>
        <button
          aria-label={t("Show next ministries")}
          className="ministries-control"
          disabled={!canScrollNext}
          onClick={() => scrollMinistries(1)}
          type="button"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg>
        </button>
      </div>
    </section>
  );
}

function DevNotice({ what = "page" }) {
  const { t } = useLang();
  if (process.env.NODE_ENV !== "development") return null;
  return (
    <div className="dev-notice" role="note">
      <strong>{t("Under development")}</strong>
      <span>{t(`This ${what} is under development. Content shown is sample content and will be updated.`)}</span>
    </div>
  );
}

function FeatureCard({ card }) {
  const detailHref = `#details/${card.id}`;
  const { t } = useLang();

  return (
    <article className="feature-card">
      <span className="feature-icon" aria-hidden="true">
        <ServiceIcon name={card.icon} />
      </span>
      <h3><a className="feature-card-link" href={detailHref}>{t(card.title)}</a></h3>
      <p>{t(card.text)}</p>
      {card.offerings && (
        <ul className="feature-card-offerings">
          {card.offerings.map((offering) => <li key={offering}>{t(offering)}</li>)}
        </ul>
      )}
      <a className="feature-card-action" href={detailHref} aria-label={`${t("Read more about")} ${t(card.title)}`}>
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="m8 5 7 7-7 7M14 5l7 7-7 7" />
        </svg>
      </a>
    </article>
  );
}

function BackHomeLink({ className = "" }: { className?: string }) {
  const { t } = useLang();
  return (
    <a className={`back-home-link ${className}`} href="#home">
      <svg aria-hidden="true" viewBox="0 0 20 20">
        <path d="M16 10H4m6 6-6-6 6-6" />
      </svg>
      <span>{t("Back to home")}</span>
    </a>
  );
}

function FeatureCardDetailPage({ card }) {
  const detail = featureCardDetails[card.id];
  const { t } = useLang();

  return (
    <section className="standalone-page feature-detail-page" aria-labelledby="feature-detail-title">
      <DevNotice />
      <BackHomeLink className="feature-detail-back" />
      <article className="feature-detail-panel">
        <p className="eyebrow">{t(detail.eyebrow)}</p>
        <h1 id="feature-detail-title">{t(card.title)}</h1>
        <p className="feature-detail-summary">{t(detail.summary)}</p>
        <div className="feature-detail-sections">
          {detail.sections.map((section) => (
            <section key={section.title}>
              <h2>{t(section.title)}</h2>
              <p>{t(section.text)}</p>
            </section>
          ))}
        </div>
        {card.offerings && (
          <section className="feature-detail-topics" aria-labelledby="feature-detail-topics-title">
            <h2 id="feature-detail-topics-title">{t("Related topics")}</h2>
            <ul>
              {card.offerings.map((offering) => <li key={offering}>{t(offering)}</li>)}
            </ul>
          </section>
        )}
        {detail.note && (
          <aside className="feature-detail-note">
            <strong>{t(detail.note.title)}</strong>
            <p>{t(detail.note.text)}</p>
          </aside>
        )}
        <div className="feature-detail-actions">
          <a className="button button-dark" href={detail.actionHref}>{t(detail.actionLabel)}</a>
        </div>
      </article>
    </section>
  );
}

function ServiceIcon({ name }) {
  const iconPaths = {
    water: <><path d="M12 3.5S6.5 10 6.5 14a5.5 5.5 0 0 0 11 0C17.5 10 12 3.5 12 3.5Z" /><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" /></>,
    church: <><path d="M4 20h16M6 20v-9l6-4 6 4v9M9 20v-5h6v5M12 3v4M10 5h4" /><path d="M3 11 12 5l9 6" /></>,
    book: <><path d="M12 6.5C9.5 4.5 6 4.5 3.5 5.5v13c2.5-1 6-1 8.5 1 2.5-2 6-2 8.5-1v-13C18 4.5 14.5 4.5 12 6.5Z" /><path d="M12 6.5v13" /></>,
    people: <><circle cx="9" cy="8" r="3" /><path d="M3.5 19v-1.5a5.5 5.5 0 0 1 11 0V19M17 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 4.8V19" /></>,
    music: <><path d="M10 18V5l10-2v13" /><circle cx="7" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></>,
    stem: <><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M8 15h8" /><path d="m10 12 1.5 1.5L14 11" /></>,
    heart: <><path d="M20.5 8.5c0 5-8.5 11-8.5 11s-8.5-6-8.5-11a4.5 4.5 0 0 1 8.5-2 4.5 4.5 0 0 1 8.5 2Z" /></>,
    rings: <><circle cx="9" cy="13" r="5.5" /><circle cx="15" cy="13" r="5.5" /><path d="m9 4 2-2 2 2-2 2-2-2Z" /></>,
    chalice: <><path d="M7 4h10l-1 7a4 4 0 0 1-8 0L7 4ZM12 15v5M8 21h8M7 7H4v2a4 4 0 0 0 4 4M17 7h3v2a4 4 0 0 1-4 4" /></>,
    email: <><path d="M3 5h18v14H3zM3 6l9 7 9-7" /></>,
    phone: <><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a14 14 0 0 1-7-7l3-2-2-5Z" /></>,
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {iconPaths[name]}
    </svg>
  );
}

function SocialIcon({ name }) {
  const icons = {
    Facebook: <><path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v5h4v-5h3l1-4h-4V9a1 1 0 0 1 1-1Z" /></>,
    WhatsApp: <><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z" /><path d="M9 8.5c.5 2.5 2 4 4.5 5l1-1 2 1c-.2 1.3-1.1 2-2.3 2-3.5-.5-6.2-3.2-6.7-6.7 0-1.2.7-2.1 2-2.3l1 2-1 1Z" /></>,
    Instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.8" r=".7" fill="currentColor" stroke="none" /></>,
    Telegram: <><path d="m3 11 18-7-5 17-4-7-9-3Z" /><path d="m12 14 9-10M12 14l-1 7" /></>,
    Website: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
    YouTube: <><path d="M21 7.5a2.5 2.5 0 0 0-1.8-1.8C17.6 5.3 12 5.3 12 5.3s-5.6 0-7.2.4A2.5 2.5 0 0 0 3 7.5a26 26 0 0 0-.4 4.5 26 26 0 0 0 .4 4.5 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.2.4 7.2.4s5.6 0 7.2-.4a2.5 2.5 0 0 0 1.8-1.8 26 26 0 0 0 .4-4.5 26 26 0 0 0-.4-4.5Z" /><path d="m10 9 5 3-5 3V9Z" /></>,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}

function Visit() {
  const { lang, t } = useLang();
  return (
    <section className="visit section-pad" id="visit" aria-labelledby="visit-title">
      <div className="section-heading visit-heading">
        <div>
          <p className="eyebrow">{t("Your first visit")}</p>
          <h2 id="visit-title">{lang === "am" ? <>እርስዎን ለመቀበል <em>ደስተኞች ነን።</em></> : <>We’d be glad to <em>welcome you.</em></>}</h2>
        </div>
        <p className="section-description">{t("We’re located in Chantilly. Explore visit details and contact us for current service information.")}</p>
      </div>
      <div className="feature-grid">
        {visitHighlights.map((card) => <FeatureCard card={card} key={card.title} />)}
      </div>
    </section>
  );
}

function DonationOptions() {
  const { lang, t } = useLang();
  return (
    <div className="donation-grid">
      <article className="donation-card">
        <img src="/giving/cashapp-qr.png" alt={t("Cash App QR code for $holytrinityvaeotc")} width="300" height="294" loading="lazy" />
        <h3>{t("Give with Cash App")}</h3>
        <p>{t("Scan the code, or send your gift to")} <strong>$holytrinityvaeotc</strong>{lang === "am" ? "" : "."}</p>
        <a className="button button-dark" href="https://cash.app/$holytrinityvaeotc" target="_blank" rel="noopener noreferrer">{t("Open Cash App")}</a>
      </article>
      <article className="donation-card">
        <img src="/giving/zelle-qr.png" alt={t("Zelle QR code for Menbere Tsebaot Holy Trinity VA EOTC")} width="300" height="300" loading="lazy" />
        <h3>{t("Give with Zelle")}</h3>
        <p>{t("Open your banking app, choose Zelle, and scan this code. The recipient is Menbere Tsebaot Holy Trinity VA EOTC.")}</p>
      </article>
      <article className="donation-card">
        <h3>{t("Give securely with Square")}</h3>
        <p>{t("Use Square Checkout to support Holy Trinity safely online.")}</p>
        <a className="button button-dark" href="https://checkout.square.site/merchant/ML3H3FJGKSZ3M/checkout/YVMAKK726OCP677HCS7WCB4U?src=sheet" target="_blank" rel="noopener noreferrer">{t("Open Square Checkout")}</a>
      </article>
    </div>
  );
}

const IMPACT = [
  ["church", "Worship & parish needs", "Your gift supports church operations, worship services, and the ongoing needs of our parish."],
  ["book", "Children & youth education", "Your gift supports children’s Bible study, tutoring, and youth programs."],
  ["people", "Fellowship & outreach", "Your gift supports community fellowship and outreach to members, families, and visitors."],
  ["heart", "Growth of our parish", "Your gift supports the continued growth and development of our parish for generations to come."],
];

function GivingImpact() {
  const [active, setActive] = useState(0);
  const { t } = useLang();
  return (
    <div className="impact">
      <div className="impact-row" role="group" aria-label={t("What your gift supports")}>
        {IMPACT.map(([icon, label], i) => (
          <button key={label} type="button" className="impact-chip" aria-pressed={i === active} onClick={() => setActive(i)} onPointerEnter={(e) => { if (e.pointerType === "mouse") setActive(i); }}>
            <span aria-hidden="true"><ServiceIcon name={icon} /></span>{t(label)}
          </button>
        ))}
      </div>
      <p className="impact-detail" aria-live="polite" key={active}>{t(IMPACT[active][2])}</p>
    </div>
  );
}

function Giving() {
  const { lang, t } = useLang();
  return (
    <section className="giving section-pad" id="giving" aria-labelledby="giving-title">
      <div className="section-heading giving-heading">
        <div>
          <p className="eyebrow">{t("Support the community")}</p>
          <h2 id="giving-title">{lang === "am" ? <>በዓላማ <em>መስጠት።</em></> : <>Giving with <em>purpose.</em></>}</h2>
        </div>
        <p className="section-description">{t("Give by Cash App, Zelle, or Square. Scan a code in your phone or banking app, or open the online checkout.")}</p>
      </div>
      <GivingImpact />
      <DonationOptions />
      <div className="giving-actions">
        <a className="button button-dark" href="#support">{t("More about supporting the church")}</a>
      </div>
    </section>
  );
}

function SupportPage() {
  const { t } = useLang();
  return (
    <section className="standalone-page support-page" aria-labelledby="support-title">
      <div className="support-layout">
        <div className="support-intro">
          <p className="eyebrow">{t("Stewardship")}</p>
          <h1 id="support-title">{t("Support the mission of the church")}</h1>
          <p>{t("Your generosity, time, and contributions strengthen Menbere Tsebaot Holy Trinity and support the growth of our parish community. Everyone who would like to contribute is welcome.")}</p>
          <h2 className="support-subhead">{t("Ways to give & get involved")}</h2>
          <ul className="support-list">
            <li><strong>{t("Monthly membership contributions")}</strong><span>{t("Regular gifts from members support ongoing parish needs and activities.")}</span></li>
            <li><strong>{t("Donations")}</strong><span>{t("Voluntary financial gifts strengthen the church and its mission.")}</span></li>
            <li><strong>{t("Volunteer your time")}</strong><span>{t("Share your skills and talents with church activities, education, and community initiatives.")}</span></li>
            <li><strong>{t("Donate church materials")}</strong><span>{t("Supplies and materials that support worship and parish operations.")}</span></li>
          </ul>
          <h2 className="support-subhead">{t("What your support makes possible")}</h2>
          <ul className="support-list support-list-plain">
            <li>{t("Church operations and ongoing parish needs")}</li>
            <li>{t("Worship services and religious activities")}</li>
            <li>{t("Children’s and youth education programs")}</li>
            <li>{t("Community fellowship and outreach")}</li>
            <li>{t("The continued growth and development of our parish")}</li>
          </ul>
          <p>{t("Questions or want to contribute? Call")} <a href="tel:+15717766519">571-776-6519</a>.</p>
          <div className="secure-giving-copy">
            <strong>{t("Giving with care")}</strong>
              <p>{t("Gifts go directly to the church through Cash App, Zelle, or Square. This website never collects or stores card or bank details.")}</p>
          </div>
        </div>
        <div className="giving-form"><h2>{t("Giving options")}</h2><DonationOptions /><p className="giving-disclaimer">{t("Gifts are sent directly through Cash App, Zelle, or Square. This website does not collect or store payment details.")}</p></div>
      </div>
    </section>
  );
}

function Contact() {
  const { lang, t } = useLang();
  return (
    <section className="contact section-pad" id="contact" aria-labelledby="contact-title">
      <div className="section-heading contact-heading">
        <div>
          <p className="eyebrow">{t("We’re here to help")}</p>
          <h2 id="contact-title">{lang === "am" ? <>ከእኛ ጋር <em>ይገናኙ።</em></> : <>Let’s <em>connect.</em></>}</h2>
        </div>
        <p className="section-description">{t("Have a question about the church, its services, or a future visit? Reach out using the details below.")}</p>
      </div>
      <div className="feature-grid">
        {contactHighlights.map((card) => <FeatureCard card={card} key={card.title} />)}
      </div>
      <InquiryForm />
      <div className="contact-social">
        <h3>{t("Connect with us")}</h3>
        <nav className="social-links" aria-label={t("Social media")}>
          {socialLinks.map((link) => (
            <a href={link.href} key={link.name}>
              <SocialIcon name={link.name} />
              <span>{link.name}</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

function AdminPage() {
  const [activeTab, setActiveTab] = useState("Overview");
  const tabs = ["Overview", "Members", "Volunteers", "Events", "Giving", "Announcements", "Settings"];
  const tabCopy = {
    Members: "Member records and profile requests will be managed here once secure member tools are connected.",
    Volunteers: "Review volunteer interests and coordinate service opportunities from this workspace.",
    Events: "Create and maintain church events after the approved publishing workflow is in place.",
    Giving: "A finance dashboard and payment reconciliation will be available here after secure payment processing is configured. No donation data is connected in this preview.",
    Announcements: "Prepare church updates for review before they are shared with the community.",
    Settings: "Administrative roles, permissions, and organization settings will be configured here.",
  };

  return (
    <section className="standalone-page admin-page" aria-labelledby="admin-title">
      <DevNotice />
      <div className="standalone-heading">
        <p className="eyebrow">Internal workspace</p>
        <h1 id="admin-title">Church administration</h1>
        <p>Tools for coordinating community information and church operations.</p>
      </div>
      <div className="admin-access-notice" role="note">
        <strong>Preview only — administrator access is not enabled.</strong>
        <span>This page is not linked in public navigation, but this static website does not provide authentication or access control. Do not enter private member information until secure sign-in and server-side permissions are implemented.</span>
      </div>
      <div aria-label="Administration sections" className="admin-tabs" role="tablist">
        {tabs.map((tab) => (
          <button
            aria-controls="admin-tab-panel"
            aria-selected={activeTab === tab}
            id={`admin-tab-${tab.toLowerCase()}`}
            key={tab}
            onClick={() => setActiveTab(tab)}
            role="tab"
            type="button"
          >
            {tab}
          </button>
        ))}
      </div>
      <section
        aria-labelledby={`admin-tab-${activeTab.toLowerCase()}`}
        className="admin-tab-panel"
        id="admin-tab-panel"
        role="tabpanel"
      >
        {activeTab === "Overview" ? (
          <>
            <h2>Overview</h2>
            <p>Administrative tools are being prepared. No member records or operational data are currently connected.</p>
            <div className="admin-overview-grid">
              <article><span>Members</span><strong>Not connected</strong></article>
              <article><span>Volunteer requests</span><strong>Not connected</strong></article>
              <article><span>Upcoming events</span><strong>Not connected</strong></article>
            </div>
          </>
        ) : (
          <>
            <h2>{activeTab}</h2>
            <p>{tabCopy[activeTab]}</p>
            <p className="muted-note">This section will be available when the church’s secure administration system is ready.</p>
          </>
        )}
      </section>
    </section>
  );
}

function MembersVisitorsPage() {
  const [membershipNotice, setMembershipNotice] = useState("");
  const [visitNotice, setVisitNotice] = useState("");
  const { t } = useLang();

  return (
    <section className="standalone-page members-visitors-page" aria-labelledby="members-visitors-title">
      <DevNotice />
      <div className="members-visitors-heading">
        <div>
          <p className="eyebrow">{t("A warm welcome")}</p>
          <h1 id="members-visitors-title">{t("Members & Visitors")}</h1>
        </div>
        <p>{t("Whether you’re exploring membership or planning your first visit, we’d be glad to hear from you and help you take the next step.")}</p>
      </div>
      <div className="secure-form-notice" role="note">
        <strong>{t("Secure forms are being prepared.")}</strong>
        <span>{t("This is a preview only. Information entered here is not sent or saved. Before launch, submissions will need secure, access-controlled handling.")}</span>
      </div>
      <div className="info-grid">
        <article>
          <h2>{t("Becoming a member")}</h2>
          <p>{t("We welcome individuals and families who wish to make our church their spiritual home. When you reach out, please share:")}</p>
          <ul>
            <li>{t("Your full name and contact information")}</li>
            <li>{t("Names of family members who wish to join")}</li>
            <li>{t("Your interest in becoming part of our church community")}</li>
            <li>{t("Any questions about membership and monthly contributions")}</li>
          </ul>
        </article>
        <article>
          <h2>{t("Visiting our church")}</h2>
          <p>{t("First-time visitors are always welcome, whether you are exploring the Ethiopian Orthodox Tewahedo faith or looking for a church community. For visitor inquiries, please share:")}</p>
          <ul>
            <li>{t("Your name and preferred contact information")}</li>
            <li>{t("The date you plan to visit and how many people are coming")}</li>
            <li>{t("Any questions or assistance you may need")}</li>
          </ul>
        </article>
        <article>
          <h2>{t("What happens next")}</h2>
          <ol>
            <li>{t("A parish representative follows up with you.")}</li>
            <li>{t("We answer questions about worship, traditions, and membership.")}</li>
            <li>{t("We share upcoming services and ways to get involved.")}</li>
            <li>{t("If you are interested in membership, we discuss next steps.")}</li>
          </ol>
        </article>
      </div>
      <div className="members-visitors-grid">
        <form
          className="site-form member-interest-form"
          onSubmit={(event) => {
            event.preventDefault();
            setMembershipNotice(t("Thank you for reaching out. This preview did not send or save your information. Please email dmmeotc@gmail.com to begin a membership conversation."));
          }}
        >
          <h2>{t("Membership interest")}</h2>
          <p className="form-intro">{t("Share a few details and our church team can help you learn about becoming part of the community.")}</p>
          <div className="member-name-fields">
            <div className="site-form-field">
              <label htmlFor="member-first-name">{t("First name")}</label>
              <input autoComplete="given-name" id="member-first-name" name="firstName" required />
            </div>
            <div className="site-form-field">
              <label htmlFor="member-last-name">{t("Last name")}</label>
              <input autoComplete="family-name" id="member-last-name" name="lastName" required />
            </div>
            <div className="site-form-field">
              <label htmlFor="member-email">{t("Email")}</label>
              <input autoComplete="email" id="member-email" name="email" required type="email" />
            </div>
            <div className="site-form-field">
              <label htmlFor="member-phone">{t("Phone")}</label>
              <input autoComplete="tel" id="member-phone" name="phone" type="tel" />
            </div>
          </div>
          <label htmlFor="member-language">{t("Preferred language")}</label>
          <select defaultValue="English" id="member-language" name="language">
            <option value="English">{t("English")}</option>
            <option value="Amharic">{t("Amharic")}</option>
            <option value="Other">{t("Other")}</option>
          </select>
          <label htmlFor="member-participation">{t("How would you like to participate?")} <span>{t("(optional)")}</span></label>
          <textarea id="member-participation" name="participation" rows={3} />
          <button className="button button-gold form-submit" type="submit">{t("Submit membership inquiry")}</button>
          {membershipNotice && <p aria-live="polite" className="form-notice">{membershipNotice}</p>}
        </form>

        <form
          className="site-form visit-request-form"
          onSubmit={(event) => {
            event.preventDefault();
            setVisitNotice(t("Thank you for your interest in visiting. This preview did not send or save your information. Please email dmmeotc@gmail.com and our team will be glad to help."));
          }}
        >
          <h2>{t("Plan your visit")}</h2>
          <p className="form-intro">{t("Let us know how to reach you if you have questions before visiting.")}</p>
          <label htmlFor="visitor-name">{t("Name")}</label>
          <input autoComplete="name" id="visitor-name" name="name" required />
          <label htmlFor="visitor-contact">{t("Email or phone")}</label>
          <input id="visitor-contact" name="contact" required />
          <label htmlFor="visitor-date">{t("Planned visit date")} <span>{t("(optional)")}</span></label>
          <input id="visitor-date" name="visitDate" type="date" />
          <label htmlFor="visitor-party">{t("Number of people attending")} <span>{t("(optional)")}</span></label>
          <input id="visitor-party" name="party" type="number" min="1" max="50" inputMode="numeric" />
          <label htmlFor="visitor-message">{t("Message or questions")} <span>{t("(optional)")}</span></label>
          <textarea id="visitor-message" name="message" rows={4} />
          <button className="button button-dark form-submit" type="submit">{t("Send visit inquiry")}</button>
          <p className="church-address">{t("Holy Trinity Ethiopian Orthodox Church")}<br />14595 Avion Pkwy, Chantilly, VA 20151</p>
          {visitNotice && <p aria-live="polite" className="form-notice">{visitNotice}</p>}
        </form>
      </div>
    </section>
  );
}

function VolunteerPage() {
  const [requestNotice, setRequestNotice] = useState("");
  const { lang, t } = useLang();

  return (
    <section className="standalone-page volunteer-page" aria-labelledby="volunteer-title">
      <DevNotice />
      <div className="standalone-heading">
        <p className="eyebrow">{t("Serve together")}</p>
        <h1 id="volunteer-title">{t("Share your time and gifts")}</h1>
        <p>{t("Volunteering is a meaningful way to serve God, strengthen our church community, and share your gifts. Every contribution matters, whether you can offer a few hours or a regular commitment.")}</p>
      </div>
      <div className="standalone-content-grid">
        <div className="volunteer-details">
          <h2>{t("Current volunteer opportunities")}</h2>
          <ul className="volunteer-roles">
            <li><strong>{t("Sunday School teaching")}</strong><span>{t("Support the faith development of children and youth by assisting with Bible study lessons and age-appropriate learning activities.")}</span></li>
            <li><strong>{t("Church setup & preparation")}</strong><span>{t("Help arrange, organize, and prepare church spaces and materials for worship and other activities.")}</span></li>
            <li><strong>{t("Fundraising activities")}</strong><span>{t("Help organize fundraising events and encourage community participation.")}</span></li>
            <li><strong>{t("Mentorship")}</strong><span>{t("Share knowledge, encouragement, and a positive example with children and youth.")}</span></li>
          </ul>
          <h3>{t("What we ask of volunteers")}</h3>
          <p>{t("Serve with commitment, respect, and a positive attitude; work cooperatively with church leadership and fellow volunteers; respect church traditions and community members; and be dependable about your availability.")}</p>
          <h3>{t("Child & youth safeguarding")}</h3>
          <p>{t("Volunteers working with children and youth are expected to prioritize their safety, dignity, and well-being. Any applicable screening, supervision, and safeguarding steps are completed under parish policies before starting these roles.")}</p>
          {lang === "am"
            ? <p>ስምዎን፣ የሚፈልጉትን የአገልግሎት ድርሻ፣ ተዛማጅ ልምድዎን እና በአጠቃላይ የሚገኙበትን ጊዜ ይዘው በ<a href="tel:+15717766519">571-776-6519</a> ይደውሉ።</p>
            : <p>Call <a href="tel:+15717766519">571-776-6519</a> with your name, the role that interests you, relevant experience, and your general availability.</p>}
        </div>
        <form
          className="site-form volunteer-form"
          onSubmit={(event) => {
            event.preventDefault();
            setRequestNotice(t("This online form is a preview and does not send or store information yet. Please email dmmeotc@gmail.com to express your interest."));
          }}
        >
          <h2>{t("Volunteer interest")}</h2>
          <label htmlFor="volunteer-name">{t("Full name")}</label>
          <input autoComplete="name" id="volunteer-name" name="name" required />
          <label htmlFor="volunteer-email">{t("Email address")}</label>
          <input autoComplete="email" id="volunteer-email" name="email" required type="email" />
          <label htmlFor="volunteer-area">{t("Area of interest")}</label>
          <select defaultValue="" id="volunteer-area" name="area" required>
            <option disabled value="">{t("Choose an area")}</option>
            <option>{t("Sunday School teaching")}</option>
            <option>Church setup and preparation</option>
            <option>{t("Fundraising activities")}</option>
            <option>{t("Mentorship")}</option>
            <option>Something else</option>
          </select>
          <label htmlFor="volunteer-note">{t("Anything else you’d like us to know? (optional)")}</label>
          <textarea id="volunteer-note" name="note" rows={3} />
          <button className="button button-dark" type="submit">{t("Share my interest")}</button>
          {requestNotice && <p aria-live="polite" className="form-notice">{requestNotice}</p>}
        </form>
      </div>
    </section>
  );
}

function PlaceholderPage({ title, summary }) {
  const { t } = useLang();
  return (
    <section className="standalone-page placeholder-page" aria-labelledby="placeholder-title">
      <p className="eyebrow">{t("Holy Trinity Ethiopian Orthodox Church")}</p>
      <h1 id="placeholder-title">{t(title)}</h1>
      <p className="placeholder-summary">{t(summary)}</p>
      <div className="placeholder-status">
        <span aria-hidden="true" className="placeholder-status-mark" />
        <div>
          <h2>{t("This page is currently under development")}</h2>
          <p>{t("We’re preparing accurate, helpful information for our community. In the meantime, please contact the church if you need assistance or have a question.")}</p>
        </div>
      </div>
      <div className="placeholder-actions">
        <a className="button button-dark" href="#contact">{t("Contact the church")}</a>
        <BackHomeLink />
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <div className="footer-give">
        <div><h2>{t("Give with purpose")}</h2><p>{t("Your gift sustains worship, teaches our children, and serves our community.")}</p></div>
        <a className="button button-gold" href="#giving">{t("Give today")}</a>
      </div>
      <div className="footer-cols">
        <div className="footer-about">
          <Brand footer />
          <p className="footer-welcome">{t("A place to worship.")}<br />{t("A community to call home.")}</p>
          <address>14595 Avion Pkwy<br />Chantilly, VA 20151<br /><a href="tel:+15717766519">571-776-6519</a></address>
        </div>
        <nav aria-label={t("Explore")}><h2>{t("Explore")}</h2>{footerLinks.slice(0, 5).map((l) => <a href={l.href} key={l.href}>{t(l.label)}</a>)}</nav>
        <nav aria-label={t("Get involved")}><h2>{t("Get involved")}</h2>{footerLinks.slice(5).map((l) => <a href={l.href} key={l.href}>{t(l.label)}</a>)}</nav>
        <div className="footer-visit">
          <h2>{t("Worship with us")}</h2>
          <p>{t("Sunday, 4:00 AM – 11:00 AM EST")}<br />{t("Saturday deacon education for children, 6:00 – 7:00 PM EST")}</p>
          <nav className="social-links" aria-label={t("Social media")}>{socialLinks.map((l) => <a href={l.href} key={l.name} aria-label={l.name}><SocialIcon name={l.name} /></a>)}</nav>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {t("Menbere Tsebaot Holy Trinity Ethiopian Orthodox Church")}</span>
        <a href="#home">{t("Back to top ↑")}</a>
      </div>
    </footer>
  );
}

const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=14595+Avion+Pkwy%2C+Chantilly%2C+VA";
const PH = (name) => `/placeholders/${name}.svg`;

function Photo({ src, alt, note = "Illustrative reference · replace with parish photo" }) {
  const { t } = useLang();
  return (
    <figure className="v2-photo">
      <img src={src} alt={alt} loading="lazy" width="1600" height="1000" />
      <figcaption>{t(note)}</figcaption>
    </figure>
  );
}

const REEL = [
  { src: "/images/children-choir.webp", label: "Children singing praises", am: "የሕፃናት መዝሙር" },
  { src: "/images/church-ceremony.webp", label: "The priest’s blessing", am: "የካህናት ቡራኬ" },
  { src: "/images/children-choir-camp.webp", label: "Children in worship and prayer", am: "ሕፃናት በጸሎት" },
];

// Looping hero reel: crossfading scenes with a slow zoom. Drop a real clip at /public/videos/hero-reel.mp4 and it plays on top automatically.
function HeroReel() {
  const [hasVideo, setHasVideo] = useState(true);
  return (
    <div className="reel" aria-hidden="true">
      {REEL.map((scene, i) => (
        <figure className="reel-scene" key={scene.src} style={{ "--i": i } as React.CSSProperties}>
          <img src={scene.src} alt="" />
          </figure>
      ))}
      {REEL.map((scene, i) => (
        <p className="reel-caption" key={scene.label} style={{ "--i": i } as React.CSSProperties}><b lang="am">{scene.am}</b>{scene.label}</p>
      ))}
      {hasVideo && (
        <video className="reel-video" autoPlay muted loop playsInline preload="none" onError={() => setHasVideo(false)}>
          <source src="/videos/hero-reel.mp4" type="video/mp4" onError={() => setHasVideo(false)} />
        </video>
      )}
    </div>
  );
}

function EthiopianDate() {
  const [text, setText] = useState({ am: "", en: "" });
  const { lang, t } = useLang();
  useEffect(() => {
    const now = new Date();
    setText({
      am: new Intl.DateTimeFormat("am-ET-u-ca-ethiopic", { dateStyle: "full" }).format(now).replace(/\s*AM$/, ""),
      en: new Intl.DateTimeFormat("en-US-u-ca-ethiopic", { dateStyle: "long" }).format(now).replace(/\s*(ERA\d|AM)$/, ""),
    });
  }, []);
  if (!text.am) return <div className="v2-date" aria-hidden="true" />;
  return (
    <div className="v2-date">
      <span lang="am">{text.am}</span>
      <small>{t("Ethiopian calendar")}{lang === "am" ? "" : ` · ${text.en}`}</small>
    </div>
  );
}

function HeroV2() {
  const { lang, t } = useLang();
  return (
    <section className="v2-hero" id="home" aria-labelledby="hero-title">
      <HeroReel />
      <div className="netela" aria-hidden="true" />
      <div className="v2-hero-inner">
        <div className="v2-hero-copy">
          {lang === "am"
            ? <p className="v2-ge" lang="en">Menbere Tsebaot Holy Trinity</p>
            : <p className="v2-ge" lang="am">መንበረ ጸባኦት ቅድስት ሥላሴ</p>}
          <h1 id="hero-title">{t("Menbere Tsebaot")} <span>{t("Holy Trinity")}</span></h1>
          <p className="v2-lead">{t("A place of worship, faith, and fellowship in Chantilly, Virginia. Ancient faith, living worship, and a warm welcome for everyone.")}</p>
          <div className="v2-actions">
            <a className="button button-gold" href="#visit">{t("Plan your visit")}</a>
          </div>
        </div>
        <aside className="v2-sunday" aria-label={t("This Sunday")}>
          <EthiopianDate />
          <h2>{t("Sunday worship")}</h2>
          <dl>
            <div><dt>{t("When")}</dt><dd>{t("Sundays, 4:00 AM – 11:00 AM EST")}</dd></div>
            <div><dt>{t("Where")}</dt><dd>14595 Avion Pkwy, Chantilly, VA 20151</dd></div>
            <div><dt>{t("Call")}</dt><dd><a href="tel:+15717766519">571-776-6519</a></dd></div>
          </dl>
          <a className="button button-light" href={MAPS_URL} target="_blank" rel="noopener noreferrer">{t("Get directions")}</a>
        </aside>
      </div>
    </section>
  );
}

function Split({ id, title, intro, image, alt, flip = false, tone = "paper", children }) {
  const { t } = useLang();
  return (
    <section className={`v2-split v2-${tone}${flip ? " is-flipped" : ""} section-pad`} id={id} aria-labelledby={`${id}-title`}>
      <div className="v2-split-text">
        <h2 id={`${id}-title`}>{t(title)}</h2>
        {intro && <p className="v2-intro">{t(intro)}</p>}
        {children}
      </div>
      <Photo src={image} alt={alt} />
    </section>
  );
}

function AboutV2() {
  const { t } = useLang();
  return (
    <Split id="about" title="A growing Ethiopian Orthodox Tewahedo family" image={PH("sanctuary")} alt="Illustration of a richly decorated Ethiopian Orthodox sanctuary"
      intro="Our mission is to build a strong, faith-centered church community where children, families, and individuals grow together in faith, prayer, and fellowship.">
      <h3>{t("Our parish")}</h3>
      <p>{t("Menbere Tsebaot Holy Trinity is a newly established parish in Chantilly, Virginia, under the Washington DC and Surrounding Area Diocese, founded through prayer, dedication, and community support.")}</p>
      <h3>{t("Our beliefs")}</h3>
      <p>{t("We embrace the faith, traditions, teachings, and spiritual heritage of the Ethiopian Orthodox Tewahedo Church, centered on worship, prayer, and fellowship.")}</p>
      <a className="text-link" href="#visit">{t("Come and see")}</a>
    </Split>
  );
}

function WorshipV2() {
  const { lang, t } = useLang();
  return (
    <Split id="worship" title="Worship & sacraments" tone="sage" flip image="/images/priest-blessing.webp" alt="Priest preparing a church sacrament before Ethiopian Orthodox icons"
      intro="Worship is at the heart of our life. Through prayer, praise, Holy Communion, and fellowship we grow closer to God together.">
      <p className="worship-when"><b>{t("Sundays")}</b> {t("4:00 AM – 11:00 AM EST · 14595 Avion Pkwy, Chantilly")}</p>
      <ul className="sacrament-grid">
        {[["Holy Communion", "The central sacrament of our life in Christ."], ["Baptism", "For families seeking baptism and Christian initiation."], ["Holy Matrimony", "For couples seeking the sacrament of marriage."], ["Other services", "Blessings and pastoral support. Please ask the parish."]].map(([name, text]) => (
          <li key={name}><strong>{t(name)}</strong><p>{t(text)}</p></li>
        ))}
      </ul>
      {lang === "am"
        ? <aside className="worship-note"><strong>ለምሥጢር እየተዘጋጁ ነው?</strong> አንዳንድ ምሥጢራት ከካህኑ ጋር አስቀድሞ ዝግጅት ይፈልጋሉ። ስለ መስፈርቶችና ስለ ቀጠሮ ለመጠየቅ የሰበካ ጉባኤውን በ<a href="tel:+15717766519">571-776-6519</a> ያነጋግሩ።</aside>
        : <aside className="worship-note"><strong>Preparing for a sacrament?</strong> Some sacraments need advance preparation with the priest. Contact the Parish Council at <a href="tel:+15717766519">571-776-6519</a> to ask about requirements and scheduling.</aside>}
    </Split>
  );
}

const TEEN_WEEKS = [
  ["Who We Are: Ethiopian Orthodox Tewahedo Identity", "John 1:1–14; Acts 8:26–39; 2 Thessalonians 2:15", "What “Orthodox” and “Tewahedo” mean, and how Scripture, Holy Tradition, worship, and community belong together."],
  ["The Ethiopian Church: History, Heritage, Language, and Service", "Micah 6:8; 1 Peter 4:10; Matthew 25:31–40; Acts 8:26–39", "Appreciating the Church’s Ethiopian history and living heritage, and seeing service as a core expression of faith."],
  ["The Bible, Holy Tradition, and the Church Fathers", "Luke 24:13–35; 2 Timothy 3:14–17; 2 Peter 1:20–21", "Finding Bible passages and understanding how Orthodox Christians read Scripture within the Church."],
  ["The Divine Liturgy, Church Space, Icons, and Chant", "Isaiah 6:1–8; Psalm 84; Hebrews 12:22–24; Revelation 4:8–11", "Key parts of the Divine Liturgy, and approaching worship with reverence and understanding."],
  ["The Holy Trinity and the Incarnation", "Matthew 28:19; John 1:1–18; 2 Corinthians 13:14; Philippians 2:5–11", "Belief in one God, the Father, the Son, and the Holy Spirit, and why the Incarnation matters."],
  ["The Seven Holy Mysteries (Sacraments)", "Matthew 28:19–20; John 3:5; John 6:51–58; James 5:14–16", "Naming the seven mysteries and understanding sacramental life as a path of grace and healing."],
  ["Saints, the Virgin Mary, Angels, and Christian Example", "Luke 1:46–55; Hebrews 12:1–2; Revelation 5:8; Matthew 22:30", "How saints point to Christ, and the difference between veneration and worship."],
  ["The Church Year: Feasts, Fasts, and Holy Seasons", "Luke 1:26–38; Matthew 2:1–12; Matthew 21:1–11; John 20:1–18; Acts 2:1–4", "Connecting major feasts and fasts to the story of salvation, and learning to check the Church calendar."],
  ["Prayer, Fasting, and a Rule of Life", "Matthew 6:5–18; Luke 18:9–14; Isaiah 58:6–10", "Building a realistic prayer routine and understanding fasting as spiritual training joined to love and mercy."],
  ["Repentance, Confession, Forgiveness, and Healing", "Luke 15:11–32; Psalm 50/51; John 20:22–23; James 5:16", "Telling shame from repentance, and practicing responsibility, forgiveness, and making amends."],
  ["Christian Character: Using Positive Words and Actions", "Ephesians 4:29–32; Proverbs 16:24; Matthew 5:14–16; Colossians 3:12–14", "Reflecting Christ in daily life through kind words and actions."],
  ["Christian Character: Friends, Dating, Family, and Boundaries", "Matthew 5:13–16; 1 Corinthians 13:4–7; Galatians 5:22–23; Ephesians 4:25–32", "Applying Orthodox Christian virtues to relationships, peer pressure, conflict, consent, and boundaries."],
  ["Faith in the Digital World: Social Media, Truth, and Mental Well-being", "Philippians 4:8; Ephesians 4:29; Proverbs 12:18; Matthew 7:12", "Using Christian principles for online behavior, misinformation, comparison, privacy, and cyberbullying."],
  ["Christian Leadership, Humility, and Being a Witness to Christ", "Mark 10:42–45; John 13:1–17; Philippians 2:3–8; 1 Timothy 4:12", "Leadership as service, humility as modeled by Jesus Christ, and witnessing through words and daily choices."],
  ["Seeking Help in Challenging Times", "Psalm 34:18; Matthew 26:36–39; Galatians 6:2; Proverbs 11:14", "Finding strength in faith during hard times, seeking wise help, and responding with compassion to others."],
];

function ChipExplorer({ items, label, id }) {
  const [active, setActive] = useState(0);
  const { t } = useLang();
  const item = items[active];
  function onKey(event, i) {
    const next = event.key === "ArrowRight" || event.key === "ArrowDown" ? (i + 1) % items.length : event.key === "ArrowLeft" || event.key === "ArrowUp" ? (i - 1 + items.length) % items.length : event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : -1;
    if (next < 0) return;
    event.preventDefault();
    setActive(next);
    document.getElementById(`${id}-chip-${next}`)?.focus();
  }
  return (
    <div className="chipx">
      <div className="chipx-list" role="tablist" aria-label={t(label)}>
        {items.map((it, i) => (
          <button
            key={it.title}
            id={`${id}-chip-${i}`}
            className="chipx-chip"
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") setActive(i); }}
            onKeyDown={(e) => onKey(e, i)}
          >
            <b>{it.chip}</b>
            <span>{it.head}</span>
          </button>
        ))}
      </div>
      <div className="chipx-panel" id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-chip-${active}`} aria-live="polite" key={active}>
        <span className="v2-tag">{item.chip}</span>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
        {item.small && <small>{item.small}</small>}
      </div>
    </div>
  );
}

const TEEN_HEADS = ["Our identity", "Ethiopian heritage", "Bible & Tradition", "Divine Liturgy", "Holy Trinity", "Seven Mysteries", "Saints & Mary", "Church year", "Prayer & fasting", "Repentance", "Kind words", "Friends & family", "Digital world", "Leadership", "Seeking help"];

function TeenCurriculum() {
  const { t } = useLang();
  const items = TEEN_WEEKS.map(([title, scripture, aim], i) => ({ chip: `${t("Week")} ${i + 1}`, head: t(TEEN_HEADS[i]), title: t(title), text: t(aim), small: t(scripture) }));
  return (
    <div className="v2-curriculum">
      <h3>{t("Teen Class: a 15-week journey")}</h3>
      <p className="v2-curriculum-intro">{t("Hover or tap a week to see its topic, aim, and Scripture. Each 75-minute lesson combines Scripture, discussion, practice, and service. Topics and timing are confirmed with our parish priest.")}</p>
      <ChipExplorer items={items} label="Teen Class weeks" id="teen" />
    </div>
  );
}

function ProgramsV2() {
  const { lang, t } = useLang();
  const groups = [
    ["Kids Bible Study", "Ages 4 to 7", "Introducing young children to Bible stories, Christian values, and the foundations of faith."],
    ["Preteen Bible Study", "Ages 8 to 11", "Encouraging a deeper understanding of Scripture, faith, and Christian living."],
    ["Teen Class", "Ages 12 to 18", "Helping teenagers strengthen their faith, develop spiritual understanding, and build a meaningful relationship with God."],
  ];
  return (
    <section className="v2-programs v2-paper section-pad" id="community" aria-labelledby="programs-title">
      <div className="v2-head">
        <h2 id="programs-title">{t("Children, youth & learning")}</h2>
        <p className="v2-intro">{t("We nurture the spiritual, intellectual, and personal growth of our children and youth with age-appropriate Bible study and encouragement in learning, creativity, and academic development.")}</p>
      </div>
      <div className="v2-ages">
        {groups.map(([name, age, text]) => (
          <article key={name}><span>{t(age)}</span><h3>{t(name)}</h3><p>{t(text)}</p></article>
        ))}
      </div>
      <TeenCurriculum />
      <div className="v2-programs-extra">
        <Photo src="/images/children-study-wide.webp" alt="Children gathered around a table for church learning and activities" note="Children's learning program · user-provided photo" />
        <div className="v2-more">
          <p className="eyebrow">{t("Beyond Bible study")}</p>
          <h3 className="v2-more-title">{t("More ways to learn and grow")}</h3>
          <ul className="v2-more-list">
            <li><div><strong>{t("STEM & academic enrichment")}</strong><p>{t("Math tutoring, STEM activities, and ergonomic design projects build skills, creativity, and critical thinking.")}</p></div></li>
            <li><div><strong>{t("Music & song learning")}</strong><p>{t("Children and youth learn to appreciate church music, spiritual songs, and our Ethiopian Orthodox Tewahedo heritage.")}</p></div></li>
            <li><div><strong>{t("Deacon education for children")}</strong><p>{t("Every Saturday, 6:00 PM – 7:00 PM EST.")}</p></div></li>
          </ul>
          <p className="v2-more-contact">{t("For class schedules, enrollment, and volunteer opportunities, call the Parish Council at")} <a href="tel:+15717766519">571-776-6519</a>{lang === "am" ? "።" : "."}</p>
        </div>
      </div>
    </section>
  );
}

function NewsV2() {
  const { lang, t } = useLang();
  const items = [
    ["Every Sunday · 4:00 AM – 11:00 AM EST", "Sunday Church Service", "Weekly worship with prayer, hymns, and Holy Communion at 14595 Avion Pkwy, Chantilly."],
    ["Every Saturday · 6:00 – 7:00 PM EST", "Deacon Education for Children", "Weekly learning for children as they grow in the life of the Church."],
    ["January 7, 2027", "Ethiopian Christmas (Genna)", "Celebrate the birth of Jesus Christ through traditional worship, prayer, and fellowship."],
    ["January 19, 2027", "Timkat (Epiphany)", "The baptism of Jesus Christ and the revelation of the Holy Trinity, one of the most important celebrations of the Church."],
    ["February 23 · Annual", "Kidane Mihiret (Covenant of Mercy)", "A celebration honoring the Covenant of Mercy and the Blessed Virgin Mary, with prayer, reflection, and fellowship."],
    ["May 2, 2027", "Ethiopian Easter (Fasika)", "The resurrection of our Lord Jesus Christ, Christ’s victory over death, and the promise of eternal life."],
    ["July 14 · Annual", "Silase (Holy Trinity) Feast", "A feast honoring the Holy Trinity: the Father, the Son, and the Holy Spirit."],
  ];
  return (
    <section className="v2-news v2-sage section-pad" id="news" aria-labelledby="news-title">
      <div className="v2-head">
        <h2 id="news-title">{t("Services & celebrations")}</h2>
        <p className="v2-intro">{t("Our weekly services and annual celebrations. All are welcome. For details, call")} <a href="tel:+15717766519">571-776-6519</a>{lang === "am" ? "።" : "."}</p>
      </div>
      <ChipExplorer id="news" label="Services and celebrations" items={items.map(([enTag, enTitle, enText]) => { const tag = t(enTag), title = t(enTitle); return { chip: tag.split(" · ")[0], head: title, title, text: t(enText), small: tag.includes(" · ") ? tag.split(" · ")[1] : "" }; })} />
    </section>
  );
}

function GalleryV2() {
  const { t } = useLang();
  const [viewing, setViewing] = useState<number | null>(null);
  const shots: Array<{ src: string; label: string; alt: string; kind?: string; fit?: "contain" }> = [
    { src: PH("sanctuary"), label: "Sanctuary", alt: "Illustration of an Ethiopian Orthodox sanctuary interior" },
    { src: "/images/holy-trinity-clergy.webp", label: "Our clergy", alt: "Holy Trinity clergy member outside the church at 14595 Avion Parkway", kind: "User-provided photo", fit: "contain" },
    { src: "/images/children-choir.webp", label: "Children singing", alt: "Children's choir in traditional Ethiopian Orthodox clothing during a church gathering", kind: "User-provided photo" },
    { src: "/images/children-choir-camp.webp", label: "Children's summer camp", alt: "Children singing and praying at an Ethiopian Orthodox church summer camp", kind: "User-provided photo" },
    { src: "/images/children-study-table.webp", label: "Learning together", alt: "Children in white traditional clothing gathered around a table for church learning", kind: "User-provided photo", fit: "contain" },
    { src: "/images/children-study-group.webp", label: "Sunday school", alt: "Children and youth gathered for a church learning activity", kind: "User-provided photo", fit: "contain" },
    { src: "/images/priest-blessing.webp", label: "Sacramental service", alt: "Ethiopian Orthodox priest performing a church sacrament", kind: "User-provided photo", fit: "contain" },
    { src: "/images/church-ceremony.webp", label: "Church ceremony", alt: "Ethiopian Orthodox clergy and congregants gathered for a church ceremony", kind: "User-provided photo" },
    { src: "/images/congregation-prayer.webp", label: "Prayer & fellowship", alt: "Congregants gathered together in prayer", kind: "User-provided photo" },
    { src: "/images/worship-feast.webp", label: "Worship & celebration", alt: "Ethiopian Orthodox worshippers gathered with clergy and a ceremonial drum", kind: "User-provided photo" },
  ];
  return (
    <section className="v2-gallery v2-paper section-pad" id="gallery" aria-labelledby="gallery-title">
      <div className="v2-head">
        <h2 id="gallery-title">{t("Life at Holy Trinity")}</h2>
        <p className="v2-intro">{t("Your church photos are shown alongside illustrations marking places for future parish photos. Confirm guardian consent before publishing images of children.")}</p>
      </div>
      <DevNotice what="section" />
      <div className="v2-gallery-grid">
        {shots.map((shot, i) => (
          <figure key={shot.label}>
            <button aria-label={`${t("View photo")}: ${t(shot.label)}`} className="v2-gallery-open" onClick={() => setViewing(i)} type="button">
              <img className={shot.fit === "contain" ? "is-contained" : undefined} src={shot.src} alt={shot.alt} loading="lazy" width="1600" height="1000" />
            </button>
            <figcaption>{t(shot.label)}<span>{t(shot.kind || "Illustration · photo reference")}</span></figcaption>
          </figure>
        ))}
        <div className="v2-video" role="img" aria-label={t("Placeholder for a sermon or service video")}><span>{t("Video placeholder")}</span><small>{t("Add a Facebook Live or sermon link")}</small></div>
      </div>
      <PhotoViewer index={viewing} onClose={() => setViewing(null)} onIndex={setViewing} photos={shots.map((shot) => ({ src: shot.src, alt: shot.alt, caption: shot.label }))} />
    </section>
  );
}

const SPY = [["home", "Home"], ["about", "About"], ["worship", "Worship"], ["learn", "Learn"], ["community", "Youth"], ["ministries", "Ministries"], ["news", "Celebrations"], ["gallery", "Life"], ["visit", "Visit"], ["giving", "Give"], ["contact", "Contact"]];

function SectionDots() {
  const [current, setCurrent] = useState("home");
  const { t } = useLang();
  useEffect(() => {
    const sections = SPY.map(([id]) => document.getElementById(id)).filter(Boolean);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sections.forEach((el) => { if (!reduce && el.id !== "home") el.classList.add("reveal"); });
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); setCurrent(e.target.id); }
    }), { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    const reveal = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("is-in"); }), { threshold: 0.08 });
    sections.forEach((el) => { io.observe(el); reveal.observe(el); });
    return () => { io.disconnect(); reveal.disconnect(); sections.forEach((el) => el.classList.remove("reveal", "is-in")); };
  }, []);
  return (
    <nav className="spy" aria-label={t("Page sections")}>
      {SPY.map(([id, name]) => (
        <a key={id} href={`#${id}`} className={current === id ? "is-current" : undefined} aria-current={current === id ? "true" : undefined}><span>{t(name)}</span></a>
      ))}
    </nav>
  );
}

const YOUTH_PHOTOS = [
  { src: "/images/children-choir-camp.webp", alt: "Children singing and praying at an Ethiopian Orthodox church summer camp", caption: "Children's summer camp" },
  { src: "/images/children-choir.webp", alt: "Children's choir in traditional Ethiopian Orthodox clothing during a church gathering", caption: "Children singing" },
];

const STUDY_PHOTOS = [
  { src: "/images/children-study-table.webp", alt: "Children in white traditional clothing gathered around a table for church learning", caption: "Learning together" },
  { src: "/images/children-study-group.webp", alt: "Children and youth gathered for a church learning activity", caption: "Sunday school" },
  { src: "/images/congregation-prayer.webp", alt: "Congregants gathered together in prayer", caption: "Prayer & fellowship" },
];

function App() {
  // Start empty so server and first client render match; the real hash is read after mount.
  const [route, setRoute] = useState("");
  const { t } = useLang();
  const pageSummaries = {
    events: ["Events", "Find church gatherings, celebrations, and community activities."],
    resources: ["Resources", "Access helpful church information and materials for members and visitors."],
  };
  const detailId = route.startsWith("details/") ? route.slice("details/".length) : "";
  const detailCard = featureCards.find((card) => card.id === detailId);
  const isStandalonePage = route === "admin" || route === "members" || route === "volunteer" || route === "support" || Boolean(pageSummaries[route]) || Boolean(detailCard);

  useEffect(() => {
    function syncRoute() {
      setRoute(window.location.hash.slice(1).toLowerCase());
    }

    syncRoute();
    window.addEventListener("hashchange", syncRoute);
    return () => window.removeEventListener("hashchange", syncRoute);
  }, []);

  useEffect(() => {
    if (isStandalonePage) {
      window.scrollTo(0, 0);
      return;
    }

    const targetId = window.location.hash.slice(1);
    if (targetId) {
      window.requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView());
    }
  }, [isStandalonePage, route]);

  return (
    <>
      <a className="skip-link" href="#main">{t("Skip to content")}</a>
      <div className="scroll-progress" aria-hidden="true" />
      <Header />
      <main id="main">
        {route === "admin" ? (
          <AdminPage />
        ) : route === "members" ? (
          <MembersVisitorsPage />
        ) : route === "volunteer" ? (
          <VolunteerPage />
        ) : route === "support" ? (
          <SupportPage />
        ) : detailCard ? (
          <FeatureCardDetailPage card={detailCard} />
        ) : pageSummaries[route] ? (
          <PlaceholderPage title={pageSummaries[route][0]} summary={pageSummaries[route][1]} />
        ) : (
          <>
            <SectionDots />
            <HeroV2 />
            <AboutV2 />
            <WorshipV2 />
            <TraditionGuide />
            <RevealStrip
              id="study-groups"
              variant="groups"
              kicker="Bible Study & Fellowship"
              title="Learning together"
              when="After Sunday liturgy"
              text="Age-based classes and fellowship gather children, families, and visitors to read Scripture, ask questions, and support one another."
              cta={{ href: "#community", label: "Join a class" }}
              photos={STUDY_PHOTOS}
            />
            <ProgramsV2 />
            <RevealStrip
              id="youth"
              variant="union"
              kicker="Youth Ministry"
              title="Our youth"
              when="Saturdays & Sundays"
              text="Teen Class and deacon education help young people grow in faith, friendship, and service, rooted in the Ethiopian Orthodox Tewahedo tradition."
              cta={{ href: "#contact", label: "Ask about youth programs" }}
              photos={YOUTH_PHOTOS}
            />
            <div className="v2-ministries-wrap section-pad"><MinistriesSection /></div>
            <NewsV2 />
            <GalleryV2 />
            <Visit />
            <Giving />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}

installGlobalLogging();

export default function Page() {
  return (
    <LangProvider>
      <App />
    </LangProvider>
  );
}
