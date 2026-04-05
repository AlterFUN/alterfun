import { Navbar } from '@/components/organisms/Navbar';
import { Toaster } from '@/providers/sonner';
import { Footer } from '../organisms';

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Toaster />
      <Footer />
    </>
  );
}
