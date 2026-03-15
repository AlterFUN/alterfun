import Image from 'next/image';
import Link from 'next/link';

export default function ExchangeSuccessHeroSection() {
  return (
    <section className="flex flex-col items-center justify-center px-4 py-12 sm:py-16 max-w-7xl mx-auto text-center">
      <div className="w-32 h-32 sm:w-40 sm:h-40 bg-gray-200 rounded-2xl mb-6" />

      <h1 className="font-dela-gothic-one text-xl sm:text-2xl text-black mb-3">
        Exchange Successful!
      </h1>
      <p className="text-sm sm:text-base text-muted leading-relaxed mb-8 max-w-md">
        Thank you for your exchange. Your merchandise has been successfully
        processed and will be prepared for shipment shortly. The details have
        been sent to your email.
      </p>

      <Link href="/profile" className="relative h-12 cursor-pointer">
        <Image
          src="/assets/merchandise/dashboard.svg"
          alt="Go to Dashboard"
          width={320}
          height={200}
          quality={80}
          className="h-12 w-auto"
        />
      </Link>
    </section>
  );
}
