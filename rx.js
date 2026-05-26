// ═══════════════════════════════════════════════════════
//  PRESCRIPTION / MEDICATIONS
// ═══════════════════════════════════════════════════════
// ─── CONFIG per medicine type ───────────────────────────────────────────────
const rxTabData = {
  all: [
    {
      name: "Solution",
      type: "Solution",
      category: "Analgesic / Antipyretic",
    },
    { name: "Tablet", type: "Tablet", category: "Anti-inflammatory" },
    {
      name: "Omeprazole",
      type: "Drops",
      category: "Proton Pump Inhibitor",
    },
    { name: "Cream", type: "Cream", category: "Antihistamine" },
    { name: "Cleanser", type: "Cleanser", category: "Antibiotic" },
    { name: "Nebuliser", type: "Nebuliser", category: "Antidiabetic" },
    { name: "Mouthwash", type: "Mouthwash", category: "Antihypertensive" },
    { name: "Film", type: "Film", category: "Statin" },
    { name: "Gel", type: "Gel", category: "Antihypertensive" },
    { name: "Syrup", type: "Syrup", category: "Antihypertensive" },
    { name: "Vaginal Tablet", type: "Vaginal_Tablet", category: "Antihypertensive" },
    { name: "External", type: "External", category: "Antihypertensive" },
  ],
  recent: [
    { name: "Lotion", type: "Lotion", category: "Antibiotic" },
    { name: "Infusion 10 mg", type: "Infusion", category: "Antihistamine" },
    { name: "Inhaler mg", type: "Inhaler", category: "Antihistamine" },
    { name: "Injection ", type: "Injection", category: "Antihistamine" },
    { name: "Ointment ", type: "Ointment", category: "Antihistamine" },
    { name: "Paste ", type: "Paste", category: "Antihistamine" },
    { name: "Patch ", type: "Patch", category: "Antihistamine" },
    { name: "Powder ", type: "Powder", category: "Antihistamine" },
    { name: "Spray ", type: "Spray", category: "Antihistamine" },
    { name: "Suppository ", type: "Suppository", category: "Antihistamine" },
    { name: "Suspension ", type: "Suspension", category: "Antihistamine" },
  ],
  templates: [
    { name: "Fever Template", type: "Template", category: "General" },
    { name: "Gastritis Template", type: "Template", category: "GI" },
    { name: "Ointment", type: "Ointment", category: "GI" },
  ],
};

const RX_INSTRUCTIONS = [
  "খাওয়ার আগে",
  "খাওয়ার পরে",
  "খাওয়ার সাথে",
  "খালি পেটে",
  "ঘুমানোর পূর্বে",
  "৬ ঘণ্টা পর পর",
];
const RX_DURATION_UNITS = ["দিন", "সপ্তাহ", "মাস", "বছর"];
const RX_UNITS = ["Tablet", "Capsule", "Syrup", "Injection", "Drop"];

// FIX: Schedule values (0, 1/2, 1, 1½, 2, 2½, 3)
const SCHEDULE_VALUES = [
  "0",
  "½",
  "1",
  "1½",
  "2",
  "2½",
  "3",
  "3½",
  "4",
  "4½",
  "5",
];

