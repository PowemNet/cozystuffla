# 🧪 Phase 6 Testing Guide - Order Management

## 🚀 Quick Test (2 minutes)

### Prerequisites
- ✅ Completed at least one purchase in Phase 5
- ✅ Logged in user

---

### Test 1: Access Order History

**From Navbar:**
1. Look at navbar (when logged in)
2. Click **"Orders"** link
3. Should go to `/orders` page

**From Account Page:**
1. Go to `/account`
2. Click **"View Orders"** button
3. Should go to `/orders` page

---

### Test 2: View Your Orders

On the `/orders` page, you should see:

✅ **Order Cards** showing:
- Order ID (e.g., `abc123xyz`)
- Order date (e.g., "October 19, 2025")
- Status badge: **Processing** (blue)
- All products you ordered
- Product images
- Quantities (e.g., "Qty: 2 × $24.99")
- Shipping address
- Total amount in large amber text

---

### Test 3: Make Another Purchase

To see multiple orders:

1. Go to `/products`
2. Add different items to cart
3. Checkout and complete payment
4. Go to `/orders`
5. **Expected:** See both orders, newest at top

---

### Test 4: Protected Route

1. Sign out
2. Try to access: http://localhost:3000/orders
3. **Expected:** Redirect to login page

---

### Test 5: Mobile View

1. Resize browser to mobile width
2. Go to `/orders`
3. Order cards should stack properly
4. All information should be readable

---

## ✅ Success Criteria

Phase 6 is working if:
- ✅ Can access `/orders` when logged in
- ✅ See all past orders
- ✅ Orders show complete information
- ✅ Status badges display correctly
- ✅ Newest orders appear first
- ✅ Shipping addresses visible
- ✅ Totals are correct
- ✅ Protected route redirects when not logged in
- ✅ "Orders" link appears in navbar (when logged in)
- ✅ Mobile responsive

---

## 🐛 Troubleshooting

### No orders showing
**Check:**
1. Did you complete a purchase in Phase 5?
2. Check Firestore Console > Orders collection
3. Are you logged in as the same user who made the purchase?

### Can't access /orders page
**Fix:** Make sure you're logged in. Should redirect to login automatically.

### Orders in Firestore but not on page
**Fix:**
1. Check Firestore security rules include orders collection
2. Verify `userId` in order matches your user ID
3. Check browser console for permission errors

---

## 🎯 Ready for Final Phase?

Once everything works, reply:

**"Phase 6 tested ✅"**

Then we'll complete **Phase 7: Deployment**! 🚀

### What's in Phase 7?
- Firebase Hosting setup
- Production build
- Deploy to live server
- Connect your custom domain (cozycraftla.com)
- Switch from test to live Stripe
- Go live to the world! 🌎

---

**You're one phase away from launch!** 🎊

