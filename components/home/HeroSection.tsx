import Image from 'next/image';
import Link from 'next/link';

export function HeroSection() {
  return (
    <div
      className="bg-cover bg-no-repeat relative"
      style={{
        backgroundImage: "url('/assets/home/bg_home_mobile.png')",
        backgroundPosition: '77% top',
        imageResolution: '300dpi',
      }}
    >
      <div className="h-screen absolute bg-black/10 w-full" />
      <section className="relative h-screen flex items-end lg:items-center justify-center lg:justify-start max-w-7xl mx-auto ">
        <div className="w-full flex flex-col justify-center items-center lg:items-start mb-24 z-10 ">
          <p className="font-bold text-lg text-center text-white">
            Cara baru dukung karakter favoritmu
          </p>

          <p className="hidden lg:block font-dela-gothic-one sm:text-3xl lg:text-[32px] text-center lg:text-left leading-tight mt-1 text-2xl text-white ">
            Selesaikan <span className="text-accent">misinya</span>, Kumpulin
            <br />
            <span className="text-accent">koinnya</span>, sikat <span className="text-accent">Merch-nya</span>!
          </p>

          <p className="lg:hidden font-dela-gothic-one sm:text-3xl lg:text-[32px] text-center lg:text-left leading-tight mt-1 text-2xl text-white">
            Selesaikan <span className="text-accent">misinya</span>, Kumpulin <span className="text-accent">koinnya</span>, sikat
            <br />
            <span className="text-accent">Merch-nya</span>!
          </p>

          <Link
            href="/quests/1"
            className="mt-4 inline-block hover:scale-105 transition-transform"
          >
            <Image
              src="/images/claim-now.svg"
              alt="Claim Now"
              width={240}
              height={100}
              priority
              quality={80}
              style={{ width: 'auto', height: 'auto' }}
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
