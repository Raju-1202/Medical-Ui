'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith('/admin')) return null;

  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center flex-col items-center">
           <span className="text-xl font-bold text-teal-600 mb-4">Vitalia Health</span>
           <p className="text-base text-gray-400">
             &copy; {new Date().getFullYear()} Vitalia Health. All rights reserved.
           </p>
        </div>
      </div>
    </footer>
  );
}
