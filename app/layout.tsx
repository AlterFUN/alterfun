import type { Metadata, Viewport } from 'next';
import { Nunito_Sans, Dela_Gothic_One } from 'next/font/google';
import './globals.css';
import { MainLayout } from '@/components/templates/MainLayout';
import { AccountProvider } from '@/providers/account-provider';
import { Analytics } from '@vercel/analytics/next';

const nunitoSans = Nunito_Sans({
  variable: '--font-nunito-sans',
  subsets: ['latin'],
});

const delaGothicOne = Dela_Gothic_One({
  variable: '--font-dela-gothic-one',
  subsets: ['latin'],
  weight: '400',
});

export const viewport: Viewport = {
  viewportFit: 'cover',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'AlterFUN',
  description:
    'Quest-based platform where fans support their favorite creators',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${nunitoSans.variable} ${delaGothicOne.variable} antialiased relative`}
      >
        <AccountProvider>
          <MainLayout>{children}</MainLayout>
        </AccountProvider>
        <Analytics />
      </body>
    </html>
  );
}
