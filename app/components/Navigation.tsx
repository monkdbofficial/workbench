'use client';

import { useTheme } from './ThemeProvider';
import { useEffect, useState } from 'react';
import NotificationCenter from './NotificationCenter';

export default function Navigation() {
  const [mounted, setMounted] = useState(false);
  const { theme, toggleTheme } = useTheme(); // Call hooks at top level always

  useEffect(() => {
    setMounted(true);
  }, []);

  // Render loading state before fully mounted
  if (!mounted) {
    return (
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-[#001E2B]">
        <div className="px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="h-6 w-32 animate-pulse rounded bg-gray-200 dark:bg-white/10"></div>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-8 w-24 animate-pulse rounded bg-gray-200 dark:bg-white/10"></div>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-[#001E2B]">
      <div className="px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left: Logo */}
          <a href="/" className="flex items-center transition-opacity hover:opacity-80">
            <img
              src={theme === 'light' ? '/logo-light.svg' : '/logo-dark.svg'}
              alt="MonkDB"
              className="h-8 w-auto"
            />
          </a>

          {/* Right: Actions */}
          <div className="flex items-center gap-4">
            {/* Search Icon */}
            <button
              onClick={() => {
                const event = new KeyboardEvent('keydown', {
                  key: 'k',
                  metaKey: true,
                  ctrlKey: true,
                });
                window.dispatchEvent(event);
              }}
              className="rounded p-2 text-gray-600 transition-colors hover:bg-gray-100 dark:text-white dark:hover:bg-white/10"
              aria-label="Search"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Notifications */}
            <NotificationCenter />

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="rounded p-2 text-gray-600 transition-colors hover:bg-gray-100 dark:text-white dark:hover:bg-white/10"
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {theme === 'light' ? (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
            </button>

            {/* Support Link */}
            <a href="/support" className="hidden text-sm font-medium text-gray-700 transition-opacity hover:opacity-80 dark:text-white lg:block">
              Support
            </a>

            {/* Sign In Link */}
            <a href="/signin" className="hidden text-sm font-medium text-gray-700 transition-opacity hover:opacity-80 dark:text-white lg:block">
              Sign In
            </a>

            {/* Get Started Button */}
            <a
              href="/get-started"
              className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-blue-700 dark:bg-[#00ED64] dark:text-[#001E2B] dark:hover:bg-[#00ED64]/90"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
