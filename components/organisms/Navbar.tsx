'use client';
import { ButtonClose } from '@/components/atoms/ButtonClose';
import { LoginButton } from '@/components/atoms/LoginButton';
import { Spinner } from '@/components/atoms/Spinner';
import { WalletTooltip } from '@/components/molecules/WalletTooltip';
import { CreatorModal } from '@/components/organisms/CreatorModal';
import { LogoutConfirmModal } from '@/components/organisms/LogoutConfirmModal';
import { useAccount } from '@/hooks';
import { shimmerBlur } from '@/utils/image';
import { shortenAddress } from '@/utils/utils';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LoginButtonWhite } from '../atoms/LoginButtonWhite';

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const openMobileMenu = () => {
    setMobileMenuOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeMobileMenu = () => {
    setMobileMenuVisible(false);
    document.body.style.overflow = '';
    setTimeout(() => setMobileMenuOpen(false), 300);
  };

  useEffect(() => {
    if (mobileMenuOpen) {
      requestAnimationFrame(() =>
        requestAnimationFrame(() => setMobileMenuVisible(true)),
      );
    }
  }, [mobileMenuOpen]);
  const { login, logout, session, status } = useAccount();

  const handleLogoutRequest = () => {
    closeMobileMenu();
    setLogoutModalOpen(true);
  };

  const handleLogoutConfirm = () => {
    setLogoutModalOpen(false);
    logout();
  };
  const walletAddress = session?.user?.wallet_address ?? '';
  const formattedWallet = shortenAddress(walletAddress);
  const pathname = usePathname();

  const navLinkClass = (href: string) => {
    const isActive =
      href === '/' ? pathname === '/' : pathname.startsWith(href);
    return `cursor-pointer font-bold text-sm sm:text-base transition-colors ${
      isActive ? 'text-accent' : 'hover:text-purple-200'
    }`;
  };

  const mobileNavLinkClass = (href: string) => {
    const isActive =
      href === '/' ? pathname === '/' : pathname.startsWith(href);
    return `font-dela-gothic-one text-xl transition-colors ${
      isActive ? 'text-brand' : 'text-black'
    }`;
  };

  return (
    <div className="fixed z-30 w-full flex justify-center top-5 px-2 sm:px-4 ">
      <nav
        className={[
          ' z-30 relative py-4 px-4 sm:px-6 rounded-2xl flex items-center w-full max-w-7xl',
          pathname.startsWith('/creators') || pathname.startsWith('/creator')
            ? 'bg-white/30 rounded-xl px-2 sm:px-0'
            : 'navbar-css',
        ].join(' ')}
      >
        <div className="w-full backdrop-blur-sm rounded-xl bg-white/10 absolute h-full left-0" />
        {/* Decorative Stars */}
        <Image
          src="/images/left-star.svg"
          alt="Left star"
          className="absolute -left-1 sm:-left-3 top-1/2 -translate-y-1/2"
          width={24}
          height={24}
          quality={80}
          loading="lazy"
        />
        <Image
          src="/images/right-star.svg"
          alt="Right star"
          className="absolute -right-1 sm:-right-3 top-1/2 -translate-y-1/2"
          width={24}
          height={24}
          quality={80}
          loading="lazy"
        />

        {/* Main Content */}
        <div
          className={['flex justify-between items-center w-full z-30 '].join(
            ' ',
          )}
        >
          {/* Logo */}
          <Link href="/">
            <Image
              src="/images/logo.svg"
              alt="Logo alterfun"
              className="w-24 sm:w-32 md:w-36"
              width={144}
              height={40}
              quality={80}
              priority
            />
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-5 z-1000 text-white">
            <Link href="/" className={navLinkClass('/')}>
              Home
            </Link>
            <Link href="/creators" className={navLinkClass('/creators')}>
              Creators
            </Link>
            <Link href="/merchandise" className={navLinkClass('/merchandise')}>
              Merchandise
            </Link>
            <Link href="/about-us" className={navLinkClass('/about-us')}>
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
            {status === 'loading' ? (
              <div className="bg-white w-fit rounded-full px-4 py-2 transition">
                <Spinner />
              </div>
            ) : status === 'unauthenticated' ? (
              <LoginButtonWhite
                onClick={() => {
                  void login();
                }}
                label="Sign In"
              />
            ) : (
              <>
                {/* <Link href="/profile" className={navLinkClass('/profile')}>
                  Profile
                </Link> */}
                <WalletTooltip
                  walletAddress={walletAddress}
                  formattedWallet={formattedWallet}
                  balance={0}
                  onDisconnect={handleLogoutRequest}
                  email={session?.user?.email || ''}
                />
              </>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() =>
                mobileMenuOpen ? closeMobileMenu() : openMobileMenu()
              }
              className="focus:outline-none font-bold text-sm text-white cursor-pointer"
            >
              Menu
            </button>
          </div>
        </div>

        {/* Mobile Menu — Full-screen overlay with decorative border */}
        {mobileMenuOpen && (
          <div
            className={`fixed inset-0 z-50 md:hidden flex flex-col transition-all duration-300 ease-in-out ${
              mobileMenuVisible
                ? 'opacity-100 translate-y-0 bg-black/80'
                : 'opacity-0 -translate-y-4'
            }`}
            style={{
              backgroundImage: 'url(/assets/global/element.svg)',
              backgroundSize: '100%',
              backgroundRepeat: 'no-repeat',
            }}
          >
            {/* Header — Logo + Close */}
            <div className="relative z-10 flex items-center justify-between px-6 pt-6">
              <Image
                src="/images/logo_purple.svg"
                alt="AlterFUN"
                width={120}
                height={35}
                quality={80}
                loading="lazy"
                placeholder="blur"
                blurDataURL={shimmerBlur}
              />
              <ButtonClose onClick={closeMobileMenu} size={40} />
            </div>

            {/* Menu items — centered */}
            <div className="relative z-10 flex flex-col items-center justify-center flex-1 h-[calc(100vh-160px)] gap-10">
              <Link
                onClick={closeMobileMenu}
                href="/"
                className={mobileNavLinkClass('/')}
              >
                Home
              </Link>
              <Link
                onClick={closeMobileMenu}
                href="/creators"
                className={mobileNavLinkClass('/creators')}
              >
                Creators
              </Link>
              <Link
                onClick={closeMobileMenu}
                href="/merchandise"
                className={mobileNavLinkClass('/merchandise')}
              >
                Merchandise
              </Link>
              <Link
                onClick={closeMobileMenu}
                href="/about-us"
                className={mobileNavLinkClass('/about-us')}
              >
                About Us
              </Link>
              <button
                onClick={() => {
                  closeMobileMenu();
                  setOpen(true);
                }}
                className="font-dela-gothic-one text-xl text-black cursor-pointer"
              >
                Join as Creator
              </button>
              {status === 'authenticated' ? (
                <>
                  <Link
                    onClick={closeMobileMenu}
                    href="/profile"
                    className={[
                      mobileNavLinkClass('/profile'),
                      'font-dela-gothic-one',
                    ].join(' ')}
                  >
                    Go to Dashboard
                  </Link>

                  {/* Disconnect Button */}
                  <button
                    onClick={handleLogoutRequest}
                  >
                    <Image
                      src="/assets/global/button_logout.png"
                      alt="Logout"
                      width={320}
                      height={100}
                      quality={80}
                      loading="lazy"
                    />
                  </button>
                </>
              ) : (
                <div className="absolute bottom-24 px-6">
                  <LoginButton
                    onClick={() => {
                      closeMobileMenu();
                      void login();
                    }}
                    className="w-full h-12 absolute bottom-0"
                    label="Sign In"
                  />
                </div>
              )}
            </div>

            {/* Bottom — Sign In button */}
            <div className="hidden lg:block relative z-10 px-6 pb-8">
              {status === 'loading' ? (
                <div className="flex justify-center">
                  <Spinner />
                </div>
              ) : status === 'unauthenticated' ? (
                <LoginButton
                  onClick={() => {
                    closeMobileMenu();
                    void login();
                  }}
                  className="w-full h-12"
                  label="Login"
                />
              ) : (
                <div className="flex justify-center">
                  <WalletTooltip
                    walletAddress={walletAddress}
                    formattedWallet={formattedWallet}
                    balance={0}
                    onDisconnect={handleLogoutRequest}
                    email={session?.user?.email || ''}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Creator Modal */}
      <CreatorModal open={open} onClose={() => setOpen(false)} />

      {/* Logout Confirmation Modal */}
      <LogoutConfirmModal
        open={logoutModalOpen}
        onConfirm={handleLogoutConfirm}
        onCancel={() => setLogoutModalOpen(false)}
      />
    </div>
  );
};
