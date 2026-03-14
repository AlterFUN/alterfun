'use client';
import Image from 'next/image';
import { CreatorModal, EmpowerCreatorsCard, Footer } from '@/components';
import { empowerCreatorsData } from '@/data/dummy';
import { shimmerBlur } from '@/utils/image';
import { useState } from 'react';

export default function AboutUs() {
  const [currentStep, setCurrentStep] = useState(1);
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-zinc-50 font-sans relative">
      <section className="h-[75vh] w-full px-4 sm:px-8 md:px-12 py-10 flex flex-col justify-center items-center">
        <div className="flex flex-col justify-center items-center gap-y-6 w-full max-w-4xl px-4 sm:px-8">
          {/* Logo */}
          <Image
            src="/images/logo_purple.svg"
            className="w-32 sm:w-40 md:w-48"
            alt="AlterFUN Logo"
            width={192}
            height={56}
            priority
            quality={80}
            placeholder="blur"
            blurDataURL={shimmerBlur}
          />

          {/* Title */}
          <p className="font-dela-gothic-one text-[16px] sm:text-[18px] md:text-[20px] text-black text-center">
            Designed to Support Creators
          </p>

          {/* Description */}
          <p className="text-muted text-sm sm:text-base md:text-lg text-center leading-relaxed">
            AlterFUN is a quest-based platform where fans support their favorite
            creators by completing real missions. No speculation. No confusing
            tech. Just meaningful contributions, real rewards, and stronger
            creator communities.
          </p>

          {/* Join Button */}
          <button onClick={() => setOpen(true)} className="mt-4 cursor-pointer">
            <Image
              src="/images/join_button.svg"
              alt="Join Button"
              width={160}
              height={48}
              loading="lazy"
              quality={80}
              placeholder="blur"
              blurDataURL={shimmerBlur}
            />
          </button>
        </div>
      </section>
      <section className="w-full min-h-[75vh] sm:min-h-[80vh] px-4 sm:px-8 md:px-12 py-10 flex flex-col justify-center items-center">
        <div className="flex flex-col justify-center items-center gap-y-6 w-full max-w-4xl px-4 sm:px-8">
          {/* Icon/Image */}
          <Image
            className="md:block hidden"
            src="/images/mission.svg"
            alt="Mission Icon"
            width={600}
            height={200}
            loading="lazy"
            quality={80}
            placeholder="blur"
            blurDataURL={shimmerBlur}
          />
          <Image
            className="md:hidden block"
            src="/images/mission_mobile.svg"
            alt="Mission Icon"
            width={300}
            height={150}
            loading="lazy"
            quality={80}
            placeholder="blur"
            blurDataURL={shimmerBlur}
          />

          {/* Title */}
          <p className="font-dela-gothic-one text-[16px] sm:text-[18px] md:text-[20px] text-black text-center">
            Our Mission & Vision
          </p>

          {/* Description */}
          <p className="text-muted text-sm sm:text-base md:text-lg text-center leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry&apos;s standard dummy
            text ever since the 1500s, when an unknown printer took a galley of
            type and scrambled it to make a type specimen book.
          </p>
        </div>
      </section>
      <section
        style={{ backgroundColor: '#140536' }}
        className="w-full bg-footer-about-us px-4 sm:px-8 md:px-16 py-10 sm:py-16 relative"
      >
        {/* Title & Empower Cards */}
        <div className="flex flex-col gap-6 w-full items-center justify-center mx-auto">
          <p className="text-center font-bold text-white font-dela-gothic-one text-[16px] sm:text-[18px] md:text-[20px] mb-6">
            How AlterFUN Empowers Creators
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {empowerCreatorsData.map((card) => (
              <EmpowerCreatorsCard key={card.number} textWhite {...card} />
            ))}
          </div>
        </div>

        {/* Background Image */}
        <div className="relative flex flex-col items-end justify-center mt-[60px]">
          <Image
            src="/images/footer_bg.svg"
            className="absolute top left-0 md:block hidden"
            alt="Footer Background"
            width={500}
            height={500}
            loading="lazy"
            quality={80}
            placeholder="blur"
            blurDataURL={shimmerBlur}
          />

          {/* Creator Card */}
          <div className="footer-creator border border-brand p-4 sm:p-6 md:p-8 rounded-[20px] z-10 flex flex-col gap-4 mx-4">
            {/* Header */}
            <p className="font-dela-gothic-one text-[18px] sm:text-xl md:text-2xl text-white">
              Gabung Sebagai Creator
            </p>
            <p className="text-[14px] sm:text-sm text-muted-lighter">
              Dapatkan dukungan modal, produksi merchandise, dan <br /> jaringan
              industri.
            </p>
            <Image
              src="/images/small_divider.svg"
              className="my-2 w-full"
              alt="Divider"
              width={500}
              height={2}
              loading="lazy"
              quality={80}
              placeholder="blur"
              blurDataURL={shimmerBlur}
            />

            {/* Steps */}
            <div className="flex md:justify-between items-center gap-4 sm:gap-2 mt-2 w-full">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className="flex sm:flex-row items-center gap-2 cursor-pointer"
                >
                  {currentStep > step ? (
                    <Image
                      src="/images/check_box.svg"
                      alt="Completed"
                      width={20}
                      height={20}
                      loading="lazy"
                      quality={80}
                      placeholder="blur"
                      blurDataURL={shimmerBlur}
                    />
                  ) : (
                    <div
                      className={`rounded-full h-5 w-5 flex justify-center items-center ${
                        currentStep === step ? 'bg-brand' : 'bg-white'
                      }`}
                      onClick={() => setCurrentStep(step)}
                    >
                      <p
                        className={`text-[12px] font-bold ${
                          currentStep === step ? 'text-white' : 'text-muted'
                        }`}
                      >
                        {step}
                      </p>
                    </div>
                  )}
                  <p className="md:block hidden text-[14px] sm:text-sm md:text-base text-white text-center sm:text-left">
                    {step === 1
                      ? 'Contact Info'
                      : step === 2
                        ? 'Channel'
                        : 'Profile'}
                  </p>
                  {step !== 3 && (
                    <Image
                      src="/images/arrow_right.svg"
                      alt="Arrow"
                      width={16}
                      height={16}
                      loading="lazy"
                      quality={80}
                      placeholder="blur"
                      blurDataURL={shimmerBlur}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Form */}
            <form className="w-full mt-4 flex flex-col gap-4">
              {currentStep === 1 && (
                <div className="flex flex-col gap-3">
                  {['Name', 'Username', 'Email'].map((label) => (
                    <div key={label} className="flex flex-col gap-1">
                      <label className="text-white text-sm md:text-base">
                        {label}
                      </label>
                      <input
                        className="w-full bg-white p-2 sm:p-3 rounded-md text-black outline-none"
                        type="text"
                        placeholder={`Input ${label.toLowerCase()}`}
                      />
                    </div>
                  ))}
                </div>
              )}

              {currentStep === 2 && (
                <div className="flex flex-col gap-3">
                  {[
                    'YouTube (Optional)',
                    'Twitch (Optional)',
                    'Twitter/X (Optional)',
                  ].map((label) => (
                    <div key={label} className="flex flex-col gap-1">
                      <label className="text-white text-sm md:text-base">
                        {label}
                      </label>
                      <input
                        className="w-full bg-white p-2 sm:p-3 rounded-md text-black outline-none"
                        type="text"
                        placeholder={`Input ${label.toLowerCase()}`}
                      />
                    </div>
                  ))}
                </div>
              )}

              {currentStep === 3 && (
                <div className="flex flex-col gap-4">
                  {/* Avatar Upload */}
                  <div className="flex flex-col sm:flex-row items-start gap-4">
                    <Image
                      src="/images/avatar.svg"
                      className="w-16 h-16 sm:w-20 sm:h-20"
                      alt="Avatar"
                      width={80}
                      height={80}
                      loading="lazy"
                      quality={80}
                      placeholder="blur"
                      blurDataURL={shimmerBlur}
                    />
                    <div className="flex flex-col gap-1">
                      <p className="font-bold text-white text-sm md:text-base">
                        Upload Image
                      </p>
                      <p className="text-white text-xs sm:text-sm">
                        Min 400x400px, PNG or JPEG
                      </p>
                      <button className="mt-2 sm:mt-4 bg-white text-muted rounded-md px-3 py-1 font-bold text-sm">
                        Upload
                      </button>
                    </div>
                  </div>

                  {/* Bio & Category */}
                  {['Short Bio', 'Category'].map((label) => (
                    <div key={label} className="flex flex-col gap-1">
                      <label className="text-white text-sm md:text-base">
                        {label}
                      </label>
                      <input
                        className="w-full bg-white p-2 sm:p-3 rounded-md text-black outline-none"
                        type="text"
                        placeholder={`Input ${label.toLowerCase()}`}
                      />
                    </div>
                  ))}

                  {/* Terms Checkbox */}
                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      className="w-5 h-5 rounded-md accent-brand"
                    />
                    <p className="text-white text-xs sm:text-sm">
                      I have read and agree to the Alterfun Creator
                      <br />
                      <span className="underline cursor-pointer">
                        Terms of Service.
                      </span>
                    </p>
                  </div>
                </div>
              )}

              {/* Next Button */}
              <div className="flex justify-center mt-6 sm:mt-8">
                <button
                  className="cursor-pointer"
                  onClick={(e) => {
                    e.preventDefault();
                    if (currentStep <= 2) setCurrentStep((prev) => prev + 1);
                  }}
                >
                  <Image
                    src="/images/next_button.svg"
                    alt="Next"
                    width={200}
                    height={48}
                    loading="lazy"
                    quality={80}
                    placeholder="blur"
                    blurDataURL={shimmerBlur}
                  />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
      <Footer />
      <CreatorModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
