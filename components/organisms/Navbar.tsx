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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { login, logout, session, status } =
    useAccount();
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
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setOpen(true);
              }}
              className="cursor-pointer font-bold text-sm sm:text-base hover:text-purple-200 transition-colors"
            >
              Join as Creator
            </button>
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
              className="focus:outline-none font-bold text-sm text-white cursor-pointer"
            >
              Menu
            </button>
          </div>
        </div>

        {/* Mobile Menu — Full-screen overlay with decorative border */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[999999] md:hidden">
            {/* White background with decorative SVG border */}
            <div className="absolute inset-0 bg-[#FAFAFA]">
              <Image
                src="/images/modal_element.svg"
                alt=""
                fill
                className="object-cover pointer-events-none"
              />
            </div>

            {/* Header — Logo + Close */}
            <div className="relative z-10 flex items-center justify-between px-6 pt-6">
              <Image
                src="/images/logo_purple.svg"
                alt="AlterFUN"
                width={120}
                height={35}
              />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-10 h-10 rounded-full bg-[#844DFF] flex items-center justify-center cursor-pointer"
              >
                <X size={20} className="text-white" />
              </button>
            </div>

            {/* Menu items — centered */}
            <div className="relative z-10 flex flex-col items-center justify-center flex-1 h-[calc(100vh-160px)] gap-10">
              <Link
                onClick={() => setMobileMenuOpen(false)}
                href="/"
                className="font-dela-gothic-one text-xl text-black"
              >
                Home
              </Link>
              <Link
                onClick={() => setMobileMenuOpen(false)}
                href="/creators"
                className="font-dela-gothic-one text-xl text-black"
              >
                Creators
              </Link>
              <Link
                onClick={() => setMobileMenuOpen(false)}
                href="/merchandise"
                className="font-dela-gothic-one text-xl text-black"
              >
                Merchandise
              </Link>
              <Link
                onClick={() => setMobileMenuOpen(false)}
                href="/about-us"
                className="font-dela-gothic-one text-xl text-black"
              >
                About Us
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setOpen(true);
                }}
                className="font-dela-gothic-one text-xl text-black cursor-pointer"
              >
                Join as Creator
              </button>
            </div>

            {/* Bottom — Sign In button */}
            <div className="relative z-10 px-6 pb-8">
              {status === "loading" ? (
                <div className="flex justify-center">
                  <Spinner />
                </div>
              ) : status === "unauthenticated" ? (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    void login();
                  }}
                  className="w-full cursor-pointer"
                >
                  <Image
                    src="/images/login-button.svg"
                    alt="Sign In"
                    width={375}
                    height={48}
                    className="w-full"
                  />
                </button>
              ) : (
                <div className="flex justify-center">
                  <WalletTooltip
                    walletAddress={walletAddress}
                    formattedWallet={formattedWallet}
                    balance={0}
                    onDisconnect={() => {
                      setMobileMenuOpen(false);
                      logout();
                    }}
                    email={session?.user?.email || ""}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Creator Modal */}
      <CreatorModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
};
