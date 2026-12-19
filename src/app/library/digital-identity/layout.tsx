import type { ReactNode } from 'react';
import { Barlow_Condensed, Chivo, Space_Mono } from 'next/font/google';
import './dossier.css';

const display = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-dossier-display',
  display: 'swap',
});

const body = Chivo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dossier-body',
  display: 'swap',
});

const mono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-dossier-mono',
  display: 'swap',
});

export default function DigitalIdentityLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${display.variable} ${body.variable} ${mono.variable} id4d-dossier contents`}>
      {children}
    </div>
  );
}
