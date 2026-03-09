import { Navbar } from "@/components/organisms/Navbar";
import { Toaster } from "@/providers/sonner";

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Toaster />
    </>
  );
}