const RX_TYPE_CONFIG = {
  Tablet: {
    doseUnits: ["টি"],
    durationUnits: ["দিন", "সপ্তাহ", "মাস", "চলবে",],
    takingMethods: ["সিলে খাবেন", "চিবাবেন না"],
    mealTimings: [
      "খাওয়ার আগে",
      "খাওয়ার পরে",
      "খাওয়ার সাথে",
      "খালি পেটে",
      "ভরা পেটে",
    ],
    dayTimes: ["সকালে", "দুপুরে", "রাতে", "ঘুমানোর আগে"],
    safetyRemarks: [
      "পর্যাপ্ত পানি দিয়ে খাবেন",
      "ডাক্তারের পরামর্শ ছাড়া বন্ধ করবেন না",
    ],
    hasSchedule: true,
  },

  Capsule: {
    doseUnits: ["কাপসুল", "টি"],
    durationUnits: ["দিন", "সপ্তাহ", "মাস", "চলবে"],
    takingMethods: ["সিলে খাবেন", "ক্যাপসুল খুলবেন না", "চিবাবেন না"],
    mealTimings: ["খাওয়ার আগে","খাওয়ার পরে","খাওয়ার সাথে","খালি পেটে", "ভরা পেটে",],
    dayTimes: ["সকালে", "দুপুরে", "রাতে", "ঘুমানোর আগে"],
    safetyRemarks: [
      "পর্যাপ্ত পানি দিয়ে খাবেন",
      "ডাক্তারের পরামর্শ ছাড়া বন্ধ করবেন না",
    ],
    hasSchedule: true,
  },

  Drops: {
    doseUnits: ["ফোঁটা"],
    durationUnits: ["দিন", "সপ্তাহ", "প্রয়োজনে"],
    useSites: ["কানে", "নাকে", "মুখে"],
    sides: ["ডান পাশে", "বাম পাশে", "দুই পাশে"],
    useInstructions: [
      "ব্যবহারের আগে ঝাঁকান",
      "ড্রপার পরিষ্কার রাখুন",
      "ড্রপার অন্যর সাথে শেয়ার করবেন না",
    ],
    hasSchedule: false,
  },
  Cream: {
    amountUnits: ["পরিমাণমতো", "পাতলা স্তর", "ফিঙ্গার টিপ ইউনিট"],
    applSites: ["আক্রান্ত স্থানে", "ত্বকে", "মুখে", "হাতে", "পায়ে"],
    appInstrucs: [
      "পরিষ্কার করে লাগান",
      "পাতলা করে লাগান",
      "হালকা ঘষে লাগান",
      "লাগানোর পর হাত ধুয়ে ফেলুন",
    ],
    avoidAreas: ["চোখে লাগাবেন না", "মুখে লাগাবেন না", "খোলা ক্ষতে লাগাবেন না"],
    durationUnits: ["দিন", "সপ্তাহ", "চলবে", "প্রয়োজনে"],
    hasSchedule: false,
  },
  Cleanser: {
    amountUnits: ["পরিমাণমতো"],
    applSites: ["আক্রান্ত স্থানে", "ত্বকে", "মুখে", "হাতে", "পায়ে"],
    appInstrucs: [
      "পরিষ্কার করে লাগান",
      "পাতলা করে লাগান",
      "হালকা ঘষে লাগান",
      "লাগানোর পর হাত ধুয়ে ফেলুন",
    ],
    durationUnits: ["দিন", "সপ্তাহ", "মাস", "চলবে","প্রয়োজনে"],
    hasSchedule: false,
  },
   Eye_Drop: {
    doseUnits: ["ফোঁটা"],
    durationUnits: ["দিন", "সপ্তাহ", "চলবে"],
    sides: ["ডান চোখে", "বাম চোখে", "দুই চোখে"],
    useInstructions: [
      "ব্যবহারের আগে ঝাঁকান",
      "চোখে দিন",
      "ড্রপার পরিষ্কার রাখুন",
      "ড্রপার অন্যর সাথে শেয়ার করবেন না",
    ],
    gapsIns: ["অন্য eye drop থাকলে বিরতি দিয়ে ব্যবহার করুন","ointment হলে drop আগে দিন"],
    hasSchedule: false,
  },
   Eye_Spray: {
    doseUnits: ["স্প্রে"],
    sides: ["ডান চোখে", "বাম চোখে", "দুই চোখে"],
    useInstructions: [
      "ব্যবহারের আগে ঝাঁকান",
      "চোখে দিন",
      "ড্রপার পরিষ্কার রাখুন",
      "ড্রপার অন্যর সাথে শেয়ার করবেন না",
    ],
    durationUnits: ["দিন", "সপ্তাহ", "চলবে"],
    hasSchedule: false,
  },
   Film: {
    doseUnits: ["ফিল্ম","স্ট্রিপ"],
    usePlaces: ["জিহ্বায়","জিহ্বার নিচে","মুখে"],
    useInstructions: [
      "ব্যবহারের আগে ঝাঁকান",
      "চোখে দিন",
      "ড্রপার পরিষ্কার রাখুন",
      "ড্রপার অন্যর সাথে শেয়ার করবেন না",
    ],
    durationUnits: ["দিন", "সপ্তাহ", "প্রয়োজনে"],
    hasSchedule: false,
  },
   Gel: {
    doseUnits: ["পরিমাণমতো","পাতলা স্তর","ফিঙ্গার টিপ ইউনিট"],
    usePlaces: ["আক্রান্ত স্থানে","জিহ্বার নিচে","মুখে"],
    useInstructions: [
      "ব্যবহারের আগে ঝাঁকান",
      "চোখে দিন",
      "ড্রপার পরিষ্কার রাখুন",
      "ড্রপার অন্যর সাথে শেয়ার করবেন না",
    ],
    durationUnits: ["দিন", "সপ্তাহ","চলবে", "প্রয়োজনে"],
    warings:["জ্বালা/র‍্যাশ হলে বন্ধ করে ডাক্তারকে জানান"],
    hasSchedule: false,
  },
   Hand_Rub: {
    doseUnits: ["পরিমাণমতো"],
    usePlaces: ["হাতে"],
    useTimings : ["প্রয়োজনে","খাবার আগে","রোগী দেখার আগে"],
    useInstructions: [
      "ব্যবহারের আগে ঝাঁকান",
      "চোখে দিন",
      "ড্রপার পরিষ্কার রাখুন",
      "ড্রপার অন্যর সাথে শেয়ার করবেন না",
    ],
    durationUnits: ["দিন", "সপ্তাহ","চলবে", "প্রয়োজনে"],
    warings:["আগুন থেকে দূরে রাখুন"],
    hasSchedule: false,
  },
   Infusion: {
    doseUnits: ["ব্যাগ", "বোতল", "ml"],
    routes: ["IV Infusion", "IV Drip"],
    useInstructions: ["ধীরে দিন", "ড্রিপ সেটে দিন", "ফ্লো রেট অনুযায়ী", "পাম্পে দিন"],
    adminsPlaces: ["হাসপাতালে প্রয়োগ", "ডাক্তারের পর্যবেক্ষণে"],
    durationUnits: ["ঘণ্টা ধরে", "দিন", "প্রয়োজনে"],
    monitorings:["ইনফিউশন চলাকালে পর্যবেক্ষণ করুন", "ক্যানুলা সাইট চেক করুন"],
    hasSchedule: false,
  },
   Inhaler: {
    doseUnits: ["puff", "inhalation"],
    useTimes: ["নিয়মিত", "শ্বাসকষ্ট হলে", "অ্যাটাক হলে", "ব্যায়ামের আগে"],
    useInstructions: ["ভালভাবে ঝাঁকিয়ে নিন", "গভীর শ্বাস নিন", "স্পেসার ব্যবহার করুন", "ব্যবহারের পর কুলি করুন"],
    remarks: ["ইনহেলার technique শিখিয়ে দিন", "রেসকিউ/কন্ট্রোলার আলাদা করে বুঝিয়ে দিন"],
    durationUnits: ["দিন", "সপ্তাহ", "মাস", "চলবে", "প্রয়োজনে"],
    hasSchedule: false,
  },
   Injection: {
    doseUnits: ["এম্পুল", "ভায়াল", "ml", "unit", "সিরিঞ্জ"],
    routes: ["IV", "IM", "SC", "ID", "Intra-articular", "Intrathecal", "Intravitreal"],
    useInstructions: ["হাসপাতালে প্রয়োগ", "চেম্বারে প্রয়োগ", "রেজিস্টার্ড নার্স/ডাক্তারের মাধ্যমে"],
    admins_speeds: ["ধীরে দিন", "স্ট্যাট দিন", "ডাইলিউট করে দিন", "পুশ করুন", "ড্রিপে দিন"],
    durationUnits: ["ডোজ", "দিন", "প্রয়োজনে"],
    warnings:["অ্যালার্জি ইতিহাস যাচাই করুন", "টেস্ট ডোজ প্রয়োজন", "ভায়াল খোলার পর সংরক্ষণ নির্দেশনা মানুন"],
    hasSchedule: false,
  },
   Lotion: {
    doseUnits: ["পরিমাণমতো", "পাতলা স্তর"],
    useSides: ["ত্বকে", "স্ক্যাল্পে", "আক্রান্ত স্থানে"],
    useInstructions: ["ব্যবহারের আগে ঝাঁকান", "আক্রান্ত স্থানে লাগান", "শুকাতে দিন"],
    durationUnits: ["দিন", "সপ্তাহ", "চলবে", "প্রয়োজনে"],
    warnings:["চোখে লাগাবেন না", "শিশুর ক্ষেত্রে সতর্কতা"],
    hasSchedule: false,
  },
   Mouthwash: {
    doseUnits: ["ml", "ক্যাপ"],
    methods: ["কুলি করুন", "গার্গল করুন"],
    useTimes: ["খাওয়ার পরে", "দাঁত ব্রাশের পরে", "ঘুমানোর আগে"],
    warnings: ["গিলে ফেলবেন না", "ব্যবহারের পর কিছুক্ষণ খাবেন না"],
    durationUnits: ["দিন", "সপ্তাহ", "চলবে"],
    hasSchedule: false,
  },
   Nebuliser: {
    doseUnits: ["respule", "nebule", "ml"],
    conditions: ["শ্বাসকষ্ট হলে", "হুইজ হলে", "প্রয়োজনে", "স্ট্যাট"],
    useInstructions: ["নেবুলাইজার মেশিনে দিন", "সলাইন মিশিয়ে দিন", "মাস্ক ব্যবহার করুন", "মাউথপিস ব্যবহার করুন"],
    durationUnits: ["ডোজ", "দিন", "প্রয়োজনে"],
    warnings:["শ্বাসকষ্ট বাড়লে জরুরি বিভাগে যান", "মেশিন পরিষ্কার রাখুন"],
    hasSchedule: false,
  },   
  Ointment: {
    doseUnits: ["পরিমাণমতো", "পাতলা স্তর", "ফিঙ্গার টিপ ইউনিট"],
    useSites: ["আক্রান্ত স্থানে", "ত্বকে", "চোখে", "নাকে", "রেক্টাল"],
    useInstructions: ["হাত পরিষ্কার করে ব্যবহার করুন", "পাতলা করে লাগান", "প্রয়োজনে ড্রেসিং দিন"],
    durationUnits: ["দিন", "সপ্তাহ", "চলবে", "প্রয়োজনে"],
    warnings:["চোখের ointment হলে আলাদা নির্দেশনা দিন"],
    hasSchedule: false,
  },
   Paste: {
    doseUnits: ["পরিমাণমতো", "পাতলা স্তর"],
    useSites: ["দাঁতে/মাড়িতে", "মুখের ঘায়ে", "আক্রান্ত স্থানে", "ত্বকে"],
    useInstructions: ["খাওয়ার পর ব্যবহার করুন", "ব্যবহারের পর কিছুক্ষণ খাবেন না", "আক্রান্ত স্থানে লাগান"],
    durationUnits: ["দিন", "সপ্তাহ", "চলবে", "প্রয়োজনে"],
    hasSchedule: false,
  },
   Patch: {
    doseUnits: ["প্যাচ"],
    useSites: ["পরিষ্কার শুকনো ত্বকে", "বুকে", "পিঠে", "হাতে", "ব্যথার স্থানে"],
    useInstructions: ["নির্দিষ্ট সময় পর পরিবর্তন করুন", "পুরানো প্যাচ খুলে নতুন প্যাচ লাগান", "একই জায়গায় বারবার লাগাবেন না"],
    durationUnits: ["ঘণ্টা", "দিন", "সপ্তাহ"],
    hasSchedule: false,
  },
   Powder: {
    doseUnits: ["স্যাশে", "চামচ", "গ্রাম", "পরিমাণমতো"],
    useSites: ["মুখে", "পানিতে মিশিয়ে", "ত্বকে", "শুকনো স্থানে"],
    useInstructions: ["পানিতে মিশিয়ে খান", "শুকনো স্থানে লাগান", "ব্যবহারের আগে নির্দেশনা পড়ুন"],
    durationUnits: ["দিন", "সপ্তাহ", "প্রয়োজনে"],
    warnings:["শুকনো জায়গায় সংরক্ষণ করুন"],
    hasSchedule: false,
  },
   Solution: {
    doseUnits: ["ml", "ফোঁটা", "পরিমাণমতো"],
    useSites: ["মুখে", "ত্বকে", "কানে", "নাকে", "ওয়াশ/ইরিগেশন"],
    useInstructions: ["ব্যবহারের আগে ঝাঁকান", "নির্দেশনা অনুযায়ী dilute করুন", "আক্রান্ত স্থানে ব্যবহার করুন"],
    durationUnits: ["দিন", "সপ্তাহ", "প্রয়োজনে"],
    warnings:["বোতল খোলার পর নির্দেশনা অনুসরণ করুন"],
    hasSchedule: false,
  },
   Spray: {
    doseUnits: ["স্প্রে"],
    useSites: ["ত্বকে", "মুখে/গলায়", "আক্রান্ত স্থানে", "ঘায়ে"],
    useInstructions: ["আক্রান্ত স্থানে স্প্রে করুন", "ব্যবহারের আগে ঝাঁকান", "চোখে লাগাবেন না"],
    durationUnits: ["দিন", "সপ্তাহ", "প্রয়োজনে"],
    warnings:["aerosol হলে আগুন/তাপ থেকে দূরে রাখুন"],
    hasSchedule: false,
  },
   Suppository: {
    doseUnits: ["সাপোজিটরি", "টি"],
    routes: ["রেক্টাল"],
    useInstructions: ["পায়ুপথে ব্যবহার করুন", "ব্যবহারের আগে হাত ধুয়ে নিন", "ব্যবহারের পর কিছুক্ষণ শুয়ে থাকুন"],
    durationUnits: ["দিন", "সপ্তাহ", "চলবে", "প্রয়োজনে"],
    useTimes:["দিন", "ডোজ", "প্রয়োজনে"],
    hasSchedule: false,
  },
   Suspension: {
    doseUnits: ["চা চামচ", "টেবিল চামচ", "ml", "ফোঁটা"],
    preparesions: ["ভালভাবে ঝাঁকিয়ে খাবেন", "পানি মিশিয়ে প্রস্তুত করুন", "প্রস্তুত করার পর নির্দিষ্ট সময়ের মধ্যে ব্যবহার করুন"],
    mealTimings: ["পায়ুপথে ব্যবহার করুন", "ব্যবহারের আগে হাত ধুয়ে নিন", "ব্যবহারের পর কিছুক্ষণ শুয়ে থাকুন"],
    groups: ["শিশুর জন্য", "প্রাপ্তবয়স্কের জন্য"],
    durationUnits : ["দিন", "সপ্তাহ", "চলবে"],
    warnings:["প্রয়োজনে ফ্রিজে রাখুন", "মাপার কাপ/চামচ ব্যবহার করুন"],
    hasSchedule: false,
  },
   Syrup: {
    doseUnits: ["চা চামচ", "টেবিল চামচ", "ml", "ফোঁটা"],
    mealTimings: ["খাওয়ার আগে", "খাওয়ার পরে", "খাওয়ার সাথে"],
    useInstructions: ["ভালভাবে ঝাঁকিয়ে খাবেন", "মাপার কাপ/চামচ ব্যবহার করুন"],
    durationUnits: ["দিন", "সপ্তাহ", "চলবে", "প্রয়োজনে"],
    groups: ["শিশুর জন্য", "প্রাপ্তবয়স্কের জন্য"],
    warnings:["বোতল খোলার পর নির্দেশনা মেনে ব্যবহার করুন", "শিশুর নাগালের বাইরে রাখুন"],
    hasSchedule: false,
  },
   Vaginal_Tablet: {
    doseUnits: ["ভ্যাজাইনাল ট্যাবলেট", "টি"],
    routes: ["ভ্যাজাইনাল"],
    useInstructions: ["ভ্যাজাইনালভাবে ব্যবহার করুন", "হাত পরিষ্কার রাখুন", "ব্যবহারের পর কিছুক্ষণ শুয়ে থাকুন"],
    durationUnits: ["দিন", "ডোজ"],
    useTimes:["রাতে", "ঘুমানোর আগে"],
    hasSchedule: false,
  },
   External: {
    doseUnits: ["পরিমাণমতো", "বার"],
    useSites: ["ত্বকে", "হাতে", "শরীরে", "আক্রান্ত স্থানে"],
    useInstructions: ["ফেনা করে ধুয়ে ফেলুন", "আক্রান্ত স্থানে ব্যবহার করুন", "চোখে লাগাবেন না"],
    durationUnits: ["দিন", "সপ্তাহ", "চলবে", "প্রয়োজনে"],
    hasSchedule: false,
  },

};
// ─── DEFAULT med object per type ────────────────────────────────────────────

