
import GovernmentScheme from "../models/GovernmentScheme.js";

const schemes = [
  {
    schemeName: "Sub-Mission on Farm Mechanization",
    shortDescription:
      "Financial assistance for eligible agricultural machinery and equipment.",
    description:
      "A government scheme supporting farm mechanization through financial assistance for eligible machinery and implements.",
    category: "Farm Mechanization",
    level: "Maharashtra",
    state: "Maharashtra",
    department: "Agriculture Department",
    benefits: [
      "Financial assistance for eligible farm machinery and implements.",
      "Support for improving farm mechanization."
    ],
    eligibility: [
      "Aadhaar card is required.",
      "7/12 and 8-A land records are required.",
      "SC/ST applicants may need a caste certificate.",
      "Eligibility depends on the selected machinery component and current scheme guidelines."
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "7/12 Certificate",
      "8-A Certificate",
      "Machinery quotation",
      "Caste Certificate, if applicable",
      "Self Declaration"
    ],
    applicationSteps: [
      "Visit the official MahaDBT Farmer Portal.",
      "Register or log in using the available process.",
      "Select the Farm Mechanization scheme.",
      "Check eligibility and available components.",
      "Submit the required documents and application."
    ],
    officialUrl:
      "https://mahadbt.maharashtra.gov.in/Farmer/Login/ApplicationTimestampReport",
    sourceUrl:
      "https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51A23C0254248DAFF28",
    helpline: "022-61316429"
  },
  {
    schemeName:
      "PM Krishi Sinchayee Yojana - Per Drop More Crop",
    shortDescription:
      "Support for micro-irrigation systems such as drip and sprinkler irrigation.",
    description:
      "This scheme promotes efficient water use through micro-irrigation and water-saving farming practices.",
    category: "Irrigation",
    level: "Maharashtra",
    state: "Maharashtra",
    department: "Agriculture Department",
    benefits: [
      "Financial assistance for eligible micro-irrigation systems.",
      "Encourages efficient use of irrigation water.",
      "Supports drip and sprinkler irrigation."
    ],
    eligibility: [
      "Aadhaar card is required.",
      "7/12 and 8-A land records are required.",
      "A permanent electricity connection may be required for an electric water pump.",
      "Area and previous-benefit conditions apply under scheme guidelines."
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "7/12 Certificate",
      "8-A Certificate",
      "Electricity Bill, where applicable",
      "Purchase Invoice",
      "Pre-Sanction Letter"
    ],
    applicationSteps: [
      "Visit the official MahaDBT Farmer Portal.",
      "Log in to your farmer account.",
      "Select Per Drop More Crop under micro-irrigation.",
      "Check current eligibility and subsidy conditions.",
      "Submit the application and required documents."
    ],
    officialUrl:
      "https://mahadbt.maharashtra.gov.in/Farmer/Login/ApplicationTimestampReport",
    sourceUrl:
      "https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51A23C0254248DAFF28",
    helpline: "022-61316429"
  },
  {
    schemeName:
      "Mission for Integrated Development of Horticulture",
    shortDescription:
      "Support for eligible horticulture and related agricultural development activities.",
    description:
      "A horticulture development scheme listed on the Maharashtra Farmer Portal. Available components and benefits depend on current guidelines.",
    category: "Horticulture",
    level: "Maharashtra",
    state: "Maharashtra",
    department: "Agriculture Department",
    benefits: [
      "Support for eligible horticulture development activities.",
      "Assistance depends on the selected component and applicable guidelines."
    ],
    eligibility: [
      "Aadhaar card is required.",
      "7/12 and 8-A land records may be required.",
      "Additional eligibility conditions depend on the selected component."
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "7/12 Certificate",
      "8-A Certificate",
      "Other documents specified for the selected component"
    ],
    applicationSteps: [
      "Visit the official MahaDBT Farmer Portal.",
      "Select Mission for Integrated Development of Horticulture.",
      "Review the available components and eligibility.",
      "Prepare the required documents.",
      "Submit the application through the official portal."
    ],
    officialUrl:
      "https://mahadbt.maharashtra.gov.in/Farmer/Login/ApplicationTimestampReport",
    sourceUrl:
      "https://mahadbt.maharashtra.gov.in/Farmer/SchemeData/SchemeData?str=E9DDFA703C38E51AF823840F3424F82E",
    helpline: "022-61316429"
  }
];

export const seedGovernmentSchemes = async () => {
  try {
    const operations = schemes.map((scheme) => ({
      updateOne: {
        filter: {
          schemeName: scheme.schemeName,
          state: scheme.state
        },
        update: {
          $setOnInsert: {
            ...scheme,
            isActive: true,
            lastVerifiedAt: new Date()
          }
        },
        upsert: true
      }
    }));

    const result = await GovernmentScheme.bulkWrite(operations);

    console.log("Government schemes seeded successfully:", {
      inserted: result.upsertedCount,
      matched: result.matchedCount
    });
  } catch (error) {
    console.error("Government scheme seeding failed:", error.message);
  }
};
