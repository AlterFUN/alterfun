/**
 * About Us Page
 *
 * Company information page with three main sections:
 * - Hero: logo, tagline, description, join CTA
 * - Mission & Vision: company purpose statement
 * - Empower: how AlterFUN supports creators + registration form
 *
 * Components from @/components/about-us handle each section.
 */
'use client';

import { useState } from 'react';
import { CreatorModal, Footer } from '@/components';
import {
  AboutHeroSection,
  MissionVisionSection,
  EmpowerSection,
} from '@/components/about-us';

export default function AboutUs() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-zinc-50 font-sans relative">
      <AboutHeroSection onJoinClick={() => setOpen(true)} />
      <MissionVisionSection />
      <EmpowerSection />
      <Footer />
      <CreatorModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
