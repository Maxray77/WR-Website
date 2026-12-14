/**
 * CSR partnership kit — content for /csr.
 * Source: "Wildlife Rescue CSR Profile" (CSR partnership profile, November 2026),
 * also served as /csr/wildlife-rescue-csr-profile.pdf. Keep the two in step.
 */

/** CSR enquiries go to Nadeem directly (his own line, not the rescue helpline). */
export const CSR_CONTACT = {
  name: "Nadeem Shehzad",
  role: "Co-Founder and Secretary",
  email: "nadeem@raptorrescue.org",
  phone: "+91 98106 39698",
};

export const CSR_PROFILE_PDF = "/csr/wildlife-rescue-csr-profile.pdf";

export const CSR_HEADLINE_STATS = [
  { value: "41,000+", label: "birds received", sub: "since 2010" },
  { value: "11,282", label: "birds received", sub: "in 2023–2025" },
  { value: "88.6%", label: "raptors and owls", sub: "19 species" },
  { value: "365", label: "days a year", sub: "never closes" },
] as const;

export const CSR_ELIGIBILITY =
  "Eligible under Schedule VII, item (iv) of the Companies Act, 2013: environmental sustainability, protection of flora and fauna, and animal welfare.";

export const CSR_REGISTRATIONS: { label: string; value: string }[] = [
  {
    label: "Legal form",
    value:
      "Public charitable trust, Indian Trusts Act, 1882 · Reg. No. 472/4/4100/30-41/10032010, 10 March 2010",
  },
  { label: "PAN", value: "AAATW2352B" },
  { label: "CSR-1 (MCA)", value: "CSR00099128 · approved by ROC Delhi, 29 October 2025" },
  { label: "12A", value: "AAATW2352B25DL01 · valid AY 2027-28 to 2036-37" },
  { label: "80G", value: "AAATW2352B25DL02 · valid AY 2027-28 to 2031-32" },
  { label: "FCRA", value: "231661878 · renewed for five years from 8 August 2025" },
  { label: "NGO Darpan", value: "DL/2019/0225953" },
  { label: "Auditor", value: "A. Rehman & Associates, Chartered Accountants (FRN 023918N)" },
  { label: "Trustees", value: "Mohammad Saud, President · Nadeem Shehzad, Secretary" },
  { label: "Team", value: "Team of ten led by the two founders, with a part-time veterinarian and part-time housekeeping" },
  {
    label: "US partner",
    value:
      "Raptor Rescue and Research Inc. (R3), 501(c)(3), New York · EIN 87-3289299 · research and financial support",
  },
];

export const CSR_TIMELINE: { when: string; what: string }[] = [
  { when: "Early 1990s", what: "The founders, then boys, begin rescuing injured birds in Old Delhi" },
  { when: "2006–2010", what: "Nadeem Shehzad serves as Honorary Wildlife Warden, Govt. of NCT of Delhi" },
  { when: "2010", what: "Registered as a charitable trust" },
  { when: "2013", what: "Moves to the current clinic in Wazirabad" },
  { when: "2014", what: "Sparrow Award (Wipro), FIAPO Special Award, Limca Book of Records" },
  { when: "2020", what: "FCRA registration; first New York Times feature" },
  { when: "2022–2023", what: "All That Breathes wins at Sundance and Cannes; Oscar nomination" },
  { when: "2023–2025", what: "Operation theatre, imaging, lab and aviaries built" },
  { when: "2025–2026", what: "CSR-1 registration; FCRA and 12A renewed" },
];

export const CSR_PATH: { step: string; detail: string }[] = [
  { step: "Rescue", detail: "300+ sources a year" },
  { step: "Diagnosis", detail: "Digital X-ray, blood lab" },
  { step: "Surgery", detail: "Wing and bone repair" },
  { step: "ICU care", detail: "Fluids, laser, 24-hour watch" },
  { step: "Rehab", detail: "3–6 weeks of flight training" },
  { step: "Release", detail: "Flies out once it can hunt" },
];

export const CSR_EQUIPMENT =
  "The clinic has a sterile operation theatre with gas anaesthesia, digital X-ray, ultrasonic bone cutter and scalpel, microwave ablation, two Class 4 laser therapy machines (one also used for laser cautery), blood chemistry analyser, a temperature-controlled ICU, and an aviary complex with flight aviaries and cooled pens.";

export const CSR_REPAIR_STAGES: { title: string; text: string }[] = [
  { title: "The injury", text: "Manjha cuts muscles, tendons, bones, nerves and skin" },
  { title: "Layered repair", text: "Muscles, tendons, nerves and skin repaired in layers" },
  { title: "Fusion by day 32", text: "Tissue integrates and the wound fuses cleanly" },
  { title: "Back to the sky", text: "Flight conditioning in a large aviary, then release" },
];

export const CSR_EV_STATS = [
  { value: "Endangered", label: "IUCN Red List", sub: "Schedule I, WPA 1972" },
  { value: "99%+", label: "vulture crash", sub: "South Asia since 1990s" },
  { value: "35", label: "Egyptian Vultures", sub: "treated since 2020" },
  { value: "~8 a year", label: "mostly manjha", sub: "wounds, repaired" },
] as const;

