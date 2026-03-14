import Image from 'next/image';
import Link from 'next/link';
import { shimmerBlur } from '@/utils/image';

export function HeroSection() {
  return (
    <div
      className="bg-cover bg-no-repeat"
      style={{
        backgroundImage: "url('/assets/home/bg_home_mobile.png')",
        backgroundPosition: '77% top',
      }}
    >
      <section className="h-screen w-full flex items-end justify-center max-w-7xl mx-auto">
        <div className="h-screen absolute bg-black/40 w-full" />
        <div className="max-w-xl flex flex-col justify-center items-center mb-24 z-10">
          <p className="font-bold text-lg text-center text-white">
            Cara baru dukung karakter favoritmu
          </p>

          <p className="font-dela-gothic-one sm:text-3xl lg:text-4xl text-center leading-tight mt-1 text-2xl text-white">
            Selesaikan misinya,
            <br />
            Kumpulin koinnya, sikat
            <br />
            Merch-nya!
          </p>

          <Link
            href="/quests/1"
            className="mt-4 inline-block hover:scale-105 transition-transform"
          >
            <Image
              src="/images/claim-now.svg"
              className=""
              alt="Claim Now"
              width={240}
              height={100}
              priority
              quality={80}
              placeholder="blur"
              blurDataURL={shimmerBlur}
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
