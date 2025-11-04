import React from 'react';

export default function CoverSection() {
  const scrollToInvitation = () => {
    const el = document.getElementById('details');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center px-6 py-20 overflow-hidden">
      {/* Ornamental frame */}
      <div className="absolute inset-8 rounded-[28px] border border-[rgba(212,175,55,0.55)] shadow-[0_0_0_1px_rgba(200,160,90,0.2)_inset]" />

      <div className="relative max-w-4xl text-center">
        <p className="tracking-[0.35em] uppercase text-[rgba(255,255,255,0.75)] mb-6">The Wedding Of</p>
        <h1
          className="text-5xl sm:text-6xl md:text-7xl mb-4 font-light"
          style={{
            fontFamily: 'cursive',
            color: '#E6C981',
            textShadow: '0 1px 12px rgba(212,175,55,0.18)'
          }}
        >
          Alex & Bella
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-[rgba(255,255,255,0.85)] font-serif">
          We joyfully invite you to celebrate our wedding day
        </p>

        {/* Date badge */}
        <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-[rgba(212,175,55,0.4)] px-5 py-2 text-[rgba(255,255,255,0.85)] bg-[rgba(0,0,0,0.2)] backdrop-blur-sm">
          <span className="text-[rgba(230,201,129,1)]">Sunday</span>
          <span className="h-1 w-1 rounded-full bg-[rgba(212,175,55,0.6)]" />
          <span>24 August 2025</span>
        </div>

        <div className="mt-10">
          <button
            onClick={scrollToInvitation}
            className="group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-[rgb(24,18,12)] font-semibold"
            style={{ background: 'linear-gradient(135deg, #D4AF37, #C8A05A)' }}
          >
            <span>Open Invitation</span>
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>
      </div>

      {/* Soft vignette */}
      <div className="pointer-events-none absolute inset-0" style={{
        background: 'radial-gradient(80% 60% at 50% 40%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.25) 70%, rgba(0,0,0,0.5) 100%)'
      }} />
    </section>
  );
}
