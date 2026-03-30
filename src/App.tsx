/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { ProductPage } from './pages/ProductPage';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { isFirebaseConfigured } from './firebase';
import { HelmetProvider } from 'react-helmet-async';

const FirebaseSetupScreen = () => (
  <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-4">
    <div className="max-w-md w-full bg-white dark:bg-zinc-900 rounded-3xl shadow-xl border border-zinc-200 dark:border-zinc-800 p-8 text-center">
      <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">Firebase Setup Required</h2>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        It looks like your Firebase API key is missing or invalid. Please configure your real Firebase environment variables in the Secrets panel to continue.
      </p>
      <div className="text-left bg-zinc-100 dark:bg-zinc-800 p-4 rounded-xl text-sm font-mono text-zinc-600 dark:text-zinc-400 overflow-x-auto">
        VITE_FIREBASE_API_KEY="AIza..."<br/>
        VITE_FIREBASE_AUTH_DOMAIN<br/>
        VITE_FIREBASE_PROJECT_ID<br/>
        VITE_FIREBASE_STORAGE_BUCKET<br/>
        VITE_FIREBASE_MESSAGING_SENDER_ID<br/>
        VITE_FIREBASE_APP_ID
      </div>
    </div>
  </div>
);

export default function App() {
  if (!isFirebaseConfigured) {
    return <FirebaseSetupScreen />;
  }

  return (
    <HelmetProvider>
      <ThemeProvider>
        <AuthProvider>
          <Router>
            <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-300">
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/product/:id" element={<ProductPage />} />
                  <Route path="/admin/login" element={<AdminLogin />} />
                  <Route element={<ProtectedRoute />}>
                    <Route path="/admin" element={<AdminDashboard />} />
                  </Route>
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
        </AuthProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}
