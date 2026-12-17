import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Wraeclast | PoE2 Item Intelligence',
  description: 'Analyze Path of Exile 2 items, understand build synergy, and discover market value.',
};
export const viewport: Viewport = { themeColor: '#0b0a09', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
