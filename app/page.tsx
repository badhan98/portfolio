'use client';

import dynamic from 'next/dynamic';

// Lazy load components (prevents SSR crashes on Vercel)
const ScrollyCanvas = dynamic(() => import('@/components/ScrollyCanvas'), { ssr: false });
const Projects = dynamic(() => import('@/components/Projects'), { ssr: false });
const Details = dynamic(() => import('@/components/Details'), { ssr: false });
const Footer = dynamic(() => import('@/components/Footer'), { ssr: false });

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen font-inter antialiased text-white selection:bg-emerald-500/30 selection:text-emerald-100">

      {/* Fallback content if components fail */}
      <div className="hidden">
        <h1>Portfolio Loaded</h1>
      </div>

      {/* Sections */}
      <section>
        <ScrollyCanvas />
      </section>

      <section>
        <Details />
      </section>

      <section>
        <Projects />
      </section>

      <section>
        <Footer />
      </section>

    </main>
  );
}