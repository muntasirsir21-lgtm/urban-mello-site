import React from 'react';

export const Footer = () => {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-12 mt-20">
      <div className="container mx-auto px-4 text-center">
        <h3 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
          Urban Mello
        </h3>
        <p className="text-zinc-600 dark:text-zinc-400 max-w-md mx-auto mb-8">
          Curating the best cozy home decor and small space ideas. Transform your living space into a sanctuary.
        </p>
        <div className="text-sm text-zinc-500 dark:text-zinc-500">
          <p className="mb-2">
            Disclaimer: As an Amazon Associate, we earn from qualifying purchases. This helps support our site at no additional cost to you.
          </p>
          <p>&copy; {new Date().getFullYear()} Urban Mello. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
