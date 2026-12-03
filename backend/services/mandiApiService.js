
const MANDI_API_URL = "https://api.dharun.dev/v1/mandi";

/**
 * Fetch daily mandi prices from the external AGMARKNET data API.
 *
 * Supported filters:
 * commodity, state, district, market, date, limit
 */
export const fetchLiveMandiPrices = async (filters = {}) => {
  try {
    const params = new URLSearchParams();

    if (filters.commodity) {
      params.append("commodity", filters.commodity);
    }

    if (filters.state) {
      params.append("state", filters.state);
    }

    if (filters.district) {
      params.append("district", filters.district);
    }

    if (filters.market) {
      params.append("market", filters.market);
    }

    if (filters.date) {
      params.append("date", filters.date);
    }

    params.append(
      "limit",
      String(Math.min(Math.max(Number(filters.limit) || 100, 1), 1000))
    );

    const url = `${MANDI_API_URL}?${params.toString()}`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json"
      },
      signal: AbortSignal.timeout(15000)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result?.error?.message ||
        result?.message ||
        "Unable to fetch mandi prices."
      );
    }

    if (!Array.isArray(result.data)) {
      throw new Error("Invalid response received from mandi API.");
    }

    return result.data;
  } catch (error) {
    console.error("Mandi API Error:", error.message);
    throw new Error(error.message || "Mandi API request failed.");
  }
};
