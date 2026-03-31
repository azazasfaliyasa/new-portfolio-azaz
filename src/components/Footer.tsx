export default function Footer() {
  return (
    <footer className="mt-32 border-t border-gray-200 dark:border-gray-800 backdrop-blur-lg bg-white/70 dark:bg-black/70">
      <div className="max-w-6xl mx-auto px-6 py-8 text-center text-sm text-gray-600 dark:text-gray-400">
        <p>
          © {new Date().getFullYear()} Azaz Asfali Yasa.  
          Made with <span className="text-red-500">♥</span> using Next.js, Tailwind CSS & TypeScript.
        </p>
      </div>
    </footer>
  );
}