# 🔥 FeastHub — Premium Food Delivery App

A fully-featured, professional food delivery web application built with React. Dark theme, 3D card effects, animations, full shopping flow from browsing to checkout.

---

## 🌟 Features

- **Homepage** — Animated hero, category browser, bestsellers, restaurant listings, promo banners
- **Menu Page** — Filter by category, search, sort, dietary filters (vegan, gluten-free, spicy…), price range
- **Item Detail** — Image, customisations, qty picker, related items
- **Restaurants Page** — Filter by cuisine, open-now toggle, sort by rating / speed / fee
- **Cart** — Qty controls, promo codes (FEAST20 / FIRST10 / SAVE5), order summary, suggested items
- **Checkout** — 4-step wizard: Address → Delivery method → Payment (card, PayPal, Apple Pay, Cash) → Review
- **Order Success** — Live animated order tracker
- **Orders History** — Status badges, reorder button, progress bar
- **Wishlist** — Save & bulk-add to cart
- **Account** — Edit profile, saved addresses, preferences / toggles
- **Auth** — Login, Register with password strength meter, demo login
- **Persistent state** — Cart, wishlist, orders, addresses saved to localStorage
- **Fully responsive** — Mobile-first, works on all screen sizes
- **Toast notifications** — Real-time feedback for every action

---

## 🚀 Deploy to Vercel (Step-by-Step)

### Option A — Deploy via Vercel Website (Easiest, No CLI needed)

#### Step 1 — Create a GitHub repository

1. Go to [https://github.com](https://github.com) and sign in (create a free account if needed).
2. Click the **"+"** icon → **"New repository"**.
3. Name it `feasthub` (or anything you like).
4. Set it to **Public**.
5. Click **"Create repository"**.

#### Step 2 — Upload your project files

1. Unzip the `feasthub.zip` file you downloaded.
2. On your new GitHub repo page, click **"uploading an existing file"** link.
3. Drag and drop **all files and folders** from the unzipped folder into the upload area.
   - Make sure you include: `src/`, `public/`, `package.json`, `vercel.json`, `.gitignore`
4. Scroll down, click **"Commit changes"**.

#### Step 3 — Deploy on Vercel

1. Go to [https://vercel.com](https://vercel.com) and click **"Sign Up"**.
2. Choose **"Continue with GitHub"** — this links your GitHub account.
3. Click **"Add New Project"**.
4. Find your `feasthub` repo in the list and click **"Import"**.
5. Vercel auto-detects it as a **Create React App** project. Leave all settings as-is:
   - Framework Preset: `Create React App`
   - Build Command: `npm run build`
   - Output Directory: `build`
6. Click **"Deploy"**.
7. Wait ~2 minutes while Vercel builds and deploys.
8. 🎉 Your live URL will appear — something like `https://feasthub-yourname.vercel.app`

---

### Option B — Deploy via Vercel CLI (For developers)

#### Prerequisites
- [Node.js 18+](https://nodejs.org) installed
- A terminal (Command Prompt, PowerShell, or macOS Terminal)

#### Step 1 — Install Vercel CLI
```bash
npm install -g vercel
```

#### Step 2 — Unzip and open the project
```bash
# Unzip the downloaded file, then:
cd feasthub
```

#### Step 3 — Install dependencies
```bash
npm install
```

#### Step 4 — Test locally (optional but recommended)
```bash
npm start
# Opens http://localhost:3000 in your browser
```

#### Step 5 — Deploy to Vercel
```bash
vercel
```

Follow the prompts:
- **Set up and deploy?** → `Y`
- **Which scope?** → Select your account
- **Link to existing project?** → `N`
- **Project name?** → `feasthub` (or press Enter for default)
- **In which directory is your code located?** → `./` (press Enter)
- Vercel will detect Create React App automatically → confirm settings
- **Want to override settings?** → `N`

Your app will be live at the URL shown in the terminal.

#### Step 6 — Deploy updates later
```bash
vercel --prod
```

---

## 💻 Run Locally

```bash
# 1. Unzip the project
unzip feasthub.zip
cd feasthub

# 2. Install dependencies
npm install

# 3. Start development server
npm start

# 4. Open your browser at:
# http://localhost:3000
```

---

## 🏗️ Build for Production

```bash
npm run build
```

This creates an optimised `build/` folder ready to deploy anywhere.

---

## 🗂️ Project Structure

```
feasthub/
├── public/
│   └── index.html              # HTML shell with Google Fonts
├── src/
│   ├── index.js                # React entry point
│   ├── index.css               # Global styles, animations, variables
│   ├── App.js                  # Router + all routes
│   ├── context/
│   │   └── AppContext.js       # Global state (cart, user, orders, wishlist)
│   ├── components/
│   │   ├── Navbar.js / .css    # Sticky navbar, search, user menu
│   │   ├── Toast.js            # Notification toasts
│   │   ├── FoodCard.js / .css  # Reusable food item card
│   └── pages/
│       ├── HomePage.js / .css          # Landing page
│       ├── MenuPage.js / .css          # Full menu with filters
│       ├── ItemDetailPage.js / .css    # Single item detail
│       ├── RestaurantsPage.js / .css   # Restaurant listing
│       ├── CartPage.js / .css          # Shopping cart
│       ├── CheckoutPage.js / .css      # 4-step checkout
│       ├── OrderSuccessPage.js / .css  # Order confirmed + tracker
│       ├── OrdersPage.js / .css        # Order history
│       ├── WishlistPage.js / .css      # Saved items
│       ├── AccountPage.js / .css       # User profile
│       ├── LoginPage.js                # Sign in
│       ├── RegisterPage.js             # Sign up
│       └── AuthPages.css               # Shared auth styles
├── vercel.json                 # Vercel SPA routing config
├── package.json
└── README.md
```

---

## 🎨 Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI framework |
| React Router v6 | Client-side routing |
| CSS3 | Styling, animations, 3D effects |
| Lucide React | Icons |
| localStorage | Persistent state |
| Unsplash | Sample food images (CDN) |
| Vercel | Hosting & deployment |

---

## 🔑 Demo Promo Codes

| Code | Discount |
|------|----------|
| `FEAST20` | 20% off |
| `FIRST10` | 10% off |
| `SAVE5` | 5% off |

---

## 🔐 Demo Login

Click **"Try Demo Account"** on the login page — no sign-up needed.  
Or register with any email/password (min 6 characters).

---

## ❓ Troubleshooting

**Build fails with `npm run build`:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Page shows blank on Vercel after deploy:**
- Make sure `vercel.json` is in the root of your project (it handles SPA routing).

**Images not loading:**
- Images are loaded from Unsplash CDN — requires internet connection.

**Vercel says "No framework detected":**
- Make sure `package.json` is in the root folder (not inside a subfolder).

---

## 📄 License

MIT — free to use, modify, and deploy.

---

Made with ❤️ by FeastHub