function rxDefaultMed(name, type) {
  const base = {
    name,
    type,
    duration: 1,
    durationUnit: RX_TYPE_CONFIG[type]?.durationUnits?.[0] ?? "দিন",
    note: "",
  };

  if (type === "Capsule" || type === "Tablet")
    return {
      ...base,
      unit: type === "Tablet" ? "টি" : "কাপসুল",
      takingMethod: "",
      mealTiming: "",
      dayTime: "",
      safetyRemark: "",
      morning: "0",
      afternoon: "0",
      night: "0",
    };
  if (type === "Drops")
    return {
      ...base,
      dropAmounts: "1",
      unit: "ফোঁটা",
      useSite: "কানে",
      side: "দুই পাশে",
      useInstruction: "ব্যবহারের আগে ঝাঁকান",
    };
  if (type === "Cream")
    return {
      ...base,
      amountUnit: "পরিমাণমতো",
      applSite: "আক্রান্ত স্থানে",
      appInstruc: "",
      avoidArea: "",
      Unit: "ক্রিম",
    };
    
  if (type === "Cleanser")
    return {
      ...base,
      amountUnit: "পরিমাণমতো",
      applSite: "",
      appInstruc: "",
      durationUnit:"চলবে",
      duration : "",
    };
  if (type === "Eye_Drop")
    return {
      ...base,
      doseUnit: "ফোঁটা",
      medside: "দুই চোখে",
      useInstruction: "চোখে দিন",
      durationUnit:"দিন",
      duration : "",
      dropAmounts: 1,
    };
  if (type === "Eye_Spray")
    return {
      ...base,
      doseUnit: "স্প্রে",
      side: "দুই চোখে",
      useInstruction: "Instruction",
      durationUnit:"দিন",
    };
  if (type === "Film")
    return {
      ...base,
      doseUnit: "ফিল্ম",
      usePlace: "জিহ্বায়",
      useInstruction: "Instruction",
      durationUnit:"দিন",
    };
  if (type === "Gel")
    return {
      ...base,
      doseUnit: "পরিমাণমতো",
      usePlace: "আক্রান্ত স্থানে",
      useInstruction: "Instruction",
      durationUnit:"দিন",
      warning:"",
    };
  if (type === "Hand_Rub")
    return {
      ...base,
      doseUnit: "পরিমাণমতো",
      usePlace: "হাতে",
      useTime: "প্রয়োজনে",
      useInstruction: "Instruction",
      durationUnit:"দিন",
      warning:"",
    };
  if (type === "Infusion")
    return {
      ...base,
      doseAmount: "",
      doseUnit: "ব্যাগ",
      route: "IV Infusion",
      adminsPlace: "হাসপাতালে প্রয়োগ",
      useInstruction: "Instruction",
      monitoring : "Monitoring",
      durationUnit:"ঘণ্টা",
    };
  if (type === "Inhaler")
    return {
      ...base,
      doseUnit: "puff",
      useTime: "",
      useInstruction: "",
      remark : "",
      durationUnit:"ঘণ্টা",
    };
  if (type === "Injection")
    return {
      ...base,
      doseAmount:1,
      doseUnit: "এম্পুল",
      useInstruction: "হাসপাতালে প্রয়োগ",
      durationUnit:"দিন",
    };
  if (type === "Lotion")
    return {
      ...base,
      doseUnit: "পরিমাণমতো",
      useSide: "আক্রান্ত স্থানে",
      adminsPlace: "",
      useInstruction: "",
      warning : "",
      durationUnit:"দিন",
    };
  if (type === "Demo")
    return {
      ...base,
      doseAmount: "",
      doseUnit: "",
      route: "",
      adminsPlace: "",
      useInstruction: "",
      monitoring : "",
      durationUnit:"",
    };
  if (type === "Mouthwash")
    return {
      ...base,
      doseAmount: 1,
      doseUnit: "ml",
      method: "কুলি করুন",
      useTime: "",
      warning: "",
      durationUnit:"দিন",
    };
  if (type === "Nebuliser")
    return {
      ...base,
      doseAmount: 1,
      doseUnit: "respule",
      condition: "কুলি করুন",
      useInstruction: "",
      durationUnit:"ডোজ",
    };
  if (type === "Ointment")
    return {
      ...base,
      doseUnit: "পরিমাণমতো",
      useSite: "আক্রান্ত স্থানে",
      useInstruction: "",
      durationUnit:"দিন",
    };
  if (type === "Paste")
    return {
      ...base,
      doseUnit: "পরিমাণমতো",
      useSite: "আক্রান্ত স্থানে",
      useInstruction: "",
      durationUnit:"দিন",
    };
  if (type === "Patch")
    return {
      ...base,
      doseAmount:1,
      doseUnit: "প্যাচ",
      useSite: "আক্রান্ত স্থানে",
      useInstruction: "",
      durationUnit:"ঘণ্টা"
    };
  if (type === "Powder")
    return {
      ...base,
      doseAmount:1,
      doseUnit: "স্যাশে",
      useSite: "আক্রান্ত স্থানে",
      useInstruction: "",
      durationUnit:"দিন",
      warning:"",
    };
  if (type === "Solution")
    return {
      ...base,
      doseAmount:1,
      doseUnit: "ml",
      useSite: "",
      useInstruction: "",
      durationUnit:"দিন",
      warning: ""
    };
  if (type === "Spray")
    return {
      ...base,
      doseUnit: "স্প্রে",
      useSite: "আক্রান্ত স্থানে",
      useInstruction: "",
      durationUnit:"দিন",
      warning: ""
    };
  if (type === "Suppository")
    return {
      ...base,
      doseAmount:1,
      doseUnit: "সাপোজিটরি",
      route: "রেক্টাল",
      useInstruction: "",
      durationUnit:"ডোজ",
      useTime: ""
    };

  if (type === "Suspension")
    return {
      ...base,
      doseAmount:1,
      doseUnit: "ml",
      preparesion: "ভালভাবে ঝাঁকিয়ে খাবেন",
      mealTiming: "খাওয়ার পরে",
      group: "",
      durationUnit:"দিন",
      warning:"",
      useTime: ""
    };
  if (type === "Syrup")
    return {
      ...base,
      doseAmount:1,
      doseUnit: "চা চামচ",
      mealTiming: "খাওয়ার পরে",
      useInstruction: "ভালভাবে ঝাঁকিয়ে খাবেন",
      durationUnit:"দিন",
      useTime: ""
    };
  if (type === "Vaginal_Tablet")
    return {
      ...base,
      doseAmount:1,
      doseUnit: "ভ্যাজাইনাল ট্যাবলেট",
      route: "ভ্যাজাইনাল",
      useInstruction: "",
      durationUnit:"দিন",
      useTime: "রাতে"
    };
  if (type === "External")
    return {
      ...base,
      doseAmount:"",
      doseUnit: "পরিমাণমতো",
      useSite: "",
      useInstruction: "",
      durationUnit:"চলবে",
      duration: "",
    };
  return base;
}

