# 🚀 Quick Start Guide

## How to Run the Bot

### Prerequisites

1. ✅ Node.js installed
2. ✅ All dependencies installed (`npm install`)
3. ✅ `.env` file configured with:
   - Twitter API credentials (API_KEY, API_SECRET, ACCESS_TOKEN, ACCESS_TOKEN_SECRET)
   - Gemini API key (GEMINI_API_KEY)
   - Optional: Telegram credentials (TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID)

### Step 1: Test Gemini Integration (Recommended)

Before running the full bot, test if Gemini is working:

```bash
npm run test:gemini
```

This will generate sample tweets to verify everything is working.

### Step 2: Start the Bot

Run the bot in the terminal:

```bash
npm start
```

Or:

```bash
node src/index.js
```

### Step 3: Verify It's Running

You should see:

- ✅ Environment variables checked
- ✅ Twitter credentials verified
- ✅ Scheduler started with all time slots
- ✅ Express server running on port 8080

You can also check the health endpoint:

```
http://localhost:8080/health
```

### Step 4: Wait for Scheduled Tweets

The bot will automatically post tweets at the scheduled times. You'll see logs like:

```
[INFO] Cron job triggered. Waiting X minute(s) before posting...
[INFO] Generating tweet using Gemini AI...
[SUCCESS] Tweet posted successfully!
```

## 🧪 Testing

### Test Time Added

- **04:22 PM** - Added as a test time slot (you can remove this after testing)

### Quick Test (Manual)

If you want to test immediately without waiting for the schedule, you can create a simple test script or modify the code temporarily.

## 🛑 Stopping the Bot

Press `Ctrl + C` in the terminal to stop the bot gracefully.

## 📝 Important Notes

1. **Time Zone**: All times are in **Asia/Kolkata (IST)** timezone
2. **Random Delay**: Each tweet has a 1-5 minute random delay before posting
3. **8 Tweets Per Day**: The bot posts 8 tweets daily at scheduled times
4. **No Duplicates**: The bot prevents posting the same tweet consecutively
5. **Error Handling**: The bot won't crash on API failures - it logs errors and continues

## 🐛 Troubleshooting

### Bot won't start

- Check if all environment variables are set in `.env`
- Verify your API keys are correct
- Make sure port 8080 is available (or change PORT in .env)

### Tweets not posting

- Check the console logs for error messages
- Verify Twitter API credentials are valid
- Check Gemini API key is working (run `npm run test:gemini`)
- Ensure you're in the correct timezone (Asia/Kolkata)

### Gemini errors

- Run `npm run test:gemini` to test the API key
- Check if your API key has proper permissions
- Verify internet connection
