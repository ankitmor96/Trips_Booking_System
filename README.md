<div align="center">

# Wanderly — Trip Booking System

**A modern React and Firebase web application for discovering curated international destinations, inspecting day-by-day itineraries, and managing trip reservations.**

![React](https://img.shields.io/badge/React-19.3-0A2540?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-8.4-11365C?style=flat-square&logo=vite&logoColor=FFD62E)
![React Router](https://img.shields.io/badge/React_Router-7.18-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-13.5-E86A4A?style=flat-square&logo=firebase&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-563D7C?style=flat-square&logo=bootstrap&logoColor=white)
![Lucide Icons](https://img.shields.io/badge/Icons-Lucide_React-0F766E?style=flat-square)
![Oxlint](https://img.shields.io/badge/Lint-Oxlint-1B4D7E?style=flat-square)

</div>

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Key Features](#key-features)
3. [Screenshots](#screenshots)
4. [Technology Stack](#technology-stack)
5. [Project Folder Structure](#project-folder-structure)
6. [Installation and Setup](#installation-and-setup)
7. [Environment Variables](#environment-variables)
8. [Application Routes](#application-routes)
9. [Authentication](#authentication)
10. [Booking Workflow](#booking-workflow)
11. [Data & API Integration](#data--api-integration)
12. [Responsive Design](#responsive-design)
13. [Available Scripts](#available-scripts)
14. [Future Improvements](#future-improvements)
15. [Contribution Guidelines](#contribution-guidelines)
16. [License](#license)
17. [Author](#author)

---

## Project Overview

**Wanderly – Trip Booking System** is a single-page travel booking frontend built with React, Vite, React Router, and Firebase. It brings together destination discovery, structured itinerary viewing, client-side trip shortlisting, user authentication, and persistent booking management in one interface.

- **What problem it solves:** Travelers often have to navigate cluttered pages just to compare trip pricing, travel pace, inclusions, and itineraries before reserving. Wanderly organizes every trip with upfront INR pricing, day-by-day plans, and a straightforward booking form.
- **Who can use it:** Individual travelers, students, and developers exploring or extending a React + Firebase trip booking workflow.
- **Main purpose:** Provide a complete local-first web application demonstrating modern frontend UI architecture, client-side filtering/sorting, Firebase Authentication, and Cloud Firestore booking persistence.

---

## Key Features

Every feature listed below is implemented directly in the project source code:

- **Editorial Home Page (`Home.jsx`)**
  - Rotating photographic hero slider featuring curated destination imagery with subtle slow zoom, slide controls, and destination pricing pills.
  - Integrated trip search console (destination autocomplete from the trip catalog, preferred start date, and guest stepper) that routes directly to filtered results on `/trips`.
  - Asymmetric bento grid of featured destinations, top-rated trips showcase, travel-pace category cards (`Easy`, `Moderate`, `Challenging`) with real counts, value-focused trip spotlight, Wanderly highlights, and community reflection cards.
- **Destination Discovery & Filtering (`Trips.jsx` & `TripCard.jsx`)**
  - Lazy-loaded destination catalog backed by 16 curated international trip records in `src/data/Trips.js`.
  - Search by trip name, destination, or overview; filter by destination country, travel pace (`Easy` / `Moderate` / `Challenging`), maximum price per person slider, and `Saved Trips Only`.
  - Sort by Recommended, Top Rated, Price: Low to High, or Price: High to Low.
  - Active filter chips, reset button, responsive desktop filter sidebar, mobile `Offcanvas` filter drawer, and empty-filter state.
- **Client-Side Wishlist (`useWishlist.js`)**
  - Heart toggle on trip cards and trip detail pages persisted in browser `localStorage` under the key `wanderly_wishlist` (synced across tabs and header badge counts). Does not modify Firestore.
- **Trip Details Experience (`TripDetails.jsx`)**
  - Breadcrumb navigation, share-link copy button with toast feedback, wishlist save toggle, destination hero image, 4-card metadata strip (Duration, Pace, Rating, Best Time), overview, highlights grid, interactive numbered day-by-day itinerary accordion with Expand/Collapse All, and included/not-included lists.
  - Sticky desktop booking card (and sticky mobile bottom bar) with live guest estimate calculator, an `"Ask a Question"` modal that carries notes into the booking form's special requests field, and 3 related trip recommendations.
- **User Authentication (`Login.jsx`, `authContext.jsx`, `ProtectedRoutes.jsx`)**
  - Split-screen Login / Sign Up interface supporting Email & Password and Google Sign-In via Firebase Authentication.
  - Password visibility toggle, tabbed mode switching (`?mode=login` / `?mode=signup`), client-side validation, friendly error messages mapped from Firebase error codes, loading indicators, and redirect back to the originally requested protected route.
- **Protected Booking Checkout (`Booking.jsx`)**
  - Two-column booking flow with a 3-step progress indicator, unique form controls, inline validation (name, email, 10+ digit mobile number, future start date, minimum 1 traveler), guest stepper, special requests textarea, and a live itemized price summary (`trip.price * members`).
  - Saves reservations to Cloud Firestore (`bookings` collection) and displays a confirmation screen with the Firestore document reference ID.
- **User Booking Dashboard (`MyBooking.jsx`)**
  - Fetches the authenticated user's bookings from Cloud Firestore (`userId == user.uid`, ordered by `createdAt desc`).
  - Includes shimmer loading skeletons, error handling banner, empty state linking back to `/trips`, null-trip fallback handling, and full booking cards displaying confirmation status, reference ID, travel date, guest count, total amount, booked-on date, contact details, special requests, and itinerary link.
- **Navigation, Layout & Error Handling (`Navbar.jsx`, `Footer.jsx`, `Error.jsx`, `MainLayout.jsx`)**
  - Sticky responsive navbar that adapts over the Home hero and turns solid on scroll, authenticated profile dropdown (avatar initials, display name/email, My Bookings, Saved Trips count, Sign Out), mobile `Offcanvas` menu, multi-column footer with real catalog links, `ScrollToTop`, and a styled 404/error fallback page.
- **Accessibility & Performance Touches**
  - Consistent INR currency formatting (`Intl.NumberFormat('en-IN')`), `tabular-nums` alignment for prices, `prefers-reduced-motion` support, `:focus-visible` outlines, and lazy-loaded route/image delivery.

---

## Screenshots

No screenshots are currently included in this repository.

To add actual screenshots later:

1. Create a `screenshots/` folder inside `Trip_Booking_System/`.
2. Run the app locally (`npm run dev`) and capture screenshots of the key pages (for example: `home.png`, `trips.png`, `trip-details.png`, `booking.png`, `my-bookings.png`, `auth.png`).
3. Embed them here using relative Markdown links:

```markdown
![Wanderly Home Page](./screenshots/home.png)
![Wanderly Destinations Page](./screenshots/trips.png)
```

---

## Technology Stack

Verified directly from `package.json` and project source files:

| Category | Technology | Version | Purpose |
| --- | --- | --- | --- |
| UI Framework | React (`react`, `react-dom`) | `^19.3.1` | Component architecture & rendering |
| Language | JavaScript (ES Modules, JSX) | — | Application logic |
| Build Tool | Vite (`vite`, `@vitejs/plugin-react`) | `^8.4.0` / `^6.3.0` | Dev server, HMR & production bundling (Oxc-based) |
| Routing | React Router (`react-router-dom`) | `^7.18.8` | Client-side routing, lazy routes & protected route guards |
| Authentication & DB | Firebase (`firebase`) | `^13.5.1` | Email/Password auth, Google OAuth & Cloud Firestore |
| UI Grid / Primitives | Bootstrap & React Bootstrap | `^5.3.9` / `^2.10.10` | Responsive grid, `Offcanvas` drawers & `Modal` |
| Icons | Lucide React (`lucide-react`) | `^1.96.0` | Consistent vector icon system |
| Styling | Custom CSS3 (`index.css`, `App.css`, `pages.css`) | — | Design tokens, layouts, responsive rules & animations |
| Typography | Google Fonts (`Plus Jakarta Sans`, `Playfair Display`) | — | UI typography & editorial display accents |
| Linting | Oxlint (`oxlint`) | `^1.94.0` | Fast linting (React & Oxc rules configured in `.oxlintrc.json`) |
| Dev Inspection | Vite Devtools (`@vitejs/devtools*`) | `^0.8.3` | Active in dev/serve mode (`vite.config.js`) |

> **Note:** The React Compiler is not enabled in the Vite template configuration. Refer to `.oxlintrc.json` for active lint rules (`react/rules-of-hooks`, `react/only-export-components`).

---

## Project Folder Structure

```text
Trips_Booking_System/
└── Trip_Booking_System/                 # Application root (package.json lives here)
    ├── public/
    │   ├── favicon.svg                  # Wanderly compass favicon
    │   └── icons.svg                    # Default Vite icon sprite
    ├── src/
    │   ├── assets/                      # Static local media (legacy .mp4 & template assets kept on disk)
    │   ├── components/
    │   │   ├── pages/
    │   │   │   ├── Booking.jsx          # Protected booking checkout & confirmation view
    │   │   │   ├── Home.jsx             # Hero slider, search console & curated home sections
    │   │   │   ├── Login.jsx            # Split-screen Firebase Login & Sign Up page
    │   │   │   ├── MyBooking.jsx        # Protected Firestore bookings dashboard
    │   │   │   ├── TripDetails.jsx      # Trip overview, highlights, itinerary & booking sidebar
    │   │   │   └── Trips.jsx            # Filterable, sortable catalog of all destinations
    │   │   └── ui/
    │   │       ├── BrandLogo.jsx        # Wanderly SVG compass mark + wordmark
    │   │       ├── Error.jsx            # Styled 404 & route error boundary page
    │   │       ├── Footer.jsx           # Multi-column footer
    │   │       ├── Loder.jsx            # Full-page & inline loading spinner component
    │   │       ├── Navbar.jsx           # Sticky adaptive navbar, profile menu & mobile drawer
    │   │       ├── Reveal.jsx           # IntersectionObserver scroll-reveal wrapper
    │   │       ├── ScrollToTop.jsx      # Resets scroll position on route change
    │   │       ├── Skeletons.jsx        # Shimmer loading skeletons
    │   │       └── TripCard.jsx         # Reusable destination card with wishlist toggle
    │   ├── config/
    │   │   └── firebase.js              # Firebase App, Auth, GoogleAuthProvider & Firestore init
    │   ├── context/
    │   │   └── authContext.jsx          # AuthContextProvider using onAuthStateChanged
    │   ├── data/
    │   │   └── Trips.js                 # Local static dataset of 16 international trips
    │   ├── hooks/
    │   │   └── useWishlist.js           # localStorage-backed wishlist state hook
    │   ├── routes/
    │   │   ├── MainLayout.jsx           # Shell layout (ScrollToTop, Navbar, Outlet, Footer)
    │   │   └── ProtectedRoutes.jsx      # Auth guard redirecting guests to /auth?mode=login
    │   ├── styles/
    │   │   └── pages.css                # Page-level layouts & responsive media queries
    │   ├── utils/
    │   │   └── format.js                # INR currency, date, difficulty badge & initials helpers
    │   ├── App.css                      # Shared buttons, inputs, badges, alerts & utilities
    │   ├── App.jsx                      # React Router configuration & Suspense wrapper
    │   ├── index.css                    # Design tokens (:root), base resets & animations
    │   └── main.jsx                     # React root mount & stylesheet cascade order
    ├── .env.example                     # Environment variable template (no real secrets)
    ├── .firebaserc                      # Firebase project alias configuration
    ├── .gitignore                       # Ignores node_modules, dist, and *.env
    ├── .oxlintrc.json                   # Oxlint configuration
    ├── firebase.json                    # Firebase Hosting config (SPA rewrite to /index.html)
    ├── index.html                       # Document metadata & Google Fonts links
    ├── package.json                     # Project dependencies & npm scripts
    ├── package-lock.json
    ├── README.md                        # Project documentation
    └── vite.config.js                   # Vite configuration
```

*(Local build/cache directories such as `node_modules/`, `dist/`, `.firebase/`, `.git/`, and your private `.env` file are omitted from the tree above.)*

---

## Installation and Setup

### Prerequisites

- **Node.js** (v18+ recommended; compatible with Vite 8)
- **npm** (included with Node.js)
- A **Firebase project** with:
  - **Authentication** enabled (Email/Password and Google sign-in providers)
  - **Cloud Firestore** database created

### Local Setup Steps

1. **Optional — Clone the repository** (for other developers obtaining a copy):
   ```bash
   git clone <your-repository-url>
   ```

2. **Navigate to the application root directory** (where `package.json` is located):
   ```powershell
   cd "C:\Users\ANKIT MOR\OneDrive\Desktop\ANKIT\React\Trips_Booking_System\Trip_Booking_System"
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your own Firebase web app configuration values (see [Environment Variables](#environment-variables) below).

5. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL displayed in your terminal (typically `http://localhost:5173`).

---

## Environment Variables

`src/config/firebase.js` reads the following Vite environment variables (`import.meta.env`):

| Variable Name | Description |
| --- | --- |
| `VITE_YOUR_API_KEY` | Firebase Web API key |
| `VITE_YOUR_AUTH_DOMAIN` | Firebase Auth domain (`<project-id>.firebaseapp.com`) |
| `VITE_YOUR_PROJECT_ID` | Firebase project ID |
| `VITE_YOUR_STORAGE_BUCKET` | Firebase storage bucket |
| `VITE_YOUR_MESSAGING_SENDER_ID` | Firebase Cloud Messaging sender ID |
| `VITE_YOUR_APP_ID` | Firebase Web app ID |
| `VITE_YOUR_MEASUREMENT_ID` | Firebase Analytics measurement ID |

A safe template file is included at [`.env.example`](./.env.example).

> **Security Note:** `.env` is excluded by `.gitignore` (`*.env`). Never commit real API keys, private credentials, or passwords to version control. Each developer should obtain their own values from **Firebase Console → Project Settings → General → Your apps → Web app**.

---

## Application Routes

Configured in `src/App.jsx` using `createBrowserRouter`:

| Path | Component | Access | Description |
| --- | --- | --- | --- |
| `/` | `Home` | Public | Hero slider, search console, featured bento grid, popular trips & travel style sections |
| `/trips` | `Trips` *(lazy-loaded)* | Public | Full destination catalog with search, filters, sorting & wishlist filter |
| `/trips/:id` | `TripDetails` | Public | Detailed itinerary, highlights, inclusions/exclusions, price estimator & related trips |
| `/auth` | `Auth` (`Login.jsx`) | Public | Login & Sign Up page (supports `?mode=login` and `?mode=signup`) |
| `/booking/:id` | `Booking` | Protected | Booking form, validation, live total breakdown, Firestore write & confirmation screen |
| `/MyBooking` | `MyBooking` | Protected | Authenticated user's booking history dashboard (primary route) |
| `/my-bookings` | `MyBooking` | Protected | Friendly lowercase alias rendering the same bookings dashboard |
| `*` | `ErrorPage` | Public | Styled 404 fallback page with links back to Home and Destinations |

---

## Authentication

Authentication is powered by **Firebase Authentication** and managed globally through React Context:

1. **Initialization (`src/config/firebase.js`):** Exports `firebaseAuth` (`getAuth(app)`), `googleAuthProvider` (`new GoogleAuthProvider()`), and `db` (`getFirestore(app)`).
2. **Global Session State (`src/context/authContext.jsx`):** `AuthContextProvider` subscribes to `onAuthStateChanged(firebaseAuth, ...)` and exposes `{ user, loading }` via `authContext`.
3. **Supported Sign-In Methods (`src/components/pages/Login.jsx`):**
   - Email & Password sign-in (`signInWithEmailAndPassword`)
   - Email & Password account creation (`createUserWithEmailAndPassword`)
   - Google OAuth popup sign-in (`signInWithPopup`)
   - Friendly error feedback mapped from Firebase Auth error codes (`auth/invalid-credential`, `auth/email-already-in-use`, `auth/weak-password`, `auth/popup-closed-by-user`, etc.)
4. **Route Protection (`src/routes/ProtectedRoutes.jsx`):** While `loading` is `true`, a loader is displayed. Unauthenticated visitors accessing `/booking/:id`, `/MyBooking`, or `/my-bookings` are redirected to `/auth?mode=login` with `state={{ from: location }}`, allowing `Login.jsx` to redirect them back after signing in.
5. **Sign Out (`src/components/ui/Navbar.jsx`):** Calls `signOut(firebaseAuth)` and returns the user to `/`.

---

## Booking Workflow

1. **Discover:** Browse trips on `/` or `/trips` and open a destination at `/trips/:id`.
2. **Estimate & Optional Note:** Adjust the traveler count in the sticky booking card to preview the total (`trip.price * guests`), or use `"Ask a Question"` to draft a note passed via router state.
3. **Auth Check:** Clicking **Book This Trip** navigates to `/booking/:id`. Guests are redirected to `/auth?mode=login` and returned automatically after authenticating.
4. **Complete Form:** Fill out required traveler fields (`name`, `email`, `mobile`, future `date`, `members >= 1`) and optional `description`. Live validation runs before submission and the grand total updates automatically.
5. **Persist to Firestore:** Submitting calls `addDoc(collection(db, "bookings"), bookingData)` with the following document fields:
   ```js
   {
     id: user.uid,
     userId: user.uid,
     tripId: trip.id,
     tripName: trip.name,
     name: booking.name.trim(),
     email: booking.email.trim(),
     mobile: booking.mobile.trim(),
     date: booking.date,
     members: membersCount,
     total: totalAmount,
     description: booking.description.trim(),
     createdAt: new Date()
   }
   ```
6. **Confirmation:** On success, the page transitions to a confirmation summary showing the generated Firestore document ID and links to **My Bookings** or **Explore More Trips**.
7. **Review History:** `/MyBooking` queries `collection(db, "bookings")` filtered by `where("userId", "==", user.uid)` and sorted by `orderBy("createdAt", "desc")`.

> **Firestore Composite Index Note:** Because the query in `MyBooking.jsx` combines `where("userId", "==", user.uid)` with `orderBy("createdAt", "desc")`, Cloud Firestore requires a composite index on `(userId Ascending, createdAt Descending)` for the `bookings` collection. If the index is missing, Firebase logs a direct creation link in the browser console.

---

## Data & API Integration

- **No Custom Backend / REST API Endpoints:** This project does not call a custom Node/Express/REST server.
- **Local Trip Catalog (`src/data/Trips.js`):** Exports a static array of 16 international trips, each containing `id`, `name`, `destination`, `price` (INR), `duration`, `rating`, `difficulty`, `image`, `overview`, `highlights`, `itinerary`, `inclusions`, `exclusions`, and `bestTimeToVisit`.
- **Cloud Firestore (`bookings` collection):** Used directly from the client SDK for creating and reading user reservations.
- **External Media & Fonts:**
  - Destination photographs are loaded from `images.pexels.com` URLs defined inside `src/data/Trips.js`.
  - Fonts (`Plus Jakarta Sans` and `Playfair Display`) are loaded from Google Fonts in `index.html`.
- **Browser Storage (`localStorage`):** Saved/wishlist trip IDs are stored locally under `wanderly_wishlist` via `src/hooks/useWishlist.js`.

---

## Responsive Design

The application is designed to adapt across mobile, tablet, laptop, and desktop viewports using CSS Grid, Flexbox, fluid `clamp()` typography, and Bootstrap breakpoints (`576px`, `768px`, `992px`, `1200px`, `1280px+`):

- **Navigation:** Horizontal links + profile dropdown on `≥ 992px`; slide-over `Offcanvas` drawer below `992px`.
- **Home Hero & Search Console:** Full-bleed desktop hero with overlapping horizontal 4-column search bar; gracefully stacks vertically on smaller screens.
- **Destinations Grid:** 1 column on mobile → 2 columns (`≥ 576px`) → 3 columns (`≥ 1280px`) with a sticky desktop filter sidebar (`≥ 992px`) and slide-in mobile filter drawer (`< 992px`).
- **Trip Details & Checkout:** 2-column layout with sticky summary sidebars on desktop (`≥ 992px`); single-column stacked flow on mobile/tablet, plus a sticky bottom booking bar on Trip Details for mobile users.
- **My Bookings:** Horizontal image + details card layout on `≥ 768px`, stacked vertically on mobile.
- **Images:** Wrapped in consistent aspect-ratio containers using `object-fit: cover` and `loading="lazy"` where appropriate to prevent distortion across screen sizes.

---

## Available Scripts

Defined in `package.json` (run from `Trip_Booking_System/`):

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite local development server with Hot Module Replacement (HMR) |
| `npm run build` | Builds the optimized production bundle into `dist/` |
| `npm run lint` | Runs Oxlint across the codebase using rules from `.oxlintrc.json` |
| `npm run preview` | Serves the production `dist/` build locally for previewing |

---

## Future Improvements

The following enhancements are **not yet implemented** and are listed as potential next steps:

- Add booking cancellation / rescheduling actions with Firestore updates.
- Integrate a real payment gateway (e.g., Razorpay or Stripe) with server-side verification.
- Sync wishlist/saved trips to Cloud Firestore per authenticated user instead of `localStorage`.
- Migrate static trip data from `src/data/Trips.js` into a Firestore collection with an admin panel for CRUD management.
- Add multi-photo galleries per destination and verified user reviews backed by Firestore.
- Add password reset (`sendPasswordResetEmail`) and email verification flows to `Login.jsx`.
- Wire the `"Ask a Question"` inquiry form to a real email/support service or Firestore collection.
- Add automated unit and end-to-end tests (e.g., Vitest + React Testing Library).
- Split the `authContext` definition into a separate file to clear the single Oxlint `only-export-components` warning.
- Remove unused legacy Vite template assets and heavy unused local `.mp4` files if they are no longer needed for archival.

---

## Contribution Guidelines

This project is maintained locally. To work on it on your machine:

1. Ensure dependencies are installed (`npm install`) and your local `.env` is configured from `.env.example`.
2. Make focused changes inside `src/` following the existing component structure and CSS design tokens (`src/index.css`, `src/App.css`, `src/styles/pages.css`).
3. Keep Firebase credentials out of source files and never commit `.env`.
4. Before finishing any change, verify there are no lint errors or build issues:
   ```bash
   npm run lint
   npm run build
   ```
5. Manually test affected pages in `npm run dev`, including responsive layouts and authenticated booking flows.

---

## License

No license has been specified for this project. All rights remain with the author unless a license file is added.

---

## Author

**Ankit Mor**  
Project: **Wanderly – Trip Booking System**
