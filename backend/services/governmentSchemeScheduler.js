
import cron from "node-cron";

import {
  initializeGovernmentSources,
  checkGovernmentSources
} from "./governmentSourceMonitor.js";

let isMonitoring = false;

export const startGovernmentSchemeScheduler = async () => {
  try {
    console.log("Starting Government Scheme Scheduler...");

    // Register official government sources
    await initializeGovernmentSources();

    // Prevent overlapping monitoring runs
    const runMonitoring = async () => {
      if (isMonitoring) {
        console.log("Government monitoring is already running.");
        return;
      }

      isMonitoring = true;

      try {
        await checkGovernmentSources();
      } catch (error) {
        console.error(
          "Government monitoring failed:",
          error.message
        );
      } finally {
        isMonitoring = false;
      }
    };

    // Run once when backend starts
    await runMonitoring();

    // Run every 12 hours
    cron.schedule(
      "0 */12 * * *",
      async () => {
        console.log("Scheduled government source check started.");
        await runMonitoring();
      },
      {
        timezone: "Asia/Kolkata"
      }
    );

    console.log(
      "Government Scheme Scheduler started successfully."
    );
    console.log("Next checks: Every 12 hours.");
  } catch (error) {
    console.error(
      "Government Scheme Scheduler error:",
      error.message
    );
  }
};
