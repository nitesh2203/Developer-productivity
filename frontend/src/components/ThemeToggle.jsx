import { useTheme } from '../contexts/useTheme';

function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  const handleToggle = (e) => {
    e.preventDefault();
    console.log('Theme toggle clicked, current isDark:', isDark);
    toggleTheme();
  };

  console.log('ThemeToggle rendering with isDark:', isDark);

  return (
    <button
      onClick={handleToggle}
      className="relative inline-flex h-10 w-20 items-center rounded-full bg-gray-200 dark:bg-gray-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <span
        className={`${
          isDark ? 'translate-x-11' : 'translate-x-1'
        } inline-block h-8 w-8 transform rounded-full bg-white dark:bg-gray-200 shadow transition-transform duration-300 flex items-center justify-center`}
      >
        {isDark ? (
          <span className="text-lg" role="img" aria-label="moon">🌙</span>
        ) : (
          <span className="text-lg" role="img" aria-label="sun">☀️</span>
        )}
      </span>
    </button>
  );
}

export default ThemeToggle;