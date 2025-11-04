import React from 'react';
import CoverSection from './components/CoverSection.jsx';
import DetailsAndCountdown from './components/DetailsAndCountdown.jsx';
import MapSection from './components/MapSection.jsx';
import GalleryAndRSVP from './components/GalleryAndRSVP.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-[rgb(24,18,12)] text-ivory font-serif">
      {/* Subtle luxury gradient background overlay */}
      <div className="fixed inset-0 -z-0 pointer-events-none" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(110,78,40,0.25)] via-[rgba(42,30,20,0.6)] to-[rgba(24,18,12,1)]" />
        <div className="absolute inset-0" style={{
          backgroundImage:
            'radial-gradient(1000px 400px at 20% 0%, rgba(212,175,55,0.08) 0%, rgba(212,175,55,0) 60%), radial-gradient(800px 300px at 80% 100%, rgba(200,160,90,0.08) 0%, rgba(200,160,90,0) 60%)',
        }} />
      </div>

      <main className="relative z-10">
        <CoverSection />
        <DetailsAndCountdown />
        <MapSection />
        <GalleryAndRSVP />
      </main>

      <footer className="relative z-10 text-center py-10 text-sm text-[rgba(255,255,255,0.7)]">
        © {new Date().getFullYear()} Alex & Bella Wedding. With love and gratitude.
      </footer>
    </div>
  );
}
