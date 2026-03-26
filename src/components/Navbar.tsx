'use client';

import Link from 'next/link';
import { useUser } from '@/context/UserContext';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const { isLoggedIn } = useUser();
  const pathname = usePathname();

  if (pathname.startsWith('/admin')) return null;

  return (
    <nav className="bg-white sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold text-teal-600">
              Vitalia
            </Link>
          </div>
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/" className="text-gray-600 hover:text-teal-600 px-3 py-2 text-sm font-medium transition-colors">
              Home
            </Link>
            <Link href="/about-us" className="text-gray-600 hover:text-teal-600 px-3 py-2 text-sm font-medium transition-colors">
              About Us
            </Link>
            <Link href="/contact-us" className="text-gray-600 hover:text-teal-600 px-3 py-2 text-sm font-medium transition-colors">
              Contact Us
            </Link>
            <Link href="/book-slot" className="bg-teal-600 text-white hover:bg-teal-700 px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-lg">
              Book a Slot
            </Link>
            {isLoggedIn ? (
              <Link href="/userdashboard" className="text-teal-600 border border-teal-600 hover:bg-teal-50 px-6 py-2.5 rounded-full text-sm font-semibold transition-all">
                Dashboard
              </Link>
            ) : (
              <Link href="/login" className="text-teal-600 border border-teal-600 hover:bg-teal-50 px-6 py-2.5 rounded-full text-sm font-semibold transition-all">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
