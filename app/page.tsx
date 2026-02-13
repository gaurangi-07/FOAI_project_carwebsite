'use client';

import { useRef } from 'react';
import { useScroll } from 'framer-motion';
import Navbar from '@/components/Navbar';
import TourbillonScrollCanvas from '@/components/TourbillonScrollCanvas';
import TourbillonExperience from '@/components/TourbillonExperience';

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <main className="bg-bugatti-black relative">
      <Navbar />

      {/* Scroll Container: 500vh for scroll distance */}
      <section ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Layer 0: Canvas (Background) */}
          <div className="absolute inset-0 z-0">
            <TourbillonScrollCanvas
              scrollYProgress={scrollYProgress}
              totalFrames={181}
              imageFolderPath="/images/sequence"
            />
          </div>

          {/* Layer 10: HUD Experience (Foreground) */}
          <div className="absolute inset-0 z-10 pointer-events-none">
            <TourbillonExperience scrollYProgress={scrollYProgress} />
          </div>
        </div>
      </section>

      {/* Footer / Specs Grid Placeholder */}
      <div className="relative z-20 bg-bugatti-black py-24 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div>
            <h3 className="text-xl font-orbitron text-bugatti-blue mb-4">MOLSHEIM</h3>
            <p className="text-gray-400 font-rajdhani">Designed and manufactured at the Bugatti Atelier in France.</p>
          </div>
          <div>
            <h3 className="text-xl font-orbitron text-bugatti-blue mb-4">LIMITED</h3>
            <p className="text-gray-400 font-rajdhani">Only 250 units will be produced worldwide.</p>
          </div>
          <div>
            <h3 className="text-xl font-orbitron text-bugatti-blue mb-4">CONTACT</h3>
            <p className="text-gray-400 font-rajdhani">inquire@bugatti.com</p>
          </div>
        </div>
        <div className="mt-24 text-center">
          <p className="text-xs text-gray-600 font-rajdhani uppercase tracking-widest">© 2026 Bugatti Automobiles S.A.S.</p>
        </div>
      </div>
    </main>
  );
}
