import './globals.css';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hello App',
  description: 'A simple Next.js application',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
        {children}
      </body>
    </html>
  );
}
