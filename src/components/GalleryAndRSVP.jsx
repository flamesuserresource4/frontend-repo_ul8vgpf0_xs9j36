import React, { useMemo, useState } from 'react';

function Photo({ src, alt }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[rgba(212,175,55,0.35)]">
      <img src={src} alt={alt} className="w-full h-48 object-cover transition-transform duration-700 hover:scale-105" />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'linear-gradient(to top, rgba(0,0,0,0.25), rgba(0,0,0,0))'
      }} />
    </div>
  );
}

export default function GalleryAndRSVP() {
  const photos = useMemo(() => [
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520316585123-4f0a1a1c2c1e?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520856707909-75c4048cc82b?q=80&w=1600&auto=format&fit=crop'
  ], []);

  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState({ name: '', message: '', attend: 'yes' });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const newEntry = { ...form, id: Date.now() };
    setEntries((prev) => [newEntry, ...prev]);
    setForm({ name: '', message: '', attend: 'yes' });
  };

  return (
    <section className="relative px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl" style={{ fontFamily: 'cursive', color: '#E6C981' }}>Our Gallery</h2>
          <p className="text-[rgba(255,255,255,0.85)]">Moments of love and laughter</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-16">
          {photos.map((src, i) => (
            <Photo key={i} src={src} alt={`Prewedding ${i + 1}`} />
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="rounded-2xl border border-[rgba(212,175,55,0.45)] bg-[rgba(0,0,0,0.3)] p-6">
            <h3 className="text-2xl mb-4" style={{ fontFamily: 'cursive', color: '#E6C981' }}>Buku Tamu & RSVP</h3>
            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="block text-sm mb-1 text-[rgba(255,255,255,0.8)]">Nama</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full rounded-lg bg-[rgba(255,255,255,0.06)] border border-[rgba(212,175,55,0.35)] px-3 py-2 text-white placeholder:text-[rgba(255,255,255,0.5)] focus:outline-none focus:ring-2 focus:ring-[rgba(212,175,55,0.45)]"
                  placeholder="Nama Anda"
                />
              </div>
              <div>
                <label className="block text-sm mb-1 text-[rgba(255,255,255,0.8)]">Ucapan</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  rows={4}
                  className="w-full rounded-lg bg-[rgba(255,255,255,0.06)] border border-[rgba(212,175,55,0.35)] px-3 py-2 text-white placeholder:text-[rgba(255,255,255,0.5)] focus:outline-none focus:ring-2 focus:ring-[rgba(212,175,55,0.45)]"
                  placeholder="Tulis ucapan hangat Anda"
                />
              </div>
              <div>
                <label className="block text-sm mb-1 text-[rgba(255,255,255,0.8)]">Konfirmasi Kehadiran</label>
                <select
                  value={form.attend}
                  onChange={(e) => setForm((f) => ({ ...f, attend: e.target.value }))}
                  className="w-full rounded-lg bg-[rgba(255,255,255,0.06)] border border-[rgba(212,175,55,0.35)] px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[rgba(212,175,55,0.45)]"
                >
                  <option value="yes">Hadir</option>
                  <option value="maybe">Mungkin</option>
                  <option value="no">Tidak Hadir</option>
                </select>
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full px-5 py-2 text-[rgb(24,18,12)] font-semibold"
                style={{ background: 'linear-gradient(135deg, #D4AF37, #C8A05A)' }}
              >
                Kirim Ucapan
              </button>
            </form>
          </div>

          <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
            {entries.length === 0 && (
              <div className="text-[rgba(255,255,255,0.75)]">Belum ada ucapan. Jadilah yang pertama!</div>
            )}
            {entries.map((e) => (
              <div key={e.id} className="rounded-xl border border-[rgba(212,175,55,0.35)] bg-[rgba(0,0,0,0.25)] p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold" style={{ color: '#E6C981' }}>{e.name}</span>
                  <span className="text-xs text-[rgba(255,255,255,0.6)] capitalize">{e.attend === 'yes' ? 'Hadir' : e.attend === 'maybe' ? 'Mungkin' : 'Tidak Hadir'}</span>
                </div>
                {e.message && (
                  <p className="text-[rgba(255,255,255,0.85)] whitespace-pre-line">{e.message}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
