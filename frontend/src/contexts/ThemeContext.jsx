import { createContext, useEffect, useState } from 'react';

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // Initialize theme based on saved preference or system preference
  const getInitialTheme = () => {
    if (typeof window === 'undefined') return false;
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return savedTheme === 'dark' || (!savedTheme && prefersDark);
  };

  const [isDark, setIsDark] = useState(getInitialTheme);

  useEffect(() => {
    const initialDark = getInitialTheme();
    console.log('Theme initialization:', { savedTheme: localStorage.getItem('theme'), prefersDark: window.matchMedia('(prefers-color-scheme: dark)').matches, initialDark });

    if (initialDark) {
      document.documentElement.classList.add('dark');
      console.log('Initialized to dark mode');
    } else {
      document.documentElement.classList.remove('dark');
      console.log('Initialized to light mode');
    }

    // Ensure state matches the initial theme
    setIsDark(initialDark);
  }, []);

  const toggleTheme = () => {
    setIsDark(prevIsDark => {
      const newIsDark = !prevIsDark;
      console.log('Toggling theme from', prevIsDark, 'to', newIsDark);

      if (newIsDark) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
        console.log('Added dark class to document, saved to localStorage');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
        console.log('Removed dark class from document, saved to localStorage');
      }

      return newIsDark;
    });
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

