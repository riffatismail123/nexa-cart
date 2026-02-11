import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import { StoreProvider } from '@/context/StoreContext';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`
          ${geistSans.variable} ${geistMono.variable} antialiased
          min-h-screen
          bg-linear-to-br from-zinc-950 via-zinc-900 to-indigo-950
          text-white
        `}
      >
        {/* Floating background blobs */}
        <div className="fixed inset-0 -z-50">
          <div className="absolute top-[-20%] left-[-20%] h-125 w-125 bg-indigo-600/20 blur-[120px]" />
          <div className="absolute bottom-[-20%] right-[-20%] h-125 w-125 bg-fuchsia-600/20 blur-[120px]" />
        </div>

        <StoreProvider>
          <Navbar />
          <main className="relative z-10">{children}</main>
        </StoreProvider>
      </body>
    </html>
  );
}
