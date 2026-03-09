"use client";
import Image from "next/image";
import { useAccount } from "@/hooks";
import { shortenAddress } from "@/utils/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { WalletTooltip } from "@/components/molecules/WalletTooltip";
import { CreatorModal } from "@/components/organisms/CreatorModal";
import { Menu, X } from "lucide-react";
import { Spinner } from "@/components/atoms/Spinner";

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { ready, authenticated, login, logout, user, session, status } =
    useAccount();
  const username = session?.user?.username;
  const walletAddress = session?.user?.wallet_address ?? "";
  const formattedWallet = shortenAddress(walletAddress);
  const pathname = usePathname();

  const navLinkClass = (href: string) => {
    const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return `cursor-pointer font-bold text-sm sm:text-base transition-colors ${
      isActive ? "text-[#00E68A]" : "hover:text-purple-200"
    }`;
  };
  return (
    <div className="fixed z-[99999] w-full flex justify-center top-5 px-2 sm:px-4">
      <nav className="navbar-css z-[999999] relative py-4 px-4 sm:px-6 rounded-2xl flex items-center w-full max-w-6xl">
        {/* Decorative Stars */}
        <Image
          src="/images/left-star.svg"
          alt="Left star"
          className="absolute -left-1 sm:-left-3 top-1/2 -translate-y-1/2"
          width={24}
          height={24}
        />
        <Image
          src="/images/right-star.svg"
          alt="Right star"
          className="absolute -right-1 sm:-right-3 top-1/2 -translate-y-1/2"
          width={24}
          height={24}
        />

        {/* Main Content */}
        <div className="flex justify-between items-center w-full z-[999999]">
          {/* Logo */}
          <Image
            src="/images/logo.svg"
            alt="Logo"
            className="w-24 sm:w-32 md:w-36"
            width={144}
            height={40}
          />

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-5 z-1000">
            <Link href="/" className={navLinkClass("/")}>
              Home
            </Link>
            <Link href="/creators" className={navLinkClass("/creators")}>
              Creators
            </Link>
            <Link href="/merchandise" className={navLinkClass("/merchandise")}>
              Merchandise
            </Link>
            <Link href="/about-us" className={navLinkClass("/about-us")}>
              About Us
            </Link>
            <span className="text-white/50">|</span>
            <a
              onClick={() => {
                setMobileMenuOpen(false);
                setOpen(true);
              }}
              className="cursor-pointer font-bold text-sm sm:text-base hover:text-purple-200 transition-colors"
            >
              Join as Creator
            </a>
            <span className="text-white/50">|</span>
            {status === "loading" ? (
              <div className="bg-white w-fit rounded-full px-4 py-2 transition">
                <Spinner />
              </div>
            ) : status === "unauthenticated" ? (
              <button onClick={() => void login()} className="cursor-pointer">
                <Image src="/images/login-button.svg" alt="Sign In" width={100} height={36} />
              </button>
            ) : (
              <WalletTooltip
                walletAddress={walletAddress}
                formattedWallet={formattedWallet}
                balance={0}
                onDisconnect={logout}
                email={session?.user?.email || ""}
              />
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="focus:outline-none"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-[#1C1C1C] flex flex-col gap-2 mt-2 rounded-xl p-4 md:hidden z-50">
            <Link
              onClick={() => setMobileMenuOpen(false)}
              href="/"
              className={`cursor-pointer font-bold py-2 px-4 rounded hover:bg-gray-700 ${pathname === "/" ? "text-[#00E68A]" : "text-white"}`}
            >
              Home
            </Link>
            <Link
              onClick={() => setMobileMenuOpen(false)}
              href="/creators"
              className={`cursor-pointer font-bold py-2 px-4 rounded hover:bg-gray-700 ${pathname.startsWith("/creators") ? "text-[#00E68A]" : "text-white"}`}
            >
              Creators
            </Link>
            <Link
              onClick={() => setMobileMenuOpen(false)}
              href="/merchandise"
              className={`cursor-pointer font-bold py-2 px-4 rounded hover:bg-gray-700 ${pathname.startsWith("/merchandise") ? "text-[#00E68A]" : "text-white"}`}
            >
              Merchandise
            </Link>
            <Link
              onClick={() => setMobileMenuOpen(false)}
              href="/about-us"
              className={`cursor-pointer font-bold py-2 px-4 rounded hover:bg-gray-700 ${pathname.startsWith("/about-us") ? "text-[#00E68A]" : "text-white"}`}
            >
              About Us
            </Link>
            <a
              onClick={() => {
                setMobileMenuOpen(false);
                setOpen(true);
              }}
              className="cursor-pointer font-bold text-white py-2 px-4 rounded hover:bg-gray-700"
            >
              Join as Creator
            </a>
            {status === "loading" ? (
              <div className="bg-white w-fit rounded-full px-4 py-2 transition">
                <Spinner />
              </div>
            ) : status === "unauthenticated" ? (
              <button onClick={() => void login()} className="cursor-pointer">
                <Image src="/images/login-button.svg" alt="Sign In" width={100} height={36} />
              </button>
            ) : (
              <WalletTooltip
                walletAddress={walletAddress}
                formattedWallet={formattedWallet}
                balance={0}
                onDisconnect={logout}
                email={session?.user?.email || ""}
              />
            )}
          </div>
        )}
      </nav>

      {/* Creator Modal */}
      <CreatorModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
};
