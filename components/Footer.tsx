import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-surface-800/50 bg-surface-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Logo & Copyright */}
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-xs font-bold text-white">
              DB
            </div>
            <p className="text-sm text-surface-500">
              © {currentYear} Danny Blacka. All rights reserved.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-6">
            <Link href="/projects" className="text-sm text-surface-500 transition-colors hover:text-surface-200">
              Projects
            </Link>
            <Link href="/experience" className="text-sm text-surface-500 transition-colors hover:text-surface-200">
              Experience
            </Link>
            <Link href="/skills" className="text-sm text-surface-500 transition-colors hover:text-surface-200">
              Skills
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}