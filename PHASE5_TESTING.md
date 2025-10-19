# 🧪 Phase 5 Testing Guide - Stripe Checkout

## ⚠️ Prerequisites

Before testing, make sure:
1. ✅ Stripe API keys in `.env.local` (from your Stripe dashboard)
2. ✅ Firestore security rules updated (see below)
3. ✅ Products in database
4. ✅ Logged in user
5. ✅ Items in cart

---

## 🔒 Update Firestore Security Rules (1 minute)

**IMPORTANT:** You need to update the rules to allow order creation!

1. Go to: https://console.firebase.google.com/project/cozystuffla/firestore/rules
2. Update the rules to include this for orders:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    
    // Products collection
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Orders collection - NEW/UPDATED
    match /orders/{orderId} {
      allow read: if request.auth != null && 
                    resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && 
                       request.resource.data.userId == request.auth.uid;
      allow update, delete: if false;
    }
  }
}
```

3. Click **Publish**

---

## 🚀 Quick Test (5 minutes)

### Step 1: Prepare for Checkout

```bash
# Start dev server
cd /Users/power/code/ecommerce/cozystuffla
npm run dev
```

1. **Make sure you're logged in**
2. **Add 2-3 products to cart**
3. **Go to cart** and verify items are there
4. **Click "Proceed to Checkout"**

---

### Step 2: Fill Shipping Information

Fill in the form with test data:
```
Name: John Doe
Email: john@test.com
Street: 123 Main St
City: Los Angeles
State: CA
ZIP: 90210
Country: US
```

---

### Step 3: Test Payment with Stripe

#### Option A: Credit Card (Most Common)

Enter Stripe test card:
```
Card Number: 4242 4242 4242 4242
Expiry: 12/34
CVC: 123
ZIP: 90210
```

Click **"Pay $XX.XX"**

**Expected:**
- ✅ Button shows "Processing Payment..."
- ✅ After 2-3 seconds, redirects to success page
- ✅ Success page shows order ID
- ✅ Cart is empty

---

#### Option B: Apple Pay (Safari on Mac only)

If you see an Apple Pay button:
- Click it
- Use Touch ID or Face ID
- Confirm payment

**Expected:** Same as credit card test

---

### Step 4: Verify Order Saved

1. **Check Firestore:**
   - Go to: https://console.firebase.google.com/project/cozystuffla/firestore/data
   - See `orders` collection
   - Find your order document
   - Verify all fields are correct

2. **Check Stripe Dashboard:**
   - Go to: https://dashboard.stripe.com/test/payments
   - See your test payment
   - Status should be "Succeeded"
   - Click to see metadata with order items

3. **Check Cart:**
   - Cart badge should be gone or show 0
   - Go to /cart → should be empty

---

## ✅ Full Test Scenarios

### Scenario 1: Complete Purchase Flow (3 min)

1. Browse products
2. Add 2 items to cart
3. Go to cart
4. Update quantities
5. Click "Proceed to Checkout"
6. Fill shipping form
7. Enter test card: `4242 4242 4242 4242`
8. Click "Pay"
9. See success page
10. Verify order in Firestore

---

### Scenario 2: Test Declined Card (1 min)

Use declined test card:
```
Card: 4000 0000 0000 0002
Expiry: 12/34
CVC: 123
```

**Expected:**
- ✅ Error message displays
- ✅ Payment doesn't process
- ✅ Cart still has items
- ✅ Can try again with valid card

---

### Scenario 3: Test 3D Secure (2 min)

Use card that requires authentication:
```
Card: 4000 0025 0000 3155
Expiry: 12/34
CVC: 123
```

**Expected:**
- ✅ Popup for 3D Secure authentication
- ✅ Click "Complete" in popup
- ✅ Payment processes
- ✅ Order completes

---

### Scenario 4: Protected Checkout (30 sec)

1. Sign out
2. Try to access: http://localhost:3000/checkout
3. **Expected:** Redirect to login page

---

### Scenario 5: Empty Cart Protection (30 sec)

1. Make sure cart is empty
2. Try to access: http://localhost:3000/checkout
3. **Expected:** Redirect to cart page

---

## 🎯 Success Criteria

Phase 5 is working if:
- ✅ Can access checkout (when logged in with items)
- ✅ Shipping form displays and can be filled
- ✅ Stripe payment element loads
- ✅ Can pay with test credit card
- ✅ Payment processes successfully
- ✅ Redirects to success page
- ✅ Order saved to Firestore
- ✅ Payment appears in Stripe dashboard
- ✅ Cart clears after payment
- ✅ Protected routes work
- ✅ Error messages display for failed payments

---

## 💳 Stripe Test Cards Reference

### Successful Payments
| Card Number | Description |
|------------|-------------|
| `4242 4242 4242 4242` | Visa - Always succeeds |
| `5555 5555 5555 4444` | Mastercard - Always succeeds |
| `3782 822463 10005` | American Express |

### Cards Requiring 3D Secure
| Card Number | Description |
|------------|-------------|
| `4000 0025 0000 3155` | Requires authentication |
| `4000 0027 6000 3184` | Requires authentication |

### Declined Cards
| Card Number | Reason |
|------------|--------|
| `4000 0000 0000 0002` | Generic decline |
| `4000 0000 0000 9995` | Insufficient funds |
| `4000 0000 0000 9987` | Lost card |
| `4000 0000 0000 9979` | Stolen card |

Full list: https://stripe.com/docs/testing#cards

---

## 🐛 Troubleshooting

### Error: "Unable to load payment element"
**Fix:**
1. Check `.env.local` has `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
2. Verify it's a test key starting with `pk_test_`
3. Restart dev server

### Error: "Payment failed"
**Fix:**
- Make sure you're using a test card from the list above
- Check Stripe dashboard for error details
- Verify Stripe is in Test mode

### Orders not saving to Firestore
**Fix:**
1. Update Firestore security rules (see above)
2. Make sure you're logged in
3. Check browser console for errors

### Apple Pay not showing
**Normal if:**
- Not using Safari
- Not on Mac/iOS
- No card in Apple Wallet

### Error: "Missing payment method"
**Fix:** Fill in all required payment fields

---

## 🎯 Ready to Proceed?

Once everything works, reply:

**"Phase 5 tested ✅"**

Then we'll build **Phase 6: Order Management**!

### What's Next in Phase 6?
- Order history page
- View all past orders
- Order details
- Order status display
- Beautiful order cards

---

**You're almost done!** Just 2 phases left! 🚀

