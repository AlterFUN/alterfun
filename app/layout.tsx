import type { Metadata } from 'next';
import { Nunito_Sans, Dela_Gothic_One } from 'next/font/google';
import './globals.css';
import { MainLayout } from '@/components/templates/MainLayout';
import { AccountProvider } from '@/providers/account-provider';

const nunitoSans = Nunito_Sans({
  variable: '--font-nunito-sans',
  subsets: ['latin'],
  display: 'swap',
});

const delaGothicOne = Dela_Gothic_One({
  variable: '--font-dela-gothic-one',
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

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
      </body>
    </html>
  );
}
