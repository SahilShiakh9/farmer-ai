# 📧 Email Verification Guide (Development Mode)

## Current Status
✅ Backend running on `http://localhost:8000`  
✅ Frontend running on `http://localhost:5173` (or 5174)  
✅ Test mode enabled (USE_TEST_EMAIL=true)  

---

## 🚀 Step-by-Step: Signup & Email Verification

### Step 1️⃣ - Open Signup Page
Go to: **http://localhost:5173/signup**

### Step 2️⃣ - Fill in the Form
Enter your details:
- **Full Name**: `Test User` (or any name)
- **Email**: `testuser@example.com` (use any email)
- **Password**: `Test@1234` (at least 4 characters)
- Click **Signup** button

### Step 3️⃣ - You'll See This Page
```
✅ Check Your Email
We've sent you a verification link to your email address. 
Please check your inbox and click the verification link to complete your registration.

🧪 Development Mode
If you're in test mode (development), check your server console/terminal 
for the verification link and token.

Look for: "EMAIL VERIFICATION TEST MODE"
```

### Step 4️⃣ - Check Backend Terminal
Look at your **backend terminal** (where you see "Server is listening at port 8000")

You should see output like this:

```
========== EMAIL VERIFICATION TEST MODE ==========
Email: testuser@example.com
Verification Link: http://localhost:5173/verify/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
================================================
```

### Step 5️⃣ - Copy the Verification Link
Copy the entire URL that starts with `http://localhost:5173/verify/`

Example:
```
http://localhost:5173/verify/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Step 6️⃣ - Paste in Browser
1. Click on your browser address bar
2. Paste the verification link
3. Press Enter

### Step 7️⃣ - Success! ✅
You should see:
```
✅ Email Verified Successfully
```

Then automatically redirect to login page after 2 seconds

### Step 8️⃣ - Login
Use your credentials:
- **Email**: `testuser@example.com`
- **Password**: `Test@1234`
- Click **Login**

You should now be logged in and see the home page!

---

## 🔍 Troubleshooting

### Problem: Don't see "EMAIL VERIFICATION TEST MODE" in terminal
**Solution:**
1. Make sure you can see the backend terminal output
2. The message appears immediately after clicking Signup
3. Scroll up in the terminal if the message is out of view
4. Check the terminal tab labeled "Backend" or where you started `node server.js`

### Problem: Verification link doesn't work
**Solution:**
1. Make sure you copied the entire link including the token
2. Frontend must be running (should be on 5173 or 5174)
3. Check that the URL starts with `http://localhost:5173/verify/`
4. If using 5174 instead, update the link to use that port

### Problem: Still can't login after verification
**Solution:**
1. Make sure email is verified (✅ should appear)
2. Use exact same email and password from signup
3. Wait 2 seconds for redirect to login page
4. Check browser console (F12) for any errors

### Problem: Getting "Invalid or Expired Token"
**Solution:**
1. Token expires after 10 minutes
2. Go back to signup and try again
3. Copy and verify immediately (within 10 minutes)

---

## 🎯 Quick Reference

| Step | What to Do | Where to Look |
|------|-----------|---------------|
| 1 | Go to signup | Browser: http://localhost:5173/signup |
| 2 | Fill form & click Signup | Browser form |
| 3 | See "Check Your Email" page | Browser: verification page |
| 4 | Wait for token to appear | Terminal: Backend console output |
| 5 | Copy verification link | Terminal: Look for "Verification Link:" line |
| 6 | Paste in browser & press Enter | Browser address bar |
| 7 | See success message | Browser: redirects to login |
| 8 | Login with credentials | Browser: login form |

---

## 📱 Terminal Output Example

Here's exactly what you're looking for in the backend terminal:

```
========== EMAIL VERIFICATION TEST MODE ==========
Email: testuser@example.com
Verification Link: http://localhost:5173/verify/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1ZGQzNDU2Nzg5MGFiYzEyMzQ1Njc4OSIsImlhdCI6MTcwODAxMjM0NSwiZXhwIjoxNzA4MDEyOTQ1fQ.aPq3mNjK4vW8xYzAbCdEfGhIjKlMnOpQrStUvWxYz1A
Token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1ZGQzNDU2Nzg5MGFiYzEyMzQ1Njc4OSIsImlhdCI6MTcwODAxMjM0NSwiZXhwIjoxNzA4MDEyOTQ1fQ.aPq3mNjK4vW8xYzAbCdEfGhIjKlMnOpQrStUvWxYz1A
================================================
```

👆 Copy everything after `Verification Link: ` (the URL that starts with http://)

---

## ✨ What Happens at Each Stage

### After Signup Click:
1. ✅ User account created in database
2. ✅ Verification token generated (valid for 10 minutes)
3. ✅ In test mode: Token printed to backend terminal
4. ✅ In real mode: Email would be sent

### After Email Verification:
1. ✅ Account marked as verified
2. ✅ Token invalidated
3. ✅ Can now login

### After Login:
1. ✅ Access token generated
2. ✅ User data stored in browser (localStorage)
3. ✅ Redirected to home page
4. ✅ Navbar shows user profile

---

## 🔗 Important URLs

| Page | URL |
|------|-----|
| Signup | http://localhost:5173/signup |
| Verify Email | http://localhost:5173/verify/TOKEN |
| Login | http://localhost:5173/login |
| Home (protected) | http://localhost:5173/ |
| Forgot Password | http://localhost:5173/forgot-password |

---

## 💡 Pro Tips

1. **Batch Testing**: Create 3-4 test accounts to verify the flow works
2. **Check Console Logs**: Browser (F12) shows helpful error messages
3. **Terminal Window**: Keep backend terminal visible while testing
4. **Copy Carefully**: The token is long - select the entire URL
5. **Clear Browser**: If tests fail, clear localStorage and try again

---

## ✅ Success Checklist

- [ ] Backend running (http://localhost:8000)
- [ ] Frontend running (http://localhost:5173)
- [ ] Opened signup page
- [ ] Filled form and clicked Signup
- [ ] Saw "Check Your Email" page
- [ ] Found "EMAIL VERIFICATION TEST MODE" in backend terminal
- [ ] Copied verification link
- [ ] Pasted link in browser
- [ ] Saw success message  
- [ ] Redirected to login page
- [ ] Logged in successfully
- [ ] Now on home page!

---

**You're all set! Follow the steps above and you'll have a working email verification flow.** 🎉

Last Updated: February 9, 2026