export const CSR_INTAKE_YEARS = [
  { year: 2023, birds: 3383, perDay: "9.3" },
  { year: 2024, birds: 3685, perDay: "10.1" },
  { year: 2025, birds: 4214, perDay: "11.5" },
] as const;

/** Birds received by species, 2023–2025 combined (11,282). */
export const CSR_SPECIES_MIX: { name: string; count: number; pct: string }[] = [
  { name: "Black Kite", count: 9074, pct: "80.4%" },
  { name: "Barn Owl", count: 359, pct: "3.2%" },
  { name: "Black-eared Kite", count: 240, pct: "2.1%" },
  { name: "Shikra", count: 186, pct: "1.6%" },
  { name: "Egyptian Vulture (IUCN Endangered)", count: 20, pct: "0.2%" },
  { name: "Other raptors and owls, 14 species", count: 113, pct: "1.0%" },
  { name: "Other birds: egrets, storks, herons, pigeons", count: 1281, pct: "11.4%" },
  { name: "Other native animals", count: 9, pct: "0.1%" },
];

/** Who brings the birds: 2023 → 2025 counts. */
export const CSR_SOURCES: { name: string; from: number; to: number }[] = [
  { name: "Charity Birds Hospital", from: 1545, to: 1567 },
  { name: "Shri Vijaynand Surishwar Jain Seva Trust", from: 536, to: 731 },
  { name: "Prem Bhawan", from: 357, to: 526 },
  { name: "Sanjay Gandhi Animal Care Centre", from: 300, to: 409 },
  { name: "Individual residents and all other sources", from: 645, to: 981 },
];

/** Consolidated accounts, ₹ lakh. */
export const CSR_FINANCES: { fy: string; income: number; expenditure: number; surplus: number }[] = [
  { fy: "FY 21-22", income: 22.7, expenditure: 21.2, surplus: 1.6 },
  { fy: "FY 22-23", income: 31.1, expenditure: 28.1, surplus: 3.0 },
  { fy: "FY 23-24", income: 30.1, expenditure: 29.4, surplus: 0.7 },
  { fy: "FY 24-25", income: 42.7, expenditure: 38.4, surplus: 4.2 },
  { fy: "FY 25-26", income: 73.2, expenditure: 81.1, surplus: -7.9 },
];

export const CSR_FINANCE_NOTE =
  "The FY 2025-26 deficit is an accounting effect: ₹38.58 lakh of new clinic equipment was charged to the Income & Expenditure account and moved to the capital reserve in the same year. Excluding it, expenditure was ₹42.53 lakh against income of ₹73.23 lakh.";

export const CSR_PROGRAMME = {
  total: "₹69 lakh",
  perDay: "₹18,900",
  perBird: "₹1,725",
  outcomes: [
    { value: "4,000+", label: "birds rescued", sub: "and treated" },
    { value: "50+", label: "awareness", sub: "programmes" },
    { value: "3,000+", label: "people reached", sub: "through outreach" },
    { value: "30+", label: "volunteers trained", sub: "in rescue and first aid" },
  ],
  budget: [
    { head: "Manpower: 11 posts, incl. vet, caretakers, rescue, educators", amount: "₹46.80 L", pct: 68 },
    { head: "Clinic services: rent, electricity, waste, telecom, housekeeping", amount: "₹6.59 L", pct: 10 },
    { head: "Bird food, medicine, rescue and release logistics", amount: "₹4.60 L", pct: 7 },
    { head: "Awareness materials and miscellaneous", amount: "₹1.42 L", pct: 2 },
    { head: "Administration 5%, contingency 10%, audit fees", amount: "₹9.59 L", pct: 14 },
  ],
  options: [
    { id: "A", share: "100%", title: "Full programme support", amount: "₹69.00 lakh", text: "All 11 posts, clinic, bird care, awareness" },
    { id: "B", share: "68%", title: "Manpower: 11 posts", amount: "₹46.80 lakh", text: "Vet, caretakers, rescue, educators, admin" },
    { id: "C", share: "30%", title: "Veterinary and animal-care team", amount: "₹20.40 lakh", text: "Vet, 2 caretakers, 2 assistant caretakers" },
    { id: "D", share: "18%", title: "Clinic, bird care and awareness", amount: "₹12.61 lakh", text: "Rent, utilities, food, medicine, prints" },
  ],
  context:
    "This is not an expansion of the work. Expenditure in FY 2024-25 was ₹38.44 lakh; the difference is what the staff are paid, and three posts the clinic still needs: a second rescue person and two assistant animal caretakers. Until now the work has been subsidised by the low wages of its own staff.",
  partnersReceive: [
    "Quarterly progress reports from our case register",
    "A mid-term review, a final impact report and a utilisation certificate",
    "Your name on our rescue vehicles, at the clinic, in our annual report and on our website",
    "A private screening of All That Breathes for your team, or a visit to the clinic",
  ],
};
