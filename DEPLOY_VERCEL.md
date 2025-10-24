# 🚀 Deploy to Vercel - Quick Guide (5 minutes)

## Why Vercel?

- ✅ Made by the Next.js team
- ✅ 100% Free for your use case
- ✅ Zero configuration
- ✅ Custom domain included
- ✅ Automatic SSL (HTTPS)
- ✅ Works perfectly with Firebase
- ✅ API routes work out of the box

---

## 📝 Step-by-Step Deployment

### Step 1: Create GitHub Repository (2 minutes)

1. Go to: https://github.com/new
2. Name: `cozystuffla-ecommerce` (or any name)
3. **Private** (recommended)
4. Click **Create repository**

### Step 2: Push Your Code to GitHub (1 minute)

```bash
cd /Users/power/code/ecommerce/cozystuffla

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Cozy Stuff LA ecommerce site"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/cozystuffla-ecommerce.git

# Push
git branch -M main
git push -u origin main
```

### Step 3: Deploy to Vercel (2 minutes)

1. **Go to:** https://vercel.com
2. **Sign up/Login** with GitHub
3. **Click:** "Add New" → "Project"
4. **Import** your repository (cozystuffla-ecommerce)
5. **Configure:**
   - Framework Preset: **Next.js** (auto-detected)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)

6. **Add Environment Variables:**
   Click "Environment Variables" and add:
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=your_value
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=cozystuffla.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=cozystuffla
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=cozystuffla.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_value
   NEXT_PUBLIC_FIREBASE_APP_ID=your_value
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key (use pk_live_ for production!)
   STRIPE_SECRET_KEY=sk_test_your_key (use sk_live_ for production!)
   ```

7. **Click:** "Deploy"

8. **Wait:** ~2 minutes for build to complete

9. **Done!** Your site is live at: `https://your-project-name.vercel.app`

---

## 🌐 Connect Custom Domain (cozystuffla.com)

### Step 1: Add Domain in Vercel

1. In Vercel dashboard, go to your project
2. Click **Settings** → **Domains**
3. Enter: `cozystuffla.com`
4. Click **Add**
5. Vercel will show DNS settings

### Step 2: Update Namecheap DNS

1. Go to: https://ap.www.namecheap.com/domains/domaincontrolpanel/cozystuffla.com/domain
2. Go to **Advanced DNS** tab
3. Add these records:

**A Record:**
```
Type: A Record
Host: @
Value: 76.76.21.21
TTL: Automatic
```

**CNAME Record (www):**
```
Type: CNAME Record
Host: www
Value: cname.vercel-dns.com
TTL: Automatic
```

4. **Save** and wait 5-60 minutes for DNS propagation

### Step 3: Verify

1. Go to: https://cozycraftla.com
2. Your site should load with SSL (🔒)
3. Done! 🎉

---

## 🔄 Automatic Deployments

Every time you push to GitHub:
- ✅ Vercel automatically builds and deploys
- ✅ Preview URL for testing
- ✅ Production URL updates after you approve
- ✅ Rollback available if needed

---

## 🔐 Going from Test to Production

### When Ready for Real Payments:

1. **Stripe:**
   - Switch Stripe Dashboard to **Live mode**
   - Get Live API keys (pk_live_ and sk_live_)
   - Update environment variables in Vercel
   
2. **Firebase:**
   - Already in production mode!
   - Just add products and you're ready

3. **Deploy:**
   - Push changes to GitHub
   - Vercel auto-deploys
   - Live in 2 minutes!

---

## ✅ Deployment Checklist

- [ ] Create GitHub repository
- [ ] Push code to GitHub
- [ ] Sign up for Vercel
- [ ] Import repository to Vercel
- [ ] Add environment variables
- [ ] Deploy
- [ ] Connect custom domain
- [ ] Update Namecheap DNS
- [ ] Wait for DNS propagation
- [ ] Verify site loads at cozycraftla.com
- [ ] Test all features on live site
- [ ] Switch to live Stripe keys when ready

---

## 💰 Costs

- **Vercel:** FREE (Hobby plan includes everything you need)
- **Firebase:** FREE (Spark plan for now)
- **Domain:** $10-15/year (already paid)
- **Stripe:** No monthly fee, 2.9% + $0.30 per transaction

**Total ongoing cost:** $0/month (just pay per transaction!)

---

## 🎯 Result

Your site will be live at:
- ✅ https://cozystuffla.com
- ✅ HTTPS (SSL) automatically
- ✅ Fast global CDN
- ✅ All features working
- ✅ Automatic deployments



