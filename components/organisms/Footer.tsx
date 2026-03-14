"use client";
import Image from "next/image";
import Link from "next/link";
import { shimmerBlur } from '@/utils/image';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-footer p-4 sm:p-8 md:p-16 flex flex-col gap-8">
      {/* Top Section */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-8">
        {/* Location & Contact — side by side on mobile */}
        <div className="grid grid-cols-2 sm:flex sm:flex-col gap-6">
          <div className="flex flex-col gap-1">
            <p className="text-muted-lighter text-xs sm:text-sm">Our Location</p>
            <p className="text-white text-sm sm:text-base">
              Jakarta, Indonesia
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-muted-lighter text-xs sm:text-sm">Contact</p>
            <p className="text-white text-sm sm:text-base">
              contact.alterfun@email.com
            </p>
          </div>
        </div>

        {/* Links — Desktop: 3 columns side by side | Mobile: stacked sections */}
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
          {/* Links section — horizontal on mobile */}
          <div className="flex flex-col gap-2">
            <p className="text-muted-lighter text-xs sm:text-sm">Links</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 sm:flex-col sm:gap-2">
              <Link href="/" className="text-white text-sm sm:text-base hover:text-purple-200 transition-colors">Home</Link>
              <Link href="/creators" className="text-white text-sm sm:text-base hover:text-purple-200 transition-colors">Creators</Link>
              <Link href="/about-us" className="text-white text-sm sm:text-base hover:text-purple-200 transition-colors">About Us</Link>
              <span className="text-white text-sm sm:text-base">Whitepaper</span>
            </div>
          </div>

          {/* Social Media — hidden on mobile (shown as icons below) */}
          <div className="hidden sm:flex flex-col gap-2">
            <p className="text-muted-lighter text-xs sm:text-sm">Social Media</p>
            <span className="text-white text-sm sm:text-base">Instagram</span>
            <span className="text-white text-sm sm:text-base">Facebook</span>
            <span className="text-white text-sm sm:text-base">X</span>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-muted-lighter text-xs sm:text-sm">Others</p>
            <div className="flex flex-col gap-1 sm:gap-2">
              <span className="text-white text-sm sm:text-base">Privacy Policy</span>
              <span className="text-white text-sm sm:text-base">Terms of Service</span>
              <Link href="/creators" className="text-white text-sm sm:text-base hover:text-purple-200 transition-colors">
                Gabung sebagai Creator
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Social Icons + Scroll to Top — Mobile */}
      <div className="flex items-center justify-between sm:hidden">
        <div className="flex items-center gap-3">
          {/* X (Twitter) icon */}
          <button className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </button>
          {/* Instagram icon */}
          <button className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
          </button>
        </div>
        {/* Scroll to top */}
        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5" />
            <path d="m5 12 7-7 7 7" />
          </svg>
        </button>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col items-center gap-4 w-full">
        <Image
          src="/images/logo_huge.svg"
          className="w-full"
          alt="AlterFun Logo"
          width={1200}
          height={100}
          loading="lazy"
          quality={80}
          placeholder="blur"
          blurDataURL={shimmerBlur}
        />
        <Image
          src="/images/divider_footer.svg"
          className="w-full"
          alt="Divider"
          width={1200}
          height={2}
          loading="lazy"
          quality={80}
          placeholder="blur"
          blurDataURL={shimmerBlur}
        />
        <div className="flex flex-row justify-between w-full mt-2">
          <p className="text-sm sm:text-base text-white">&copy; 2026 AlterFun.</p>
          <p className="text-sm sm:text-base text-white">
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
