# 🕯️ Cozy Stuff LA - Handcrafted Ecommerce

A beautiful, modern ecommerce website for selling handmade DIY items, built with Next.js, Firebase, and Stripe.

## 🌟 Features

- 🛍️ Product catalog with Firestore database
- 🔐 Firebase Authentication (Email/Password + Google)
- 🛒 Shopping cart with persistence
- 💳 Secure Stripe payments (Apple Pay + Credit Cards)
- 📱 Fully responsive design
- ⚡ Fast performance with Next.js 14
- 🎨 Beautiful UI with Tailwind CSS

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Firebase Firestore
- **Authentication:** Firebase Auth
- **Payments:** Stripe
- **Hosting:** Firebase Hosting
- **State Management:** Zustand

## 📦 Getting Started

### Prerequisites

- Node.js 18+ installed
- Firebase project created
- Stripe account (test mode)

### Installation

1. Clone and install dependencies:
```bash
cd cozystuffla
npm install
```

2. Set up environment variables:
   - See `SETUP.md` for detailed instructions
   - Create `.env.local` with Firebase and Stripe credentials

3. Start development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
cozystuffla/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── page.tsx      # Homepage
│   │   ├── products/     # Product pages
│   │   ├── cart/         # Shopping cart
│   │   ├── account/      # User account
│   │   └── api/          # API routes
│   ├── components/       # React components
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── lib/              # Utilities and configs
│   │   ├── firebase/     # Firebase setup
│   │   └── stripe/       # Stripe setup
│   └── types/            # TypeScript types
├── public/               # Static assets
└── SETUP.md             # Setup instructions
```

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🎯 Development Phases

- [x] **Phase 1:** Project setup and Firebase connection
- [ ] **Phase 2:** Authentication
- [ ] **Phase 3:** Product catalog
- [ ] **Phase 4:** Shopping cart
- [ ] **Phase 5:** Stripe checkout
- [ ] **Phase 6:** Order management
- [ ] **Phase 7:** Deployment

## 📝 Environment Variables

Required environment variables (see `SETUP.md` for details):

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
```

## 🚀 Deployment

Deployment to Firebase Hosting will be configured in Phase 7.

## 📄 License

Private project - All rights reserved

## 🤝 Support

For questions or issues, contact: hello@cozycraftla.com

---

**Built with ❤️ in Los Angeles**
