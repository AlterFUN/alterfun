import { Creator } from '@/types';
import Image from 'next/image';
import Link from 'next/link';

export function HeroSection({ creators }: { creators?: Creator | null }) {
  return (
    <div
      className="bg-cover bg-no-repeat relative h-[100svh] lg:h-screen"
      style={{
        backgroundImage: "url('/assets/home/backgroundHome.png')",
        backgroundPosition: '77% top',
        imageResolution: '300dpi',
      }}
    >
      <div className="h-full absolute bg-linear-to-b from-0% to-black/80 w-full" />
      <section className="relative h-full flex flex-col-reverse justify-end lg:justify-start items-center lg:flex-row lg:items-center  max-w-7xl mx-auto pb-[5svh] lg:pb-0 pt-[8svh] lg:pt-0">
        {/* Typohraphy */}
        <div className="w-full shrink-0 flex flex-col justify-center items-center lg:items-start z-10 px-4 lg:px-12 mt-4 lg:mt-0 lg:mb-24 lg:w-1/2">
          <Image
            src="/images/logo.svg"
            alt="Logo alterfun"
            className="w-36 md:w-52 mb-3 lg:mb-12"
            width={200}
            height={100}
            quality={80}
            priority
          />
          <p className="font-bold text-sm sm:text-lg text-center text-white">
            Cara Baru Dukung Creator Favoritmu:
          </p>

          <p className="hidden lg:block font-dela-gothic-one sm:text-3xl lg:text-[40px] text-center lg:text-left leading-tight mt-1 text-2xl text-white ">
            Selesaikan <span className="text-accent">misinya</span>,
            <br />
            Kumpulin <span className="text-accent">koinnya</span>,
            <br />
            Sikat <span className="text-accent">Merch-nya</span>!
          </p>

          <p className="lg:hidden font-dela-gothic-one text-[26px] sm:text-[32px] text-center lg:text-left leading-tight mt-1 text-white">
            Selesaikan <span className="text-accent">misinya,</span> Kumpulin{' '}
            <span className="text-accent">koinnya,</span> Sikat{' '}
            <span className="text-accent">Merch-nya!</span>
          </p>

          <Link
            href={`/creators/${creators?.documentId || '1'}`}
            className="mt-4 lg:mt-12 inline-block hover:scale-105 transition-transform"
          >
            <Image
              src="/assets/home/btn-lihat-creator.png"
              alt="Claim Now"
              width={240}
              height={100}
              priority
              quality={80}
              className="w-48 sm:w-60 lg:w-auto h-auto"
            />
          </Link>
        </div>

        {/* Hero Banner */}
        <div className="flex-1 min-h-0 w-full flex justify-center items-end lg:items-center lg:w-1/2 lg:mr-14">
          <Image
            src="/assets/home/hero-banner.png"
            alt="Hero Character"
            width={1000}
            height={1000}
            priority
            className="max-h-full w-auto object-contain object-bottom lg:object-center -right-6 lg:right-0 relative"
          />
        </div>
      </section>
    </div>
  );
}