function buildRxBody(med, i) {
  const type = med.type;

  if (type === "Capsule" || type === "Tablet") return buildCapsuleBody(med, i);
  if (type === "Drops") return buildDropsBody(med, i);
  if (type === "Cream") return buildCreamBody(med, i);
  if (type === "Cleanser") return buildCleanserBody(med, i);
  if (type === "Eye_Drop") return buildEyeDropBody(med, i);
  if (type === "Eye_Spray") return buildEyeSprayBody(med, i);
  if (type === "Film") return buildFilmBody(med, i);
  if (type === "Gel") return buildGelBody(med, i);
  if (type === "Hand_Rub") return buildHandRubBody(med, i);
  if (type === "Infusion") return buildInfusionBody(med, i);
  if (type === "Inhaler") return buildInhalerBody(med, i);
  if (type === "Injection") return buildInjectionBody(med, i);
  if (type === "Lotion") return buildLotionBody(med, i);
  if (type === "Mouthwash") return buildMouthwashBody(med, i);
  if (type === "Nebuliser") return buildNebuliserBody(med, i);
  if (type === "Ointment") return buildOintmentBody(med, i);
  if (type === "Paste") return buildPasteBody(med, i);
  if (type === "Patch") return buildPatchBody(med, i);
  if (type === "Powder") return buildPowderBody(med, i);
  if (type === "Solution") return buildSolutionBody(med, i);
  if (type === "Spray") return buildSprayBody(med, i);
  if (type === "Suppository") return buildSuppositoryBody(med, i);
  if (type === "Suspension") return buildSuspensionBody(med, i);
  if (type === "Syrup") return buildSyrupBody(med, i);
  if (type === "Vaginal_Tablet") return buildVaginal_TabletBody(med, i);
  if (type === "External") return buildExternalBody(med, i);

  return `<div class="text-muted small">Unknown type: ${type}</div>`;
}
function rxSetTab(el, tab) {
  $(".rx-tab").removeClass("tab-active").addClass("text-secondary");
  $(el).addClass("tab-active").removeClass("text-secondary");
  rxActiveTab = tab;
  rxShowMore = false;
  rxRenderChips();
}
function rxFilterChips() {
  rxRenderChips();
}
function rxUpdateField(idx, field, value) {
  rxMeds[idx][field] = value;
  if (field === "note" || field === "dropAmounts" || field === "duration" || field==="doseAmount")  {
    rxRenderPrescriptionList();
  } else {
    rxRenderSelected();
  }
}
function rxRenderChips() {
  const search = $("#rxSearch").val().toLowerCase();
  const tabList = rxTabData[rxActiveTab] || [];
  // FIX: show default chips in all tabs
  const allTabList = rxTabData["all"] || [];
  const defaultNames = allTabList.slice(0, 3).map((m) => m.name);
  let mergedList =
    rxActiveTab === "all"
      ? tabList
      : [
          ...allTabList.filter((m) => defaultNames.includes(m.name)),
          ...tabList.filter((m) => !defaultNames.includes(m.name)),
        ];
  if (rxActiveTab === "all") mergedList = tabList;

  const list = rxShowMore ? tabList : tabList.slice(0, RX_VIS);
  const filtered = search
    ? tabList.filter((c) => c.name.toLowerCase().includes(search))
    : list;
  const $grid = $("#rxChipGrid").empty();
  filtered.forEach((med) => {
    const isSel = rxMeds.find((m) => m.name === med.name);
    const $btn = $(
      `<button class="btn btn-sm border rounded-3 rx-chip px-3 py-1 d-flex align-items-center gap-2 ${chipClass(isSel)}" style="font-size:12.5px;">${med.name}<i class="fa-solid fa-${isSel ? "check" : "plus"}" style="font-size:11px;"></i></button>`,
    );
    $btn.on("click", () => rxToggle(med));
    $grid.append($btn);
  });
  if (!search && tabList.length > RX_VIS) {
    const $btn = $(
      `<button class="btn btn-sm border rounded-3 px-3 py-1 fw-semibold" style="font-size:12.5px;color:var(--green);">${rxShowMore ? '<i class="fa-solid fa-chevron-up me-1"></i>View Less' : 'View More <i class="fa-solid fa-chevron-down ms-1"></i>'}</button>`,
    );
    $btn.on("click", () => {
      rxShowMore = !rxShowMore;
      rxRenderChips();
    });
    $grid.append($btn);
  }
}
function rxToggle(med) {
  const idx = rxMeds.findIndex((m) => m.name === med.name);
  if (idx > -1) {
    rxMeds.splice(idx, 1);
  } else {
    rxMeds.push(rxDefaultMed(med.name, med.type));
  }
  rxRenderChips();
  rxRenderSelected();
  rxUpdateSummary();
}

