# 💳 Stripe Setup Instructions

## Step-by-Step Guide to Get Your Stripe Credentials

### 1. Access Stripe Dashboard

From the screenshot you shared, you already have access to: https://dashboard.stripe.com/

### 2. Switch to Test Mode

**IMPORTANT:** Make sure you're in **Test Mode** (not Live Mode)

- Look at the top-right corner of the Stripe dashboard
- You should see a toggle switch
- Make sure it says **"Test mode"** with a colored indicator
- All test keys start with `pk_test_` or `sk_test_`

### 3. Get API Keys

1. From the Stripe Dashboard, click **Developers** in the top navigation
2. Click **API keys** in the left sidebar
3. You'll see two keys:

   **Publishable key** (Public - safe to expose)
   ```
   pk_test_51SijqBAigF4pqp9pfe4st/dashboard
   ```
   This goes in: `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`

   **Secret key** (Private - keep secure!)
   ```
   sk_test_...
   ```
   Click "Reveal test key" to see it
   This goes in: `STRIPE_SECRET_KEY`

### 4. Copy to .env.local

Add these to your `.env.local` file:

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_actual_key_here
STRIPE_SECRET_KEY=sk_test_your_actual_key_here
```

## 🧪 Test Cards for Phase 5

When we implement checkout, you can use these test cards:

### Successful Payment
```
Card: 4242 4242 4242 4242
Expiry: Any future date (e.g., 12/34)
CVC: Any 3 digits (e.g., 123)
ZIP: Any 5 digits (e.g., 90210)
```

### Declined Card
```
Card: 4000 0000 0000 0002
```

### Requires Authentication (3D Secure)
```
Card: 4000 0025 0000 3155
```

### Apple Pay Testing

Apple Pay will work automatically in Safari on Mac/iOS when:
- You're on a domain (localhost works!)
- You have a card saved in Apple Wallet
- Stripe is properly configured

## 📊 Viewing Test Payments

After completing a test purchase:
1. Go to Stripe Dashboard
2. Click **Payments** in the left sidebar
3. You'll see all test transactions
4. Click any payment to see details

## 🔐 Security Notes

- **Never commit** `STRIPE_SECRET_KEY` to git
- The `.env.local` file is already in `.gitignore`
- Test keys are safe for development
- We'll switch to Live keys only when you're ready to accept real payments

## 🎯 What You Need Right Now

For Phase 1, you just need:
```
✅ NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY (pk_test_...)
✅ STRIPE_SECRET_KEY (sk_test_...)
```

That's it! We'll integrate the payment flow in Phase 5.

