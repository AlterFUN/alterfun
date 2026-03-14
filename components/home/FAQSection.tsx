'use client';
import Image from 'next/image';
import { useState } from 'react';
import { shimmerBlur } from '@/utils/image';
import { faqItems } from '@/data/dummy';

export function FAQSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="px-4 sm:px-8 md:px-16 lg:px-20 py-8 sm:py-12 flex flex-col items-center gap-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center gap-2 sm:gap-4 text-center">
        <p className="font-dela-gothic-one text-black text-lg sm:text-xl md:text-2xl lg:text-3xl">
          Frequently Asked Questions
        </p>
        <p className="text-muted text-sm sm:text-base md:text-lg max-w-125">
          Lorem Ipsum dummy text
        </p>
        <Image
          src="/images/medium_divider.svg"
          className="my-2 w-full max-w-50"
          alt="Divider"
          width={200}
          height={2}
          loading="lazy"
          quality={80}
          placeholder="blur"
          blurDataURL={shimmerBlur}
        />
      </div>

      {/* FAQ List */}
      <div className="w-full max-w-211.5 flex flex-col gap-4">
        {faqItems.map((faq, index) => {
          const isOpen = openFaq === index;
          return (
            <div
              key={index}
              className={`w-full transition-all duration-300 rounded-lg ${isOpen ? ' bg-zinc-100' : ' bg-zinc-50/5'}`}
            >
              {/* Question */}
              <div
                onClick={() => setOpenFaq(isOpen ? null : index)}
                className={`${isOpen ? 'bg-muted-bg rounded-t-[10px] border-zinc-200' : 'rounded-[10px] border border-zinc-200'} cursor-pointer w-full py-4 px-4 flex items-center gap-3 select-none transition-all duration-300`}
              >
                <Image
                  src={isOpen ? '/images/subtract.svg' : '/images/add.svg'}
                  className="transition-transform duration-300 shrink-0"
                  alt={isOpen ? 'Collapse' : 'Expand'}
                  width={24}
                  height={24}
                  loading="lazy"
                  quality={80}
                  placeholder="blur"
                  blurDataURL={shimmerBlur}
                />
                <p
                  className={`font-bold text-sm sm:text-base md:text-lg ${isOpen ? 'text-black' : 'text-brand'}`}
                >
                  {faq.question}
                </p>
              </div>

              {/* Answer with smooth animation */}
              <div
                className="overflow-hidden transition-all duration-300 ease-in-out"
                style={{
                  display: 'grid',
                  gridTemplateRows: isOpen ? '1fr' : '0fr',
                  transition: 'grid-template-rows 300ms ease-in-out',
                }}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="px-4 pb-4 pt-1 flex items-start gap-3 bg-muted-bg rounded-b-[10px]">
                    <Image
                      src="/images/add.svg"
                      className="invisible shrink-0"
                      alt=""
                      width={24}
                      height={24}
                      loading="lazy"
                      quality={80}
                      placeholder="blur"
                      blurDataURL={shimmerBlur}
                    />
                    <p className="text-[14px] sm:text-sm md:text-base text-muted">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
