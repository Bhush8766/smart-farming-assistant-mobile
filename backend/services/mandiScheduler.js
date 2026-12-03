
import cron from "node-cron";
import { syncMandiPrices } from "./mandiSyncService.js";

let isSyncRunning = false;

export const startMandiScheduler = () => {
  console.log("Mandi price scheduler initialized.");

  // Run once when the backend starts.
  const runSync = async () => {
    if (isSyncRunning) {
      console.log("Mandi sync already running. Skipping.");
      return;
    }

    isSyncRunning = true;

    try {
      console.log("Starting automatic mandi price synchronization...");

      const result = await syncMandiPrices({
        state: "Maharashtra"
      });

      console.log("Mandi synchronization completed:", result);
    } catch (error) {
      console.error("Automatic mandi sync failed:", error.message);
    } finally {
      isSyncRunning = false;
    }
  };

  // Initial synchronization after backend startup.
  runSync();

  // Automatically synchronize every 3 hours.
  cron.schedule(
    "0 */3 * * *",
    () => {
      runSync();
    },
    {
      timezone: "Asia/Kolkata"
    }
  );

  console.log("Next scheduled mandi sync runs every 3 hours.");
};
