'use client';
import { CreatorModal, Footer } from '@/components';
import {
  AboutUsHeroSection,
  MissionVisionSection,
  HowEmpowerSection,
} from '@/components/about-us';
import { useState } from 'react';

/**
 * About Us page — introduces AlterFUN's mission, vision, and how it
 * empowers creators. Composed of three main sections plus a creator
 * sign-up modal triggered from the hero CTA.
 */
export default function AboutUs() {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-zinc-50 font-sans relative">
      <AboutUsHeroSection onJoinClick={() => setOpen(true)} />
      <MissionVisionSection />
      <HowEmpowerSection />
      <Footer />
      <CreatorModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
