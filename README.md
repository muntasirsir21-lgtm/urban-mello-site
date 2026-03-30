# Urban Mello - Affiliate Web Application

A complete, production-ready affiliate web application for the "Urban Mello" brand, focusing on Cozy Home Decor & Small Space Ideas.

## Folder Structure

```
/
├── .env.example             # Example environment variables
├── firebase-blueprint.json  # Database schema blueprint
├── firestore.rules          # Firebase security rules
├── index.html               # Main HTML entry point
├── package.json             # Project dependencies
├── vite.config.ts           # Vite configuration
└── src/
    ├── App.tsx              # Main application component with routing
    ├── firebase.ts          # Firebase initialization
    ├── index.css            # Global styles (Tailwind + Fonts)
    ├── main.tsx             # React entry point
    ├── types.ts             # TypeScript interfaces
    ├── vite-env.d.ts        # Vite environment types
    ├── components/
    │   ├── layout/
    │   │   ├── Footer.tsx         # Site footer
    │   │   ├── Navbar.tsx         # Top navigation & theme toggle
    │   │   └── ProtectedRoute.tsx # Route guard for admin area
    │   └── ui/
    │       └── ProductCard.tsx    # Product display & click tracking
    ├── contexts/
    │   ├── AuthContext.tsx  # Firebase authentication state
    │   └── ThemeContext.tsx # Dark/Light mode state
    ├── lib/
    │   └── utils.ts         # Utility functions (clsx, tailwind-merge)
    └── pages/
        ├── AdminDashboard.tsx # Product management CRUD
        ├── AdminLogin.tsx     # Admin authentication
        └── Home.tsx           # Landing page & product display
```

## Firebase Setup Instructions

1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Click **Add project** and follow the prompts.
3. Once created, click the **Web** icon (`</>`) to add a Firebase app to your project.
4. Register the app (e.g., "Urban Mello Web").
5. Copy the `firebaseConfig` object provided.
6. Go to **Build > Authentication** in the left sidebar.
   - Click **Get Started**.
   - Go to the **Sign-in method** tab.
   - Enable **Email/Password**.
   - Go to the **Users** tab and click **Add user**.
   - Create your admin account (e.g., `admin@urbanmello.com` / `securepassword123`).
7. Go to **Build > Firestore Database** in the left sidebar.
   - Click **Create database**.
   - Start in **Production mode**.
   - Choose a location close to your users.
   - Go to the **Rules** tab and paste the contents of `firestore.rules` from this project.
   - *Note: Update the admin email in the rules if you used a different one.*

## Environment Variables

Create a `.env` file in the root of your project and add your Firebase configuration:

```env
VITE_FIREBASE_API_KEY="your-api-key"
VITE_FIREBASE_AUTH_DOMAIN="your-auth-domain"
VITE_FIREBASE_PROJECT_ID="your-project-id"
VITE_FIREBASE_STORAGE_BUCKET="your-storage-bucket"
VITE_FIREBASE_MESSAGING_SENDER_ID="your-sender-id"
VITE_FIREBASE_APP_ID="your-app-id"
```

## Deployment Guide (100% Free)

This application is built with Vite and React, making it perfect for free static hosting like Vercel or Netlify.

### Deploying to Vercel (Recommended)

1. Push your code to a GitHub repository.
2. Go to [Vercel](https://vercel.com/) and sign up/log in.
3. Click **Add New... > Project**.
4. Import your GitHub repository.
5. In the **Environment Variables** section, add all the `VITE_FIREBASE_*` variables from your `.env` file.
6. Click **Deploy**. Vercel will automatically detect Vite and build your app.

### Deploying to Netlify

1. Push your code to a GitHub repository.
2. Go to [Netlify](https://netlify.com/) and sign up/log in.
3. Click **Add new site > Import an existing project**.
4. Connect to GitHub and select your repository.
5. Click **Show advanced** and add your `VITE_FIREBASE_*` environment variables.
6. Click **Deploy site**.

## Admin Login Example

- **URL:** `https://your-domain.com/admin/login`
- **Email:** `admin@urbanmello.com` (or whatever you created in Firebase)
- **Password:** `securepassword123`
