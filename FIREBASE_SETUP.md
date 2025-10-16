# 🔥 Firebase Setup Instructions

## Step-by-Step Guide to Get Your Firebase Credentials

### 1. Access Firebase Console

Go to: https://console.firebase.google.com/

### 2. Select Your Project

Click on your project: **cozystuffla**

### 3. Get Web App Configuration

1. Click the **gear icon** (⚙️) next to "Project Overview"
2. Select **Project Settings**
3. Scroll down to "Your apps" section
4. If you haven't added a web app yet:
   - Click the **</>** (Web) icon
   - Register app with nickname: "Cozy Stuff LA Web"
   - Check "Also set up Firebase Hosting" (optional for now)
   - Click "Register app"

5. You'll see the Firebase SDK configuration. Copy these values:

```javascript
const firebaseConfig = {
  apiKey: "AIza...",                    // → NEXT_PUBLIC_FIREBASE_API_KEY
  authDomain: "cozystuffla.firebaseapp.com",  // → NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
  projectId: "cozystuffla",             // → NEXT_PUBLIC_FIREBASE_PROJECT_ID
  storageBucket: "cozystuffla.appspot.com",   // → NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
  messagingSenderId: "123456789",       // → NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
  appId: "1:123456789:web:abc123"      // → NEXT_PUBLIC_FIREBASE_APP_ID
};
```

### 4. Enable Authentication (for Phase 2)

1. In Firebase Console, click **Authentication** in the left sidebar
2. Click **Get Started** if it's your first time
3. Go to **Sign-in method** tab
4. Enable these providers:
   - **Email/Password** - Click, toggle "Enable", Save
   - **Google** - Click, toggle "Enable", add support email, Save

### 5. Create Firestore Database (for Phase 3)

1. Click **Firestore Database** in the left sidebar
2. Click **Create database**
3. Choose **Start in test mode** (we'll secure it later)
4. Select a location (closest to you, e.g., us-west2 for LA)
5. Click **Enable**

### 6. Set Up Storage (for Phase 3 - Product Images)

1. Click **Storage** in the left sidebar
2. Click **Get Started**
3. Use default security rules for now
4. Choose same location as Firestore
5. Click **Done**

## 📋 Summary of Values You Need

After completing the above steps, you should have:

```
✅ NEXT_PUBLIC_FIREBASE_API_KEY
✅ NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
✅ NEXT_PUBLIC_FIREBASE_PROJECT_ID
✅ NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
✅ NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
✅ NEXT_PUBLIC_FIREBASE_APP_ID
```

Put these in your `.env.local` file!

## 🔒 Security Note

These values are safe to expose on the client side. Firebase security is handled by:
- Firestore security rules
- Authentication requirements
- Storage security rules

We'll configure proper security rules in later phases.

