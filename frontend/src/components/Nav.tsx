'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Nav() {
  const [show, setShow] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[999] flex items-center justify-between flex-wrap px-4 md:px-[15%] py-6 bg-white/80 text-black uppercase"
    >
      <div className="flex items-center">
        <Link href="/" className="text-primary-500 uppercase font-extrabold text-xl">
          <span className="font-extrabold">Hostel</span>{' '}
          <span className="font-medium">Hero</span>
        </Link>
      </div>

      <button
        type="button"
        className="block md:hidden p-2"
        onClick={() => setShow(!show)}
        aria-label="Menu"
      >
        <svg fill="#FBA442" width="22" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" />
        </svg>
      </button>

      <div
        className={`w-full md:w-auto md:flex items-center mt-5 md:mt-0 ${
          show ? 'block' : 'hidden'
        }`}
      >
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-9 text-center md:text-left">
          <Link href="/" className="font-medium text-base hover:text-primary-500">Home</Link>
          <Link href="/hostels" className="font-medium text-base hover:text-primary-500">Hostels</Link>
          <Link href="/food" className="font-medium text-base hover:text-primary-500">Food</Link>
          <Link href="/login" className="font-medium text-base hover:text-primary-500">Sign In</Link>
          <Link
            href="/register"
            className="bg-primary-500 text-white px-5 py-2 uppercase font-medium hover:bg-primary-600"
          >
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
}
