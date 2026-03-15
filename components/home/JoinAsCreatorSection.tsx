'use client';

import { CreatorForm } from '@/components/organisms/CreatorForm';

export function JoinAsCreatorSection() {
  return (
    <section className="w-full bg-footer py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
        {/* Left — Illustration */}
        <div className="md:w-1/2 shrink-0">
          {/* should image with jirah */}
        </div>

        {/* Right — Creator Card */}
        <div className="w-full md:w-1/2 footer-creator border border-brand p-4 sm:p-6 md:p-8 rounded-[20px] flex flex-col gap-4">
          <CreatorForm variant="dark" />
        </div>
      </div>
    </section>
  );
}
