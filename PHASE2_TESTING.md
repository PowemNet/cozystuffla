# 🧪 Phase 2 Testing Guide - Quick Start

## ⚠️ IMPORTANT: Firebase Setup Required

Before testing authentication, you **MUST** enable authentication in Firebase Console:

### Step 1: Enable Authentication Methods (2 minutes)

1. Go to: https://console.firebase.google.com/project/cozystuffla/authentication/providers
2. Click **Get Started** (if first time)
3. Go to **Sign-in method** tab

#### Enable Email/Password:
- Click **Email/Password**
- Toggle **Enable** to ON
- Click **Save**

#### Enable Google:
- Click **Google**
- Toggle **Enable** to ON
- Enter your support email (e.g., your email address)
- Click **Save**

### Step 2: Verify Your .env.local

Make sure `/Users/power/code/ecommerce/cozystuffla/.env.local` has all Firebase credentials filled in.

---

## 🚀 Start Testing (5 minutes)

### 1. Start Dev Server

```bash
cd /Users/power/code/ecommerce/cozystuffla
npm run dev
```

Open: http://localhost:3000

---

## ✅ Test Scenarios

### Scenario 1: Create Account with Email (2 min)

1. Click **"Sign In"** button in navbar
2. Click **"Sign up"** link at bottom
3. Fill in:
   - Full Name: `John Doe`
   - Email: `your-test-email@example.com`
   - Password: `password123`
   - Confirm Password: `password123`
4. Click **"Create Account"**

**Expected:** 
- ✅ Redirect to `/account`
- ✅ See your name in navbar
- ✅ Profile page shows your info

---

### Scenario 2: Sign Out & Sign Back In (1 min)

1. Click **logout icon** (🚪) in navbar
2. **Expected:** Redirect to homepage, navbar shows "Sign In"
3. Click **"Sign In"** button
4. Enter email and password
5. Click **"Sign In"**

**Expected:**
- ✅ Redirect to `/account`
- ✅ See your profile info

---

### Scenario 3: Google Sign-In (1 min)

1. Sign out if logged in
2. Go to `/login`
3. Click **"Continue with Google"**
4. Select your Google account in popup
5. Click **Allow**

**Expected:**
- ✅ Redirect to `/account`
- ✅ Profile shows "Google" as sign-in method
- ✅ Display name from Google account

---

### Scenario 4: Protected Route (30 sec)

1. Sign out
2. Try to access: http://localhost:3000/account

**Expected:**
- ✅ Auto-redirect to `/login`

---

### Scenario 5: Session Persistence (30 sec)

1. Sign in
2. Refresh page (`Cmd+R` or `F5`)

**Expected:**
- ✅ Still signed in
- ✅ Navbar still shows your name

---

### Scenario 6: Error Handling (1 min)

Try these to see error messages:

#### Wrong Password:
1. Go to `/login`
2. Enter correct email but wrong password
3. **Expected:** "Invalid email or password"

#### Duplicate Email:
1. Sign out
2. Go to `/signup`
3. Try to create account with email that already exists
4. **Expected:** "An account with this email already exists"

#### Weak Password:
1. Go to `/signup`
2. Enter password: `12345` (less than 6 chars)
3. **Expected:** "Password is too weak"

#### Mismatched Passwords:
1. Go to `/signup`
2. Enter different passwords in Password and Confirm Password
3. **Expected:** "Passwords do not match"

---

## 🎉 Success Criteria

Phase 2 is working if:
- ✅ Can create account with email
- ✅ Can sign in with email
- ✅ Can sign in with Google
- ✅ Can sign out
- ✅ Profile page shows user info
- ✅ Protected routes redirect to login
- ✅ Session persists across page refreshes
- ✅ Error messages display correctly
- ✅ Mobile view works (resize browser)

---

## 🐛 Common Issues & Fixes

### Issue: "Firebase: Error (auth/operation-not-allowed)"
**Fix:** Email/Password or Google auth not enabled in Firebase Console. Follow Step 1 above.

### Issue: Google popup doesn't open
**Fix:** Check for popup blockers in browser. Allow popups for localhost.

### Issue: "Firebase config is missing"
**Fix:** 
1. Check `.env.local` exists and has all values
2. Restart dev server: `Ctrl+C` then `npm run dev`

### Issue: Can't see .env.local file
**Fix:** It's a hidden file. In terminal:
```bash
cd /Users/power/code/ecommerce/cozystuffla
ls -la | grep env
```

---

## 📸 Visual Checklist

### When Logged Out:
- [ ] Navbar shows "Sign In" button

### When Logged In:
- [ ] Navbar shows your name
- [ ] Navbar shows logout icon
- [ ] Can access `/account` page
- [ ] Profile shows name, email, sign-in method

---

## 🎯 Ready to Proceed?

Once everything above works, reply:

**"Phase 2 tested ✅"**

Then we'll move to **Phase 3: Product Catalog**! 🚀

