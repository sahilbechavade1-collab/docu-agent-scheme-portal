// Central scheme database – used by Home, SchemeDetail, and Eligibility
export const schemeDatabase = {
  SchemeA: {
    id: "SchemeA",
    name: "National Merit Scholarship",
    shortDesc: "Financial support for meritorious students from SC category.",
    incomeLimit: 200000,
    casteRequired: "SC",
    eduRequired: "Graduate",
    displayRules: [
      "Annual Income: Must be less than ₹2,00,000",
      "Caste Category: Mandatory SC candidate",
      "Education: Must be a Graduate student",
    ],
    displayBenefits: [
      "Financial Support: ₹20,000 per year",
      "Laptop Subsidy: 50% discount on new laptop",
      "Hostel: Full allowance for outstation students",
    ],
    department: "Ministry of Education",
    lastUpdated: "2024",
  },
  SchemeB: {
    id: "SchemeB",
    name: "Technical Education Support",
    shortDesc: "Skill development and fee waiver for OBC diploma students.",
    incomeLimit: 700000,
    casteRequired: "OBC",
    eduRequired: "Diploma",
    displayRules: [
      "Annual Income: Below ₹7,00,000",
      "Caste Category: OBC (Non-Creamy Layer)",
      "Education: Diploma in Engineering/Tech",
    ],
    displayBenefits: [
      "Skill Training: Industry-certified courses",
      "Internship: Monthly stipend of ₹5,000",
      "Fees: 100% Course Fee Waiver",
    ],
    department: "Ministry of Skill Development",
    lastUpdated: "2024",
  },
  SchemeC: {
    id: "SchemeC",
    name: "PM Kisan Samman Nidhi",
    shortDesc: "Income support for eligible farmer families.",
    incomeLimit: 0,
    casteRequired: null,
    eduRequired: null,
    displayRules: [
      "Landholding: Must be a farmer with cultivable land",
      "Exclusions: Institutional landholders, higher income taxpayers",
      "Document: Valid land records (e.g., 7/12)",
    ],
    displayBenefits: [
      "₹6,000 per year in three equal installments",
      "Direct Benefit Transfer to bank account",
    ],
    department: "Ministry of Agriculture",
    lastUpdated: "2024",
  },
  SchemeD: {
    id: "SchemeD",
    name: "Ayushman Bharat PM-JAY",
    shortDesc: "Health insurance cover for economically vulnerable families.",
    incomeLimit: 0,
    casteRequired: null,
    eduRequired: null,
    displayRules: [
      "Socio-Economic Caste Census (SECC) database eligibility",
      "No income limit for certain occupational categories",
      "Family-based coverage up to ₹5 lakh per year",
    ],
    displayBenefits: [
      "Cashless treatment at empaneled hospitals",
      "Coverage for secondary and tertiary care",
    ],
    department: "Ministry of Health",
    lastUpdated: "2024",
  },
};

export const getAllSchemes = () => Object.values(schemeDatabase);
export const getSchemeById = (id) => schemeDatabase[id] || null;
