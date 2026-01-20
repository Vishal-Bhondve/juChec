/**
 * Tweet Scheduler
 * Schedules automated tweet posting using node-cron
 */

import cron from "node-cron";
import { postTweet } from "./twitter.js";
import { getRandomTweet } from "./tweets.js";

/**
 * Schedule configuration for Asia/Kolkata timezone
 * 8 tweets per day optimized for maximum engagement
 */
const SCHEDULE = [
  { time: "0 8 * * *", label: "08:00 AM" }, // Morning engagement
  { time: "30 10 * * *", label: "10:30 AM" }, // Mid-morning
  { time: "0 12 * * *", label: "12:00 PM" }, // Lunch time
  { time: "30 14 * * *", label: "02:30 PM" }, // Afternoon
  { time: "0 16 * * *", label: "04:00 PM" }, // Late afternoon
  { time: "21 12 * * *", label: "12:21 PM" }, // TEST TIME - Can be removed after testing
  { time: "30 18 * * *", label: "06:30 PM" }, // Evening
  { time: "0 20 * * *", label: "08:00 PM" }, // Prime time
  { time: "30 21 * * *", label: "09:30 PM" }, // Night engagement
];

const TIMEZONE = "Asia/Kolkata";

/**
 * Get random delay between 1-5 minutes in milliseconds
 * @returns {number} Random delay in ms
 */
function getRandomDelay() {
  const minDelay = 1 * 60 * 1000; // 1 minute
  const maxDelay = 5 * 60 * 1000; // 5 minutes
  return Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;
}

/**
 * Post a tweet with random delay
 */
async function scheduledTweetPost() {
  const delay = getRandomDelay();
  const delayMinutes = Math.round(delay / 1000 / 60);

  console.log(
    `[INFO] Cron job triggered. Waiting ${delayMinutes} minute(s) before posting...`,
  );

  setTimeout(async () => {
    try {
      const tweetText = await getRandomTweet();
      await postTweet(tweetText);
    } catch (error) {
      console.error("[ERROR] Scheduled tweet failed:", error.message);
    }
  }, delay);
}

/**
 * Initialize and start all cron jobs
 */
export function startScheduler() {
  console.log("\n[INFO] ═══════════════════════════════════════════════════");
  console.log("[INFO] Starting Tweet Scheduler");
  console.log("[INFO] ═══════════════════════════════════════════════════");
  console.log(`[INFO] Timezone: ${TIMEZONE}`);
  console.log("[INFO] Posting Schedule:");

  SCHEDULE.forEach(({ time, label }) => {
    console.log(`[INFO]   • ${label} (${time})`);

    // Schedule the cron job
    cron.schedule(time, scheduledTweetPost, {
      scheduled: true,
      timezone: TIMEZONE,
    });
  });

  console.log("[INFO] Random delay: 1-5 minutes before each post");
  console.log("[INFO] ═══════════════════════════════════════════════════");
  console.log("[SUCCESS] Scheduler started successfully!\n");
}
