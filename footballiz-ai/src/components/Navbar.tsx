import Link from 'next/link';
import Image from "next/image";
import SearchBar from './SearchBar';

const btnBase =
  "inline-flex items-center justify-center rounded-full px-5 py-2 font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
const btnPrimary =
  `${btnBase} bg-amber-500 text-white hover:bg-amber-600 focus-visible:ring-amber-500`;
const btnOutline =
  `${btnBase} border border-amber-500 text-amber-600 hover:bg-amber-50 focus-visible:ring-amber-500`;
  const primaryColor = 'bg-amber-500 text-white hover:bg-amber-600 focus-visible:ring-amber-500';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <nav
        aria-label="Primary"
        className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Left: logo + brand + primary links */}
          <div className="flex min-w-0 items-center gap-6">
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <Image
                src="/logo.png"
                alt="Footbaliz logo"
                width={48}
                height={48}
                priority
                className="rounded"
              />
              <span className="text-xl font-bold tracking-tight text-amber-500 hover:text-amber-600 focus-visible:ring-amber-500">
                Footbaliz
              </span>
            </Link>

            {/* Hide nav links on very small screens */}
            <div className="hidden sm:flex items-center gap-4 text-sm">
              <Link
                href="/"
                className="text-gray-700 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
              >
                Home
              </Link>
              <Link
                href="/compare"
                className="text-gray-700 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
              >
                Compare
              </Link>
            </div>
          </div>

          {/* Middle: search (collapse on small to save space) */}
          <div className="hidden md:flex flex-1 justify-center max-w-xl">
            <SearchBar />
          </div>

          {/* Right: auth actions */}
          <div className="flex items-center gap-3 shrink-0">
            <Link href="/login" className={btnOutline}>
              Sign In
            </Link>
            <Link href="/register" className={btnPrimary}>
              Sign Up
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}