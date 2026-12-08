import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'MCC | Master Cooking Control',
  description: 'Operational holding time and stock control workspace',
  manifest: '/manifest.webmanifest',
  themeColor: '#0b1220'
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
