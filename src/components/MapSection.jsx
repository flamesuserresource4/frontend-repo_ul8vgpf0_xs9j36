import React from 'react';

export default function MapSection() {
  return (
    <section className="relative px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl" style={{ fontFamily: 'cursive', color: '#E6C981' }}>Find Us</h2>
          <p className="text-[rgba(255,255,255,0.8)]">We look forward to welcoming you</p>
        </div>
        <div className="rounded-2xl overflow-hidden border border-[rgba(212,175,55,0.45)] shadow-[0_0_0_1px_rgba(200,160,90,0.15)_inset] bg-[rgba(0,0,0,0.25)]">
          <div className="w-full h-[340px]">
            <iframe
              title="Venue Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.636028687685!2d106.82496467529954!3d-6.175387360495365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5c59f9a2f0b%3A0x3b92f7a2c43f7f1b!2sMonas!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="p-4 text-center text-[rgba(255,255,255,0.85)]">
            Grand Aurora Ballroom, Jakarta
          </div>
        </div>
      </div>
    </section>
  );
}
