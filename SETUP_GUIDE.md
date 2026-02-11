# MERN Auth System - Setup Guide

## Current Status
✅ Backend running on `http://localhost:8000`  
✅ Frontend running on `http://localhost:5174`  
✅ MongoDB connected  

---

## � Email Verification - Setup Real Email Sending

The system now sends **REAL emails** to users by default. Follow these steps to enable email verification:

### ✅ Step 1: Enable 2-Factor Authentication on Gmail
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Scroll down to **How you sign in to Google**
3. Click on **2-Step Verification**
4. Follow the prompts to enable it

### ✅ Step 2: Create Gmail App Password
1. Go to [App Passwords](https://myaccount.google.com/apppasswords)
2. Select **Mail** and **Windows Computer** (or your device)
3. Click **Generate**
4. Copy the 16-character password

### ✅ Step 3: Update Your .env File
Replace these values with your Gmail:
```env
MAIL_USER=your-actual-email@gmail.com
MAIL_PASS=your-16-character-app-password
USE_TEST_EMAIL=false
```

**Example:**
```env
MAIL_USER=john.doe@gmail.com
MAIL_PASS=abcd efgh ijkl mnop
USE_TEST_EMAIL=false
```

### ✅ Step 4: Restart Backend Server
```bash
# Stop the server (Ctrl+C)
# Start it again
npm run dev
```

### ✅ Step 5: Test Email Verification
1. Go to `http://localhost:5174/signup`
2. Register with your **real email address**
3. Check your **inbox** for the verification email
4. Click the verification link in the email
5. You'll be verified and can login

---

### 🆘 Troubleshooting Email Issues

**"Email credentials not configured" error:**
- Check that `MAIL_USER` and `MAIL_PASS` are NOT placeholder values
- Make sure `USE_TEST_EMAIL=false` in `.env`

**Gmail rejects the password:**
- Use App Password (16 characters), NOT your regular Gmail password
- If you don't see App Passwords option, enable 2FA first
- Spaces in the 16-character password are normal

**Email not arriving:**
- Check spam/junk folder
- Wait 1-2 minutes (sometimes takes time)
- Check backend console for error messages
- Verify email address is spelled correctly

**Testing with Mailtrap (Free Alternative):**
If you don't want to use Gmail:
1. Sign up at [Mailtrap.io](https://mailtrap.io/) (free tier available)
2. Create a testing inbox
3. Get SMTP credentials from Mailtrap
4. Update `.env`:
```env
MAIL_USER=your-mailtrap-username
MAIL_PASS=your-mailtrap-password
USE_TEST_EMAIL=false
```
5. In `verifyMail.js` and `sendOtpMail.js`, change:
```javascript
service: 'gmail',  // Change this to Mailtrap's SMTP host
```

---
The redirect URI error occurs because Google hasn't registered your localhost URI.

**To fix, add this redirect URI in Google Cloud Console:**
```
http://localhost:8000/auth/google/callback
```

**Steps:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project
3. Go to **APIs & Services** → **Credentials**
4. Click on your OAuth 2.0 Client ID (the Web application one)
5. Under **Authorized redirect URIs**, add:
   ```
   http://localhost:8000/auth/google/callback
   http://localhost:5174  (for origin)
   ```
6. Click **Save**

---

## 🔑 Environment Variables Reference

```env
# Server Configuration
PORT=8000
BACKEND_URL=http://localhost:8000
CLIENT_URL=http://localhost:5174

# Database
MONGO_URI=your-mongodb-connection-string

# JWT Secret
SECRET_KEY=your-secret-key

# Email Verification (Gmail SMTP - REQUIRED for production)
MAIL_USER=your-actual-email@gmail.com    # Your Gmail address
MAIL_PASS=your-16-character-app-password  # Gmail App Password (not your regular password)
USE_TEST_EMAIL=false                      # Set to false to send real emails (DEFAULT)

# Google OAuth
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret
```

---

## 🧪 Testing the Full Flow

### 1. Signup
- Go to `http://localhost:5174/signup`
- Fill in username, email (use a real email you can access), password
- Email verification will be SENT to your inbox

### 2. Email Verification
- Check your **inbox** for "Email Verification" email from your app
- Click the verification link in the email
- You'll be redirected to login page

### 3. Login
- Use the email and password from signup
- You can now login successfully (must be verified first)
- Redirects to home with success message

### 4. Forgot Password
- Click "Forgot your password?" on login page
- Enter your email
- Check your inbox for OTP email
- Enter OTP and set new password

### 5. Google Login
- Click "Login with Google" button
- Complete Google authentication
- Automatic login and redirect to home

---

## 🛠️ Common Issues & Solutions

### Issue: "Email credentials not configured" error
**Solution:** 
- Your `.env` file has placeholder values for `MAIL_USER` and `MAIL_PASS`
- Get a real Gmail App Password (see Email Verification section above)
- Update both values in `.env`
- Restart the backend server

### Issue: Email not arriving in inbox
**Solution:**
- Check your **spam/junk** folder
- Wait 1-2 minutes (SMTP delivery can take a moment)
- Check backend console for error messages
- Verify the email address is spelled correctly
- Make sure you're using a real Gmail App Password, not your regular password

### Issue: "Invalid credentials" or "535 authentication failed"
**Solution:**
- You're using your regular Gmail password instead of App Password
- Go to [Google Account](https://myaccount.google.com/apppasswords) to generate App Password
- Use the 16-character App Password in `MAIL_PASS`
- Don't include spaces when copying the password

---

## 📝 Quick Commands

```bash
# Start backend
cd backend && node server.js

# Start frontend
cd frontend && npm run dev

# Stop servers
# Press Ctrl+C in terminal

# View backend logs
# Check the terminal where server is running
```

---

## ✨ Features

✅ User Registration with Email Verification  
✅ Login with Email & Password  
✅ Login with Google OAuth  
✅ Forgot Password with OTP  
✅ Change Password  
✅ Logout  
✅ Protected Routes  
✅ User Context (store logged-in user)  

---

## 📞 Support

For more help:
- Check console logs (Ctrl+Shift+J in browser, or backend terminal)
- Verify all environment variables are set
- Ensure both frontend and backend are running
- Check that MongoDB is accessible

---

**Last Updated:** February 8, 2026  
**Status:** Ready for Development
