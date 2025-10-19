# 🧪 Phase 4 Testing Guide - Quick Start

## 🚀 Quick Test (3 minutes)

### 1. Add Items to Cart

**Start the server** (if not running):
```bash
cd /Users/power/code/ecommerce/cozystuffla
npm run dev
```

**Go to:** http://localhost:3000/products

1. Click on any product
2. Change quantity to `2` using the + button
3. Click **"Add to Cart"**
4. Button should turn green: "Added to Cart!"
5. **Check navbar** - cart badge should show `2`

---

### 2. View Cart

**Click the cart icon** in the navbar

**Expected:**
- ✅ See your product with quantity 2
- ✅ Product image displays
- ✅ Price shows correctly
- ✅ Total shows (price × 2)

---

### 3. Modify Cart

**Update Quantity:**
- Click `+` button → quantity increases, total updates
- Click `-` button → quantity decreases, total updates

**Remove Item:**
- Click trash icon (🗑️)
- Item should disappear
- If cart is empty, see "Your Cart is Empty" message

---

### 4. Test Persistence

**Add items** to cart, then:
1. **Refresh page** (F5 or Cmd+R)
   - Items should still be there ✅
2. **Close browser completely**
3. **Reopen and go back** to http://localhost:3000
   - Cart should STILL have your items ✅

---

### 5. Add Multiple Products

1. Add 2-3 different products
2. Go to cart
3. All items should show
4. Try updating quantities
5. Try removing one item

---

### 6. Same Product Twice

1. Add a product to cart
2. Go back to same product
3. Add it again
4. Check cart - should have ONE item with increased quantity (not duplicates)

---

## ✅ Success Criteria

Phase 4 is working if:
- ✅ Can add items from product pages
- ✅ Cart badge shows correct count
- ✅ Cart page displays all items
- ✅ Can update quantities
- ✅ Can remove items
- ✅ Cart persists after page refresh
- ✅ Cart persists after browser restart
- ✅ Totals calculate correctly
- ✅ Mobile responsive

---

## 🐛 Common Issues

### Issue: Cart badge not showing
**Fix:** Hard refresh (Cmd+Shift+R or Ctrl+Shift+R)

### Issue: Items disappear after refresh
**Fix:** 
- Check if you're in incognito/private mode (doesn't save LocalStorage)
- Check browser console for errors

### Issue: Can't add to cart
**Fix:**
- Make sure product is "In Stock"
- Check browser console for errors

---

## 🎯 Ready to Proceed?

Once everything works, reply:

**"Phase 4 tested ✅"**

Then we'll build **Phase 5: Stripe Checkout**! 💳

---

### What's Next in Phase 5?
- Real checkout page
- Stripe payment integration
- Apple Pay & Credit Cards
- Shipping form
- Payment confirmation
- Order saved to database

