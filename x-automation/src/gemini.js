/**
 * Gemini AI Integration
 * Generates personal development and self-improvement tweets using Google Gemini API
 */

import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Initialize Gemini AI
let genAI = null;
if (GEMINI_API_KEY) {
  genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
}

/**
 * Generate a personal development/self-improvement tweet using Gemini
 * @returns {Promise<string>} Generated tweet text
 */
export async function generateTechTweet() {
  if (!GEMINI_API_KEY || !genAI) {
    throw new Error(
      "GEMINI_API_KEY not found in environment variables. Please add it to your .env file.",
    );
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `Generate a single engaging, motivational tweet about personal development and self-improvement. Focus on one of these specific themes:

THEMES:
- Mindset & Mental Strength (e.g., "Progress over approval", "Calm minds win long term")
- Discipline & Consistency (e.g., "Small daily wins compound into massive success")
- Mental Health & Self-Care (e.g., "Heal before you hustle", "Protect your mental space")
- Personal Growth & Self-Respect (e.g., "Choosing yourself over temporary comfort is the most underrated form of self-respect")
- Resilience & Overcoming Challenges (e.g., "Your setback is setting you up for a comeback")
- Self-Awareness & Emotional Intelligence (e.g., "Understanding yourself is the first step to changing yourself")
- Boundaries & Saying No (e.g., "Saying no to others is saying yes to yourself")
- Focus & Clarity (e.g., "Clear mind, clear goals, clear results")
- Authenticity & Self-Acceptance (e.g., "Be yourself, everyone else is taken")

Requirements:
- Maximum 280 characters (Twitter limit)
- Should be short, powerful, and motivational
- Pick ONE theme from the list above and create an inspiring one-liner
- Should feel authentic, relatable, and empowering
- Can include relevant hashtags (1-2 max, like #SelfGrowth #Mindset)
- Make it original and shareable

Return ONLY the tweet text, nothing else. No explanations, no quotes, just the tweet content.`;

    console.log("[INFO] Generating tweet using Gemini AI...");

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let tweetText = response.text().trim();

    // Clean up the response (remove quotes if wrapped, remove extra whitespace)
    tweetText = tweetText.replace(/^["']|["']$/g, "").trim();

    // Ensure it's within Twitter's 280 character limit
    if (tweetText.length > 280) {
      tweetText = tweetText.substring(0, 277) + "...";
    }

    console.log("[SUCCESS] Tweet generated successfully!");
    return tweetText;
  } catch (error) {
    console.error(
      "[ERROR] Failed to generate tweet with Gemini:",
      error.message,
    );
    throw error;
  }
}

/**
 * Generate multiple personal development tweets at once (for caching/pre-generating)
 * @param {number} count - Number of tweets to generate
 * @returns {Promise<string[]>} Array of generated tweets
 */
export async function generateMultipleTechTweets(count = 5) {
  if (!GEMINI_API_KEY || !genAI) {
    throw new Error(
      "GEMINI_API_KEY not found in environment variables. Please add it to your .env file.",
    );
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `Generate ${count} engaging, motivational tweets about personal development and self-improvement. Each tweet should focus on one of these specific themes:

THEMES:
- Mindset & Mental Strength (e.g., "Progress over approval", "Calm minds win long term")
- Discipline & Consistency (e.g., "Small daily wins compound into massive success")
- Mental Health & Self-Care (e.g., "Heal before you hustle", "Protect your mental space")
- Personal Growth & Self-Respect (e.g., "Choosing yourself over temporary comfort is the most underrated form of self-respect")
- Resilience & Overcoming Challenges (e.g., "Your setback is setting you up for a comeback")
- Self-Awareness & Emotional Intelligence (e.g., "Understanding yourself is the first step to changing yourself")
- Boundaries & Saying No (e.g., "Saying no to others is saying yes to yourself")
- Focus & Clarity (e.g., "Clear mind, clear goals, clear results")
- Authenticity & Self-Acceptance (e.g., "Be yourself, everyone else is taken")

Requirements for each tweet:
- Maximum 280 characters (Twitter limit)
- Should be short, powerful, and motivational
- Each tweet should focus on a DIFFERENT theme from the list above
- Should feel authentic, relatable, and empowering
- Can include relevant hashtags (1-2 max per tweet, like #SelfGrowth #Mindset)
- Make each tweet unique, original, and shareable

Return each tweet on a new line. Number them 1-${count}. No explanations, no quotes around tweets, just the tweet content, one per line.`;

    console.log(`[INFO] Generating ${count} tweets using Gemini AI...`);

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text().trim();

    // Parse the tweets (split by newlines and clean up)
    let tweets = text
      .split("\n")
      .map((line) => {
        // Remove numbering (1., 2., etc.)
        return line.replace(/^\d+[\.\)]\s*/, "").trim();
      })
      .filter((line) => line.length > 0 && line.length <= 280);

    // Clean up quotes
    tweets = tweets.map((tweet) => tweet.replace(/^["']|["']$/g, "").trim());

    console.log(`[SUCCESS] Generated ${tweets.length} tweets successfully!`);
    return tweets;
  } catch (error) {
    console.error(
      "[ERROR] Failed to generate tweets with Gemini:",
      error.message,
    );
    throw error;
  }
}
