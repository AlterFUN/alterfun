import Image from 'next/image';
import Link from 'next/link';
import { shimmerBlur } from '@/utils/image';

export function LearnMoreSection() {
  return (
    <div className="bg-learn-more">
      <section className="h-80 max-w-7xl mx-auto w-full  flex flex-col items-center md:items-end justify-center p-4 sm:p-8 lg:p-12 gap-6 md:gap-12">
        <Image
          src="/images/logo_big.svg"
          alt="Logo"
          width={300}
          height={80}
          loading="lazy"
          quality={80}
          placeholder="blur"
          blurDataURL={shimmerBlur}
        />

        <div className="flex flex-col gap-2 sm:gap-4 items-center md:items-start text-center md:text-left">
          <p className="font-bold text-lg sm:text-xl md:text-2xl text-white">
            Kenalan lebih lanjut
          </p>
          <Link
            href="/about-us"
            className="cursor-pointer hover:scale-105 transition-transform"
          >
            <Image
              src="/images/cek_button.svg"
              alt="Cek Button"
              width={180}
              height={64}
              loading="lazy"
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
