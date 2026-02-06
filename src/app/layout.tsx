"use client";

import type { Metadata } from "next";
import "./globals.css";
import { useState } from "react";
import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <html lang="en">
      <body className="antialiased font-sans">
        <header className="bg-[#fafaf9] text-[#1f2937]">
          <div className="container flex items-center justify-between py-4 md:py-6 lg:py-8">
            <Link
              href="/"
              className="text-base font-medium tracking-wide md:text-lg hover:opacity-80 transition-opacity"
            >
              Dr. Maya Reynolds
            </Link>
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a
                className="relative inline-flex items-center transition-all duration-300 hover:text-[#2c5f6f] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
                href="#"
              >
                Blog
              </a>
              <a
                className="relative inline-flex items-center transition-all duration-300 hover:text-[#2c5f6f] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
                href="#contact"
              >
                Contact
              </a>
            </nav>
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2"
              aria-label="Toggle menu"
            >
              <span
                className={`h-0.5 w-6 bg-[#1f2937] transition-all duration-300 ${
                  isMenuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              ></span>
              <span
                className={`h-0.5 w-6 bg-[#1f2937] transition-all duration-300 ${
                  isMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              ></span>
              <span
                className={`h-0.5 w-6 bg-[#1f2937] transition-all duration-300 ${
                  isMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              ></span>
            </button>
          </div>
          {/* Mobile Navigation Menu */}
          {isMenuOpen && (
            <nav className="md:hidden border-t border-[#cbd5d8] bg-[#fafaf9] px-4 py-4 space-y-3">
              <a
                className="relative inline-flex text-sm text-[#1f2937] transition-all duration-300 hover:text-[#2c5f6f] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
                href="#"
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </a>
              <a
                className="relative inline-flex text-sm text-[#1f2937] transition-all duration-300 hover:text-[#2c5f6f] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
            </nav>
          )}
        </header>
        <main className="bg-[#fafaf9] text-[#1f2937]">{children}</main>
        <footer className="bg-[#fafaf9] text-[#1f2937]">
          <div className="container grid gap-8 border-t border-[#cbd5d8] py-10 sm:grid-cols-2 md:grid-cols-3 md:gap-10 md:py-12">
            <div className="space-y-2 text-sm md:space-y-3">
              <p className="font-medium">Dr. Maya Reynolds, PsyD</p>
              <p className="text-[#6b7280]">123th Street 45 W</p>
              <p className="text-[#6b7280]">Santa Monica, CA 90401</p>
            </div>
            <div className="space-y-2 text-sm md:space-y-3">
              <p className="font-medium">Hours</p>
              <p className="text-[#6b7280]">In-person &amp; Telehealth</p>
              <p className="text-[#6b7280]">California residents only</p>
            </div>
            <div className="space-y-2 text-sm sm:col-span-2 md:col-span-1 md:space-y-3">
              <p className="font-medium">Find</p>
              <div className="flex flex-col gap-1.5 text-[#6b7280] md:gap-2">
                <a className="hover:opacity-80 transition-opacity" href="#home">
                  Home
                </a>
                <a
                  className="hover:opacity-80 transition-opacity"
                  href="#about"
                >
                  About
                </a>
                <a
                  className="hover:opacity-80 transition-opacity"
                  href="#contact"
                >
                  Contact
                </a>
              </div>
            </div>
          </div>
          <div className="container border-t border-[#cbd5d8] py-6 text-center text-xs text-[#6b7280] md:py-8">
            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
              <a className="hover:opacity-80 transition-opacity" href="#">
                Privacy &amp; Cookies Policy
              </a>
              <a className="hover:opacity-80 transition-opacity" href="#">
                Good Faith Estimate
              </a>
              <a className="hover:opacity-80 transition-opacity" href="#">
                Website Terms &amp; Conditions
              </a>
              <a className="hover:opacity-80 transition-opacity" href="#">
                Disclaimer
              </a>
            </div>
            <p className="mt-3 md:mt-4">Website Credits: Grow My Therapy</p>
            <p className="mt-1.5 md:mt-2">
              All Rights Reserved © 2026 Dr. Maya Reynolds, PsyD.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
