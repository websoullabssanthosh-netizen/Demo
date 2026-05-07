"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Second Navbar - UXORA */}
      <header className="flex items-center justify-between px-3 py-2 bg-stone-900 sm:px-4 sm:py-3 md:px-6 lg:px-8">
        {/* Logo Section */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Infinity/Loop Logo */}
          <svg
            width="48"
            height="32"
            viewBox="0 0 48 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-stone-400 w-10 h-7 sm:w-12 sm:h-8"
          >
            <path
              d="M12 8C6 8 2 12 2 16C2 20 6 24 12 24C16 24 19 22 22 18L26 22C29 26 32 28 36 28C42 28 46 24 46 20C46 16 42 12 36 12C32 12 29 14 26 18L22 14C19 10 16 8 12 8Z"
              stroke="currentColor"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M12 12C8 12 6 14 6 16C6 18 8 20 12 20C14 20 16 19 18 16C16 13 14 12 12 12Z"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M36 16C34 13 32 12 30 14L34 18C36 16 36 16 36 16Z"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
          </svg>

          {/* Brand Text */}
          <div className="flex flex-col">
            <span className="text-lg font-light tracking-widest text-stone-200 sm:text-xl md:text-2xl">
              UXORA
            </span>
            <span className="text-[10px] tracking-wide text-stone-500 sm:text-xs">
              UI/UX Creative Agency
            </span>
          </div>
        </div>

        {/* Hamburger Menu */}
        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="flex flex-col items-center justify-center gap-1 p-1.5 sm:gap-1.5 sm:p-2"
        >
          <span className="block h-0.5 w-5 rounded-full bg-stone-200 sm:w-6" />
          <span className="block h-0.5 w-5 rounded-full bg-stone-200 sm:w-6" />
          <span className="block h-0.5 w-5 rounded-full bg-stone-200 sm:w-6" />
        </button>
      </header>

      {isOpen && (
        <div className="flex justify-end fixed inset-0 z-50 ">
          <div className="bg-neutral-700 w-[300px]  flex min-h-full flex-col justify-start gap-8 p-3 ">
            <div className=" flex items-center justify-between">
              <div>
                
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full border border-stone-600 p-2 text-stone-200 hover:border-stone-400"
                aria-label="Close navigation menu"
              >
                ✕
              </button>
            </div>

            <nav className=" flex flex-col  text-white gap-5 text-xl font-medium sm:text-2xl">
              <Link href="#home" onClick={() => setIsOpen(false)} className="transition hover:text-stone-100">
                Home
              </Link>
              <Link href="/component/about" onClick={() => setIsOpen(false)} className="transition hover:text-stone-100">
                About Us
              </Link>
              <Link href="#services" onClick={() => setIsOpen(false)} className="transition hover:text-stone-100">
                Services
              </Link>
              {/* <div className="flex items-center justify-between rounded-lg border border-stone-700 px-4 py-4">
                <span>Pages</span>
                <span className="text-stone-400">⌄</span>
              </div> */}
              <Link href="#contact" onClick={() => setIsOpen(false)} className="transition hover:text-stone-100">
                Contact Us
              </Link  >
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