function rxRemove(idx) {
  rxMeds.splice(idx, 1);
  rxRenderChips();
  rxRenderSelected();
  rxUpdateSummary();
}
function rxClearAll() {
  if (!rxMeds.length) return;
  if (confirm("Clear all medicines?")) {
    rxMeds = [];
    rxRenderChips();
    rxRenderSelected();
    rxUpdateSummary();
  }
}
function rxUpdateSummary() {
  $("#rxCount").text(rxMeds.length);
}
function rxRenderSelected() {
  const $list = $("#rxMedList");
  if (!rxMeds.length) {
    $list.html(
      '<div class="text-center text-muted py-3" style="font-size:13px; cursor: default;">No medicines added yet.</div>',
    );
    rxRenderPrescriptionList();
    return;
  }
  $list.html(
    rxMeds
      .map(
        (med, i) => `<div class="border rounded-2 p-2 mb-2 bg-white">

            <!-- Row 1: Serial + Name + Delete -->
            <div class="d-flex align-items-center gap-2">
                <span class="badge bg-primary-subtle text-primary rounded-1 px-1" style="font-size:11px;">${i + 1}</span>
                <span class="fw-semibold flex-grow-1" style="font-size:13px;">${med.name}</span>
                <button class="btn btn-sm btn-link text-danger p-0" onclick="rxRemove(${i})">
                <i class="fa-regular fa-trash-can"></i>
                </button>
            </div>

            <hr class="my-1">
            ${buildRxBody(med, i)}

            </div>`,
      )
      .join(""),
  );
  rxRenderPrescriptionList();
  scrollToBottom("rxMedList");
}
// ══════════════════════════════════════════════════════
// CAPSULE
// ══════════════════════════════════════════════════════
function buildCapsuleBody(med, i) {
  const cfg = RX_TYPE_CONFIG[med.type];
  return `
                <!-- Row 2: Dose Unit | Duration | Taking Method | Meal Timing -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                <!-- Row 3: Schedule chips + Day Time + Safety Remark -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">

                    <span style="font-size:10px;color:#888;">Dose</span>
                    ${buildScheduleChips(i, "morning", med.morning)}
                    <span class="text-muted" style="font-size:11px;">+</span>
                    ${buildScheduleChips(i, "afternoon", med.afternoon)}
                    <span class="text-muted" style="font-size:11px;">+</span>
                    ${buildScheduleChips(i, "night", med.night)}

                    <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                        onchange="rxUpdateField(${i},'dayTime',this.value)">
                        <option value="">Timing</option>
                        ${cfg.dayTimes.map((d) => `<option ${med.dayTime === d ? "selected" : ""}>${d}</option>`).join("")}
                    </select>

                </div>
                <!---------Duration Part-------->
                <span style="font-size:10px;color:#888;">Duration</span>
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <!---------Unit Part-------->
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'unit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.unit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <!---------Method Part-------->
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'takingMethod',this.value)">
                    <option value="">— Method —</option>
                    ${cfg.takingMethods.map((m) => `<option ${med.takingMethod === m ? "selected" : ""}>${m}</option>`).join("")}
                </select>

                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'mealTiming',this.value)">
                    <option value="">— Meal —</option>
                    ${cfg.mealTimings.map((m) => `<option ${med.mealTiming === m ? "selected" : ""}>${m}</option>`).join("")}
                </select>

                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'safetyRemark',this.value)">
                    <option value="">— Remark —</option>
                    ${cfg.safetyRemarks.map((r) => `<option ${med.safetyRemark === r ? "selected" : ""}>${r}</option>`).join("")}
                </select>
                
                
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:15%;font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">
                </div>
            `;
}
// ══════════════════════════════════════════════════════
// DROPS
// ══════════════════════════════════════════════════════
function buildDropsBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Drops;

  return `
                <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">

                <input type="number" class="form-control form-control-sm text-center" style="width:42px;font-size:11px;"
                    value="${med.dropAmounts}" min="1"
                    oninput="rxUpdateField(${i},'dropAmounts',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'unit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.unit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Site</span>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useSite',this.value)">
                    ${cfg.useSites.map((s) => `<option ${med.useSite === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>

                <span style="font-size:10px;color:#888;">Side</span>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'side',this.value)">
                    ${cfg.sides.map((s) => `<option ${med.side === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>

                <span style="font-size:10px;color:#888;">Duration</span>
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option value="">— Instruction —</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>

                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:27%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Cream
// ══════════════════════════════════════════════════════
function buildCreamBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Cream;

  return `
                <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">

                <span style="font-size:10px;color:#888;">Amount</span>
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'amountUnit',this.value)">
                    ${cfg.amountUnits.map((s) => `<option ${med.amountUnit === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>

                <span style="font-size:10px;color:#888;">App.Site</span>
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'applSite',this.value)">
                    ${cfg.applSites.map((s) => `<option ${med.applSite === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:35%;font-size:11px;"
                    onchange="rxUpdateField(${i},'appInstruc',this.value)">
                     <option value="">-Instuction-</option>
                    ${cfg.appInstrucs.map((s) => `<option ${med.appInstruc === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'avoidArea',this.value)">
                   
                    ${cfg.avoidAreas.map((s) => `<option ${med.avoidArea === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>

                <span style="font-size:10px;color:#888;">Duration</span>
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:20%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Cleanser
// ══════════════════════════════════════════════════════
function buildCleanserBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Cleanser;

  return `
                <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">

                <span style="font-size:10px;color:#888;">Amount</span>
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'amountUnit',this.value)">
                    ${cfg.amountUnits.map((s) => `<option ${med.amountUnit === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>

                <span style="font-size:10px;color:#888;">App.Site</span>
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'applSite',this.value)">
                    ${cfg.applSites.map((s) => `<option ${med.applSite === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:35%;font-size:11px;"
                    onchange="rxUpdateField(${i},'appInstruc',this.value)">
                     <option value="">-Instuction-</option>
                    ${cfg.appInstrucs.map((s) => `<option ${med.appInstruc === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                
              <!----------common---------->
                <span style="font-size:10px;color:#888;">Duration</span>
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:20%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Eye Drop
// ══════════════════════════════════════════════════════
function buildEyeDropBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Eye_Drop;

  return `
                <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">

                <input type="number" class="form-control form-control-sm text-center" style="width:42px;font-size:11px;"
                    value="${med.dropAmounts}" min="1"
                    oninput="rxUpdateField(${i},'dropAmounts',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'unit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Site</span>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'medside',this.value)">
                    ${cfg.sides.map((s) => `<option ${med.side === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>

                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option value="">Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'gapIns',this.value)">
                    <option value="">Gap Instruction</option>
                    ${cfg.gapsIns.map((ins) => `<option ${med.gapIns === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>

              <!----------common---------->
                <span style="font-size:10px;color:#888;">Duration</span>
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:20%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Eye Spray
// ══════════════════════════════════════════════════════
function buildEyeSprayBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Eye_Spray;

  return `
                <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">

                
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'unit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Site</span>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'medside',this.value)">
                    ${cfg.sides.map((s) => `<option ${med.side === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>

                <select class="form-select form-select-sm" style="width:45%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option value="">Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
              <!----------common---------->
                <span style="font-size:10px;color:#888;">Duration</span>
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:20%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Film
// ══════════════════════════════════════════════════════
function buildFilmBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Film;

  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">

                
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Site</span>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'usePlace',this.value)">
                    ${cfg.usePlaces.map((s) => `<option ${med.usePlace === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>

                <select class="form-select form-select-sm" style="width:45%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option value="">Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>

              <!----------common---------->
                <span style="font-size:10px;color:#888;">Duration</span>
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:20%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Gel
// ══════════════════════════════════════════════════════
function buildGelBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Gel;

  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">

                
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Site</span>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'usePlace',this.value)">
                    ${cfg.usePlaces.map((s) => `<option ${med.usePlace === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>

                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option value="">Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'warning',this.value)">
                   <option>Warning</option>
                    ${cfg.warings.map((ins) => `<option ${med.warning === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>

              <!----------common---------->
                <span style="font-size:10px;color:#888;">Duration</span>
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:20%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Hand rub
// ══════════════════════════════════════════════════════
function buildHandRubBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Hand_Rub;

  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Site</span>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'usePlace',this.value)">
                    ${cfg.usePlaces.map((s) => `<option ${med.usePlace === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option value="">Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useTime',this.value)">
                   
                    ${cfg.useTimings.map((ins) => `<option ${med.useTime === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'warning',this.value)">
                   <option>Warning</option>
                    ${cfg.warings.map((ins) => `<option ${med.warning === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>

              <!----------common---------->
                <span style="font-size:10px;color:#888;">Duration</span>
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:20%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Infusion
// ══════════════════════════════════════════════════════
function buildInfusionBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Infusion;

  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                <input type="number" class="form-control form-control-sm text-center" style="width:42px;font-size:11px;"
                    value="${med.doseAmount}" min="1"
                    oninput="rxUpdateField(${i},'doseAmount',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Route</span>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'route',this.value)">
                    ${cfg.routes.map((s) => `<option ${med.route === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'adminsPlace',this.value)">
                    <option>adminsPlace</option>
                    ${cfg.adminsPlaces.map((s) => `<option ${med.adminsPlace === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option value="">Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'monitoring',this.value)">
                   
                    ${cfg.monitorings.map((ins) => `<option ${med.monitoring === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>

              <!----------common---------->
                <span style="font-size:10px;color:#888;">Duration</span>
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:20%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Inhaler
// ══════════════════════════════════════════════════════
function buildInhalerBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Inhaler;

  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Route</span>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useTime',this.value)">
                    ${cfg.useTimes.map((s) => `<option ${med.useTime === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option value="">Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'remark',this.value)">
                    <option value="">remarks</option>
                    ${cfg.remarks.map((ins) => `<option ${med.remark === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>

              <!----------common---------->
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:20%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Injection
// ══════════════════════════════════════════════════════
function buildInjectionBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Injection;

  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                <input type="number" class="form-control form-control-sm text-center" style="width:42px;font-size:11px;"
                    value="${med.doseAmount}" min="1"
                    oninput="rxUpdateField(${i},'doseAmount',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Route</span>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'route',this.value)">
                    ${cfg.routes.map((s) => `<option ${med.route === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'admins_speed',this.value)">
                    <option value="">Instruction</option>
                    ${cfg.admins_speeds.map((ins) => `<option ${med.admins_speed === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'warning',this.value)">
                    <option value="">Warnings</option>
                    ${cfg.warnings.map((ins) => `<option ${med.warning === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>

              <!----------common---------->
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:15%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Lotion
// ══════════════════════════════════════════════════════
function buildLotionBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Lotion;

  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Route</span>
                <select class="form-select form-select-sm" style="width:35%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useSide',this.value)">
                    ${cfg.useSides.map((s) => `<option ${med.useSide === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:35%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option>Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'warning',this.value)">
                    <option value="">Warnings</option>
                    ${cfg.warnings.map((ins) => `<option ${med.warning === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>

              <!----------common---------->
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:15%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Mouthwash
// ══════════════════════════════════════════════════════
function buildMouthwashBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Mouthwash;

  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                <input type="number" class="form-control form-control-sm text-center" style="width:42px;font-size:11px;"
                    value="${med.doseAmount}" min="1"
                    oninput="rxUpdateField(${i},'doseAmount',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Route</span>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'method',this.value)">
                    ${cfg.methods.map((s) => `<option ${med.method === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:35%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useTime',this.value)">
                    <option>Uses Time</option>
                    ${cfg.useTimes.map((ins) => `<option ${med.useTime === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'warning',this.value)">
                    <option value="">Warning</option>
                    ${cfg.warnings.map((ins) => `<option ${med.warning === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
              <!----------common---------->
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:15%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Nebuliser
// ══════════════════════════════════════════════════════
function buildNebuliserBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Nebuliser;

  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                <input type="number" class="form-control form-control-sm text-center" style="width:42px;font-size:11px;"
                    value="${med.doseAmount}" min="1"
                    oninput="rxUpdateField(${i},'doseAmount',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Route</span>
                <select class="form-select form-select-sm" style="width:35%;font-size:11px;"
                    onchange="rxUpdateField(${i},'condition',this.value)">
                    ${cfg.conditions.map((s) => `<option ${med.condition === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option>Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'warning',this.value)">
                    <option value="">Warnings</option>
                    ${cfg.warnings.map((ins) => `<option ${med.warning === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>

              <!----------common---------->
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:15%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Ointment
// ══════════════════════════════════════════════════════
function buildOintmentBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Ointment;

  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Route</span>
                <select class="form-select form-select-sm" style="width:35%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useSite',this.value)">
                    ${cfg.useSites.map((s) => `<option ${med.useSite === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:35%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option>Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'warning',this.value)">
                    <option value="">Warnings</option>
                    ${cfg.warnings.map((ins) => `<option ${med.warning === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>

              <!----------common---------->
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:15%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Paste
// ══════════════════════════════════════════════════════
function buildPasteBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Paste;

  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Uses Site</span>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useSite',this.value)">
                    ${cfg.useSites.map((s) => `<option ${med.useSite === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:35%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option>Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>

              <!----------common---------->
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:15%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Patch
// ══════════════════════════════════════════════════════
function buildPatchBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Patch;

  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                <input type="number" class="form-control form-control-sm text-center" style="width:42px;font-size:11px;"
                    value="${med.doseAmount}" min="1"
                    oninput="rxUpdateField(${i},'doseAmount',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Use Site</span>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useSite',this.value)">
                    ${cfg.useSites.map((s) => `<option ${med.useSite === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option>Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
              <!----------common---------->
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:15%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Powder
// ══════════════════════════════════════════════════════
function buildPowderBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Powder;

  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                <input type="number" class="form-control form-control-sm text-center" style="width:42px;font-size:11px;"
                    value="${med.doseAmount}" min="1"
                    oninput="rxUpdateField(${i},'doseAmount',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Use Site</span>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useSite',this.value)">
                    ${cfg.useSites.map((s) => `<option ${med.useSite === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option>Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'warning',this.value)">
                    <option>Warning</option>
                    ${cfg.warnings.map((ins) => `<option ${med.warning === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
              <!----------common---------->
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:15%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Solution
// ══════════════════════════════════════════════════════
function buildSolutionBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Solution;

  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                <input type="number" class="form-control form-control-sm text-center" style="width:42px;font-size:11px;"
                    value="${med.doseAmount}" min="1"
                    oninput="rxUpdateField(${i},'doseAmount',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Use Site</span>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useSite',this.value)">
                    ${cfg.useSites.map((s) => `<option ${med.useSite === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option>Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'warning',this.value)">
                    <option>Warning</option>
                    ${cfg.warnings.map((ins) => `<option ${med.warning === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
              <!----------common---------->
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:15%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}

// ══════════════════════════════════════════════════════
// Spray
// ══════════════════════════════════════════════════════
function buildSprayBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Spray;

  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Use Site</span>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useSite',this.value)">
                    ${cfg.useSites.map((s) => `<option ${med.useSite === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option>Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'warning',this.value)">
                    <option>Warning</option>
                    ${cfg.warnings.map((ins) => `<option ${med.warning === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
              <!----------common---------->
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:15%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// ══════════════════════════════════════════════════════
// Suppository
// ══════════════════════════════════════════════════════
function buildSuppositoryBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Suppository;
  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                <input type="number" class="form-control form-control-sm text-center" style="width:42px;font-size:11px;"
                    value="${med.doseAmount}" min="1"
                    oninput="rxUpdateField(${i},'doseAmount',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <span style="font-size:10px;color:#888;">Route</span>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'route',this.value)">
                    ${cfg.routes.map((s) => `<option ${med.route === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option>Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useTime',this.value)">
                    <option>Warning</option>
                    ${cfg.useTimes.map((ins) => `<option ${med.useTime === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
              <!----------common---------->
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:15%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}

// ══════════════════════════════════════════════════════
// Suppository
// ══════════════════════════════════════════════════════
function buildSuspensionBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Suspension;
  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                <input type="number" class="form-control form-control-sm text-center" style="width:42px;font-size:11px;"
                    value="${med.doseAmount}" min="1"
                    oninput="rxUpdateField(${i},'doseAmount',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'preparesion',this.value)">
                    ${cfg.preparesions.map((s) => `<option ${med.preparesion === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'mealTiming',this.value)">
                    
                    ${cfg.mealTimings.map((ins) => `<option ${med.mealTiming === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'group',this.value)">
                    <option>Groups</option>
                    ${cfg.groups.map((ins) => `<option ${med.group === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'warning',this.value)">
                    <option>Warning</option>
                    ${cfg.warnings.map((ins) => `<option ${med.warning === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
              <!----------common---------->
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:15%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// Syrup
// ══════════════════════════════════════════════════════
function buildSyrupBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Syrup;
  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                <input type="number" class="form-control form-control-sm text-center" style="width:42px;font-size:11px;"
                    value="${med.doseAmount}" min="1"
                    oninput="rxUpdateField(${i},'doseAmount',this.value)">
                <select class="form-select form-select-sm" style="width:20%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'mealTiming',this.value)">
                    ${cfg.mealTimings.map((s) => `<option ${med.mealTiming === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:35%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option></option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'groups',this.value)">
                    <option>Groups</option>
                    ${cfg.groups.map((ins) => `<option ${med.group === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
              <!----------common---------->
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:15%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// Vaginal_Tablet
// ══════════════════════════════════════════════════════
function buildVaginal_TabletBody(med, i) {
  const cfg = RX_TYPE_CONFIG.Vaginal_Tablet;
  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                <input type="number" class="form-control form-control-sm text-center" style="width:42px;font-size:11px;"
                    value="${med.doseAmount}" min="1"
                    oninput="rxUpdateField(${i},'doseAmount',this.value)">
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'route',this.value)">
                    ${cfg.routes.map((s) => `<option ${med.route === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useTime',this.value)">
                    ${cfg.useTimes.map((s) => `<option ${med.useTime === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:35%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option>Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
              <!----------common---------->
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:15%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}
// External
// ══════════════════════════════════════════════════════
function buildExternalBody(med, i) {
  const cfg = RX_TYPE_CONFIG.External;
  return ` <!-- Row 2: Dose Unit | Use Site | Side | Duration -->
                <div class="d-flex flex-wrap align-items-center gap-1 mb-1">
                <input type="number" class="form-control form-control-sm text-center" style="width:42px;font-size:11px;"
                    value="${med.doseAmount}" min="1"
                    oninput="rxUpdateField(${i},'doseAmount',this.value)">
                <select class="form-select form-select-sm" style="width:25%;font-size:11px;"
                    onchange="rxUpdateField(${i},'doseUnit',this.value)">
                    ${cfg.doseUnits.map((u) => `<option ${med.doseUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useSite',this.value)">
                    <option>Use Site</option>
                    ${cfg.useSites.map((s) => `<option ${med.useSite === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <select class="form-select form-select-sm" style="width:30%;font-size:11px;"
                    onchange="rxUpdateField(${i},'useInstruction',this.value)">
                    <option>Instruction</option>
                    ${cfg.useInstructions.map((ins) => `<option ${med.useInstruction === ins ? "selected" : ""}>${ins}</option>`).join("")}
                </select>
              <!----------common---------->
                <input type="number" class="form-control form-control-sm text-center" style="width:10%;font-size:11px;"
                    value="${med.duration}" min="1"
                    oninput="rxUpdateField(${i},'duration',this.value)">
                <select class="form-select form-select-sm" style="width:15%;font-size:11px;"
                    onchange="rxUpdateField(${i},'durationUnit',this.value)">
                    ${cfg.durationUnits.map((u) => `<option ${med.durationUnit === u ? "selected" : ""}>${u}</option>`).join("")}
                </select>
                <input type="text" class="form-control form-control-sm flex-grow-1" style="width:15%; font-size:11px;"
                    placeholder="Note..." value="${med.note || ""}"
                    oninput="rxUpdateField(${i},'note',this.value)">

                </div>
            `;
}

function buildScheduleChips(i, field, current) {
  const options = ["0", "½", "1", "1½", "2", "2½", "3", "3½", "4", "4½", "5"];
  return `<select class="form-select form-select-sm text-center" 
            style="width:15%;font-size:11px;"
            onchange="rxUpdateField(${i},'${field}',this.value)">
            ${options.map((o) => `<option value="${o}" ${String(current) === o ? "selected" : ""}>${o}</option>`).join("")}
        </select>`;
}
function rxPrescriptionSummary(med) {
  if (med.type === "Capsule" || med.type === "Tablet") {
    return `
                <span class="text-success fw-semibold flex-shrink-0">${med.morning}+${med.afternoon}+${med.night}</span>
                <span class="flex-shrink-0">${med.mealTiming || ""}</span>
                ${med.takingMethod ? `<span class="flex-shrink-0">| ${med.takingMethod}</span>` : ""}
                ${med.dayTime ? `<span class="flex-shrink-0">| ${med.dayTime}</span>` : ""}
                ${med.safetyRemark ? `<span class="flex-shrink-0">| ${med.safetyRemark}</span>` : ""}
                ${med.note ? `<span class="flex-shrink-0">| ${med.note}</span>` : ""}
            `;
  }
  if (med.type === "Drops") {
    const parts = [med.useSite, med.side].filter(Boolean);
    const parts2 = [med.useInstruction].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.dropAmounts}</span>
      <span class="text-success ms-0 fw-semibold flex-shrink-0">${med.unit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${parts2.join("")}${med.note ? " - " + med.note : ""}</span>
    `;
  }

  if (med.type === "Cream") {
    const parts = [med.appInstruc, med.avoidArea].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.amountUnit}</span>
      <span class="ms-0 flex-shrink-0">${med.applSite}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }

  if (med.type === "Cleanser") {
    const parts = [med.applSite, med.appInstruc].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.amountUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }

  if (med.type === "Eye_Drop") {
    const parts = [med.medside, med.useInstruction, med.gapIns].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.dropAmounts}-${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }

  if (med.type === "Eye_Spray") {
    const parts = [med.side, med.useInstruction].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }

  if (med.type === "Film") {
    const parts = [med.usePlace, med.useInstruction].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }

  if (med.type === "Gel") {
    const parts = [med.usePlace, med.useInstruction, med.warning].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }

  if (med.type === "Hand_Rub") {
    const parts = [med.usePlace, med.useTime, med.useInstruction, med.warning].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }

  if (med.type === "Infusion") {
    const parts = [med.route, med.adminsPlace, med.useInstruction, med.monitoring].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseAmount} ${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }
  if (med.type === "Inhaler") {
    const parts = [med.useTime, med.useInstruction, med.remark].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }
  if (med.type === "Injection") {
    const parts = [med.route, med.useInstruction, med.warning,med.admins_speed].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseAmount} ${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }
  if (med.type === "Lotion") {
    const parts = [med.useSide, med.useInstruction, med.warning,].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }
  if (med.type === "Mouthwash") {
    const parts = [med.method, med.useTime, med.warning,].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseAmount} ${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }
  if (med.type === "Nebuliser") {
    const parts = [med.condition, med.useInstruction, med.warning,].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseAmount} ${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }
  if (med.type === "Ointment") {
    const parts = [med.useSite, med.useInstruction, med.warning,].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }
  if (med.type === "Paste") {
    const parts = [med.useSite, med.useInstruction].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }
  if (med.type === "Patch") {
    const parts = [med.useSite, med.useInstruction].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseAmount} ${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }
  if (med.type === "Powder") {
    const parts = [med.useSite, med.useInstruction,med.warning].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseAmount} ${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }
  if (med.type === "Solution") {
    const parts = [med.useSite, med.useInstruction,med.warning].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseAmount} ${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }
  if (med.type === "Spray") {
    const parts = [med.useSite, med.useInstruction,med.warning].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }
  if (med.type === "Suppository") {
    const parts = [med.route, med.useInstruction,med.useTime].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseAmount} ${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }
  if (med.type === "Suspension") {
    const parts = [med.preparesion, med.mealTiming, med.group,med.warning].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseAmount} ${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }
  if (med.type === "Syrup") {
    const parts = [med.mealTiming,med.useInstruction,med.group,med.warning].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseAmount} ${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }
  if (med.type === "Vaginal_Tablet") {
    const parts = [med.useTime,med.useInstruction,med.route].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseAmount} ${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }
  if (med.type === "External") {
    const parts = [med.useSite,med.useInstruction].filter(Boolean);
    return `
      <span class="text-success fw-semibold flex-shrink-0">${med.doseAmount} ${med.doseUnit}</span>
      <span class="flex-shrink-0">${parts.join(", ")}</span>
      <span class="flex-shrink-0">${med.note ? " - " + med.note : ""}</span>
    `;
  }
  return `<span class="flex-shrink-0">${med.note || ""}</span>`;
}


function rxRenderPrescriptionList() {
  const $list = $("#prescription_medicin_list");
  if (!rxMeds.length) {
    $list.html(
      '<p class="text-muted text-center border border-muted rounded p-3" style="font-size:13px; cursor: default;" onclick="openPresBox()">No medicines added yet.</p>',
    );
    return;
  }
  $list.html(
    rxMeds
      .map((med, i) => {
        const unitAbbr =
          {
            Tablet: "Tab.",
            Capsule: "Cap.",
            Drops: "Drop.",
            Cream: "Crm.",
            Syrup: "Syr.",
            Injection: "Inj.",
            Cleanser: "Cls.",
            Eye_Drop: "E.Drp.",
            Eye_Spray: "E.Spy.",
            Film :"Fm.",
            Lotion: "Lot.",
            Mouthwash: "Mw.",
            Nebuliser: "Neb.",
            Ointment: "Oint.",
            Paste: "Pst.",
            Patch: "Pat.",
            Powder: "Pow",
            Solution: "Sol",
            Spray: "Spr.",
            Suppository: "Sup.",
            Suspension: "Sus.",
            Syrup: "Syr.",
            External: "Ext.",
          }[med.type] || med.type;

        return `<li class="py-1">
                <div class="row">
                    <div class="col-8">
                        <div class="row" onclick="openPresBox(${i})">
                            <div class="col-12">
                                <p class="fw-bold mb-0">${unitAbbr} ${med.name}</p>
                                <div class="d-flex align-items-center gap-2 overflow-hidden">
                                    ${rxPrescriptionSummary(med)}
                                    <span class="flex-grow-1 border-secondary" style="opacity:0.3; border-bottom: dashed !important;"></span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-2 d-flex align-items-center justify-content-center">
                        <p class="mb-0">${med.duration} ${med.durationUnit}</p>
                    </div>
                    <div class="col-2 d-flex align-items-center">
                        <i class="fa-regular fa-trash-can hover-icon-red delete_medicin" onclick="rxRemove(${i})"
                            style="cursor:pointer;"></i>
                    </div>
                </div>
            </li>`;
      })
      .join(""),
  );
}
