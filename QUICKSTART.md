# 🚀 Quick Start - Get Running in 5 Minutes

## Step 1: Get Firebase Credentials (2 minutes)

1. Go to: https://console.firebase.google.com/project/cozystuffla/settings/general
2. Scroll to "Your apps" section
3. Click on your web app (or create one if none exists)
4. Copy the config values

## Step 2: Get Stripe Keys (1 minute)

1. Go to: https://dashboard.stripe.com/test/apikeys
2. Copy **Publishable key** (pk_test_...)
3. Reveal and copy **Secret key** (sk_test_...)

## Step 3: Create .env.local (1 minute)

In the project root, create `.env.local`:

```bash
cd /Users/power/code/ecommerce/cozystuffla
cp env.example .env.local
```

Edit `.env.local` and paste your values:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=cozystuffla.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=cozystuffla
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=cozystuffla.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123...
NEXT_PUBLIC_FIREBASE_APP_ID=1:123...

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

## Step 4: Start the Server (1 minute)

```bash
npm run dev
```

Open: http://localhost:3000

## ✅ That's It!

Your ecommerce site is running!

### What to Test:
- Navigate between pages
- Try mobile view (resize browser)
- Check all links work
- Open mobile menu

### Need Help?
- **Detailed instructions:** See `SETUP.md`
- **Firebase setup:** See `FIREBASE_SETUP.md`
- **Stripe setup:** See `STRIPE_SETUP.md`
- **Full summary:** See `PHASE1_SUMMARY.md`

---

**Ready?** Reply with "Phase 1 tested ✅" to move to Phase 2!

