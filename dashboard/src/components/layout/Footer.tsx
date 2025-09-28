// src/components/layout/Footer.tsx
export default function Footer() {
  return (
    <footer className="w-full py-6 px-6 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-500 dark:text-gray-400">
      &copy; {new Date().getFullYear()} GAAIUS | MegaChain Exchange. All rights reserved.
    </footer>
  );
}
