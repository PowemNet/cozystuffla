# 🔥 Firestore Setup Instructions

## Step-by-Step Guide to Enable Firestore Database

### 1. Create Firestore Database (2 minutes)

1. Go to [Firebase Console](https://console.firebase.google.com/project/cozystuffla/firestore)
2. Click **Create database**
3. Choose **Start in test mode** (we'll add security rules later)
4. Select location: **us-west2** (closest to Los Angeles) or your preferred region
5. Click **Enable**

### 2. Set Up Security Rules (2 minutes)

Once the database is created, you need to configure security rules:

1. Go to: **Firestore Database** > **Rules** tab
2. Replace the default rules with the following:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    
    // Products collection - Read by everyone, write by authenticated users (for now)
    match /products/{productId} {
      allow read: if true;  // Anyone can read products
      allow write: if request.auth != null;  // Only authenticated users can add/edit products
    }
    
    // Carts collection - Users can only access their own cart
    match /carts/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Orders collection - Users can only access their own orders
    match /orders/{orderId} {
      allow read: if request.auth != null && 
                    resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && 
                       request.resource.data.userId == request.auth.uid;
      allow update, delete: if false;  // Orders cannot be updated or deleted
    }
  }
}
```

3. Click **Publish**

### What These Rules Do:

- **Products**: Everyone can view products, but only logged-in users can add/edit them
- **Carts**: Users can only see and modify their own cart
- **Orders**: Users can only see their own orders, and orders cannot be modified after creation

### 3. Verify Setup

1. Go to **Firestore Database** > **Data** tab
2. You should see an empty database ready for data
3. Collections will be created automatically when you add your first product

### 4. Create Composite Index (Optional - For Better Performance)

If you want to sort products by creation date while filtering, you can create a composite index:

1. Go to: **Firestore Database** > **Indexes** tab
2. Click **Create Index**
3. Set up:
   - Collection ID: `products`
   - Field 1: `inStock` - Ascending
   - Field 2: `createdAt` - Descending
4. Click **Create**

**Note:** The app works without this index (it sorts in memory), but the index makes queries faster with many products.

---

## 🧪 Test Firestore Connection

After enabling Firestore, you can test it by:

1. Start your dev server: `npm run dev`
2. Go to: http://localhost:3000/admin/products/add
3. Add a test product
4. Check Firebase Console > Firestore Database > Data
5. You should see a `products` collection with your new product!

---

## 📊 Expected Database Structure

### Products Collection

```
products/
  └── {productId}/
      ├── name: string
      ├── description: string
      ├── price: number
      ├── category: string
      ├── image: string (URL)
      ├── inStock: boolean
      └── createdAt: timestamp
```

### Carts Collection (Phase 4)

```
carts/
  └── {userId}/
      └── items: array of cart items
```

### Orders Collection (Phase 6)

```
orders/
  └── {orderId}/
      ├── userId: string
      ├── items: array
      ├── total: number
      ├── status: string
      ├── createdAt: timestamp
      └── ... (shipping, payment details)
```

---

## 🔒 Production Security Rules (Later)

Before going live, you'll want to add admin-only product management:

```javascript
// Example for admin-only product writes:
match /products/{productId} {
  allow read: if true;
  allow write: if request.auth != null && 
                 request.auth.token.admin == true;  // Requires admin claim
}
```

You can set admin claims using Firebase Admin SDK or Firebase CLI.

---

## 🐛 Troubleshooting

### Error: "Missing or insufficient permissions"
**Fix:** Make sure you published the security rules above

### Can't see Firestore in Firebase Console
**Fix:** Make sure you created the database in Step 1

### Products not showing up
**Fix:** 
1. Check browser console for errors
2. Verify Firestore is enabled
3. Check that products collection exists in Firestore Data tab

---

## ✅ Success Checklist

- [ ] Firestore database created
- [ ] Security rules published
- [ ] Can add products through admin interface
- [ ] Products appear in Firestore Console
- [ ] Products display on /products page

---

**You're all set!** Firestore is ready for Phase 3! 🎉

