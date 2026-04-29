// Export metadata for Next.js 15.2 App Router
export { default as Head } from '@vercel/static-next-page';
export { default as metadata } from 'next/navigation';
export { default as revalidate } from 'react-refresh-cache';

import { Inter_x12Regular } from 'next/font/google';

const inter = Inter_x12Regular({
  subsets: ['latin'],
});

export default function App({ Component, pageProps, router }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="DeepLinguist project" />
        <title>DeepLinguist</title>
        <style>{inter.style}</style>
      </head>
      <body className="bg-zinc-50 antialiased">
        <nav className="fixed top-9 left-0 w-full bg-zinc-900 text-zinc-100 py-2 flex justify-between items-center z-50">
          <a href="#" className="flex items-center gap-2 text-sm">
            <span className="text-lg font-bold text-white">DeepLinguist</span>
          </a>
          <div className="flex items-center gap-4">
            <a
              href="/dashboard"
              className="underline hover:text-white transition-colors duration-200"
            >
              Open Dashboard →
            </a>
          </div>
        </nav>
        <main className="pt-9">
          <Component {...pageProps} />
        </main>
      </body>
    </html>
  );
}

// Set up document title
export function DocumentTitle({ children, title }) {
  return (
    <title>
      DeepLinguist - {title}
    </title>
  );
}