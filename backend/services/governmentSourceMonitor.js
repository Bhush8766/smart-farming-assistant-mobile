
import crypto from "crypto";
import GovernmentSource from "../models/GovernmentSource.js";

const GOVERNMENT_SOURCES = [
  {
    sourceName: "MahaDBT Farmer Portal",
    sourceUrl: "https://mahadbt.maharashtra.gov.in/",
    sourceType: "Maharashtra"
  },
  {
    sourceName: "Maharashtra Agriculture Department",
    sourceUrl: "https://krishi.maharashtra.gov.in/",
    sourceType: "Maharashtra"
  },
  {
    sourceName: "MyScheme Government Portal",
    sourceUrl: "https://www.myscheme.gov.in/",
    sourceType: "Central"
  }
];

// ==================================
// INITIALIZE OFFICIAL SOURCES
// ==================================

export const initializeGovernmentSources = async () => {
  try {
    for (const source of GOVERNMENT_SOURCES) {
      await GovernmentSource.updateOne(
        { sourceUrl: source.sourceUrl },
        {
          $setOnInsert: {
            ...source,
            isActive: true
          }
        },
        { upsert: true }
      );
    }

    console.log("Government sources initialized successfully");
  } catch (error) {
    console.error(
      "Government source initialization error:",
      error.message
    );
  }
};

// ==================================
// CLEAN PAGE CONTENT
// ==================================

const extractPageContent = (html) => {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
};

// ==================================
// CHECK ONE GOVERNMENT SOURCE
// ==================================

const checkSource = async (source) => {
  try {
    const response = await fetch(source.sourceUrl, {
      method: "GET",
      headers: {
        "User-Agent": "SmartFarmingAssistant/1.0",
        Accept: "text/html,application/xhtml+xml"
      },
      signal: AbortSignal.timeout(15000)
    });

    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }

    const html = await response.text();
    const content = extractPageContent(html);

    if (!content || content.length < 100) {
      throw new Error("Government source returned insufficient content");
    }

    const contentHash = crypto
      .createHash("sha256")
      .update(content)
      .digest("hex");

    const hasPreviousHash = Boolean(source.lastContentHash);

    const changeDetected =
      hasPreviousHash &&
      source.lastContentHash !== contentHash;

    await GovernmentSource.findByIdAndUpdate(source._id, {
      lastCheckedAt: new Date(),
      lastContentHash: contentHash,
      lastStatusCode: response.status,
      changeDetected,
      verificationStatus: changeDetected
        ? "Pending"
        : hasPreviousHash && source.verificationStatus === "Verified"
          ? "Verified"
          : "Pending",
      errorMessage: ""
    });

    if (changeDetected) {
      console.log(
        `Government source change detected: ${source.sourceName}`
      );
      console.log("Manual verification is required before publishing.");
    } else {
      console.log(
        `Government source checked: ${source.sourceName}`
      );
    }

    return {
      success: true,
      source: source.sourceName,
      changeDetected
    };
  } catch (error) {
    await GovernmentSource.findByIdAndUpdate(source._id, {
      lastCheckedAt: new Date(),
      lastStatusCode: null,
      verificationStatus: "Failed",
      errorMessage: error.message
    });

    console.error(
      `Government source check failed: ${source.sourceName}`,
      error.message
    );

    return {
      success: false,
      source: source.sourceName,
      message: error.message
    };
  }
};

// ==================================
// CHECK ALL ACTIVE SOURCES
// ==================================

export const checkGovernmentSources = async () => {
  try {
    console.log("Checking official government sources...");

    const sources = await GovernmentSource.find({
      isActive: true
    });

    const results = [];

    for (const source of sources) {
      const result = await checkSource(source);
      results.push(result);
    }

    console.log("Government source monitoring completed");

    return results;
  } catch (error) {
    console.error(
      "Government monitoring service error:",
      error.message
    );

    return [];
  }
};
