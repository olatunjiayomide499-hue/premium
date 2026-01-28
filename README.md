# Telegram Payment Backend API

Backend server for handling Telegram Mini App premium payment submissions.

## Features

- âœ… Handles file uploads (payment screenshots)
- âœ… Sends photos with captions to Telegram admin
- âœ… Sends confirmation messages to buyers
- âœ… API Key authentication
- âœ… CORS enabled
- âœ… Error handling
- âœ… Ready for Render deployment

## Prerequisites

- Node.js 14 or higher
- A Telegram Bot Token (get from @BotFather)
- GitHub account (for deployment)

## Deploy to Render - STEP BY STEP

### Step 1: Create GitHub Repository

1. Go to github.com and login
2. Click "New repository"
3. Name it: telegram-payment-backend
4. Click "Create repository"

### Step 2: Upload Files to GitHub

1. Click "uploading an existing file"
2. Upload these 5 files:
   - server.js
   - package.json
   - .gitignore
   - .env.example
   - README.md
3. Click "Commit changes"

### Step 3: Deploy on Render

1. Go to render.com and signup/login
2. Click "New +" â†’ "Web Service"
3. Click "Connect account" and connect your GitHub
4. Select your "telegram-payment-backend" repository
5. Fill in the settings:
   - Name: telegram-payment-backend
   - Environment: Node
   - Build Command: npm install
   - Start Command: npm start
   - Instance Type: Free

6. Click "Advanced" and add Environment Variables:
   - Key: TELEGRAM_BOT_TOKEN
   - Value: [Your bot token from @BotFather]
   
   - Key: API_KEY
   - Value: PREMIUM_KEY

7. Click "Create Web Service"
8. Wait 3-5 minutes for deployment

### Step 4: Get Your Backend URL

After deployment, you'll see your URL like:
https://telegram-payment-backend-xxxx.onrender.com

### Step 5: Update Your HTML Frontend

In your HTML file, find line 367 and 383, change:

FROM:
await fetch("https://back-8gqv.onrender.com/telegram/send", {

TO:
await fetch("https://YOUR-RENDER-URL-HERE.onrender.com/telegram/send", {

## How to Get Telegram Bot Token

1. Open Telegram and search for @BotFather
2. Send /newbot
3. Follow instructions to create a bot
4. Copy the token (looks like: 1234567890:ABCdefGHIjklMNOpqrsTUVwxyz)
5. Use this token in Render environment variables

## Testing Your Backend

After deployment, visit:
https://your-render-url.onrender.com

You should see:
{
  "status": "running",
  "message": "Telegram Payment Backend API is running"
}

## Troubleshooting

**Issue: "Bot token not configured"**
- Go to Render dashboard â†’ your service â†’ Environment
- Make sure TELEGRAM_BOT_TOKEN is set correctly

**Issue: "Unauthorized: Invalid API Key"**
- Make sure API_KEY in Render is set to: PREMIUM_KEY
- Make sure your HTML uses: "X-API-KEY": "PREMIUM_KEY"

**Issue: Backend is slow on first request**
- This is normal for Render free tier
- The service "sleeps" after 15 minutes of inactivity
- First request takes 30-60 seconds to wake up

## Support

If you need help:
- Check Render logs (Dashboard â†’ Logs)
- Make sure all 3 environment variables are set
- Verify your bot token is correct

## File Structure

telegram-payment-backend/
â”œâ”€â”€ server.js          (Main server code)
â”œâ”€â”€ package.json       (Dependencies)
â”œâ”€â”€ .gitignore        (Files to ignore)
â”œâ”€â”€ .env.example      (Example env file)
â””â”€â”€ README.md         (This file)