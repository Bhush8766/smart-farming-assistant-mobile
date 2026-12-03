
import MarketPrice from "../models/MarketPrice.js";
import { fetchLiveMandiPrices } from "./mandiApiService.js";

const cleanText = (value) => {
  if (value === undefined || value === null) return "";
  return String(value).trim();
};

const getValue = (record, keys) => {
  for (const key of keys) {
    if (record[key] !== undefined && record[key] !== null && record[key] !== "") {
      return record[key];
    }
  }
  return undefined;
};

const toPrice = (value) => {
  if (value === undefined || value === null) return NaN;

  const number = Number(String(value).replace(/,/g, "").trim());
  return Number.isFinite(number) ? number : NaN;
};

const parsePriceDate = (value) => {
  if (!value) return null;

  // Handle DD/MM/YYYY and DD-MM-YYYY.
  const match = String(value).match(/^(\d{2})[/-](\d{2})[/-](\d{4})$/);

  if (match) {
    const [, day, month, year] = match;
    const date = new Date(
      Date.UTC(Number(year), Number(month) - 1, Number(day))
    );

    return Number.isNaN(date.getTime()) ? null : date;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const mapMandiRecord = (record) => {
  const crop = cleanText(
    getValue(record, ["commodity", "crop", "commodity_name"])
  );

  const market = cleanText(
    getValue(record, ["market", "market_name", "mandi"])
  );

  const district = cleanText(
    getValue(record, ["district", "district_name"])
  );

  const state = cleanText(
    getValue(record, ["state", "state_name"])
  );

  const minPrice = toPrice(
    getValue(record, ["min_price", "minPrice", "minimum_price"])
  );

  const maxPrice = toPrice(
    getValue(record, ["max_price", "maxPrice", "maximum_price"])
  );

  const modalPrice = toPrice(
    getValue(record, ["modal_price", "modalPrice", "modal"])
  );

  const priceDate = parsePriceDate(
    getValue(record, [
      "arrival_date",
      "price_date",
      "date",
      "reported_date"
    ])
  );

  const unit = cleanText(
    getValue(record, ["unit", "price_unit"])
  ) || "Quintal";

  if (
    !crop ||
    !market ||
    !district ||
    !state ||
    !priceDate ||
    !Number.isFinite(minPrice) ||
    !Number.isFinite(maxPrice) ||
    !Number.isFinite(modalPrice) ||
    minPrice < 0 ||
    maxPrice < minPrice ||
    modalPrice < minPrice ||
    modalPrice > maxPrice
  ) {
    return null;
  }

  return {
    crop,
    market,
    district,
    state,
    minPrice,
    maxPrice,
    modalPrice,
    unit,
    priceDate,
    source: "AGMARKNET via India API"
  };
};

export const syncMandiPrices = async (filters = {}) => {
  const records = await fetchLiveMandiPrices({
    state: filters.state || "Maharashtra",
    limit: 1000
  });

  if (!Array.isArray(records)) {
    throw new Error("Mandi API did not return a valid records list.");
  }

  const operations = [];
  let skipped = 0;

  for (const record of records) {
    const price = mapMandiRecord(record);

    if (!price) {
      skipped++;
      continue;
    }

    operations.push({
      updateOne: {
        filter: {
          crop: price.crop,
          market: price.market,
          district: price.district,
          state: price.state,
          priceDate: price.priceDate
        },
        update: {
          $set: price
        },
        upsert: true
      }
    });
  }

  let result = {
    matchedCount: 0,
    modifiedCount: 0,
    upsertedCount: 0
  };

  if (operations.length > 0) {
    result = await MarketPrice.bulkWrite(operations, {
      ordered: false
    });
  }

  return {
    fetched: records.length,
    processed: operations.length,
    skipped,
    inserted: result.upsertedCount || 0,
    updated: result.modifiedCount || 0,
    matched: result.matchedCount || 0
  };
};
