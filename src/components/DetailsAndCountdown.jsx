import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';

function TimeCard({ label, value }) {
  return (
    <div className="flex flex-col items-center justify-center w-20 h-24 sm:w-24 sm:h-28 rounded-xl border border-[rgba(212,175,55,0.45)] bg-[rgba(0,0,0,0.25)] backdrop-blur-sm text-[rgba(255,255,255,0.9)]">
      <div className="text-2xl sm:text-3xl font-semibold" style={{ color: '#E6C981' }}>{value}</div>
      <div className="text-xs sm:text-sm opacity-80">{label}</div>
    </div>
  );
}

export default function DetailsAndCountdown() {
  const eventDate = useMemo(() => new Date('2025-08-24T10:00:00+07:00'), []);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const now = new Date().getTime();
      const dist = eventDate.getTime() - now;
      if (dist <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      const days = Math.floor(dist / (1000 * 60 * 60 * 24));
      const hours = Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((dist % (1000 * 60)) / 1000);
      setTimeLeft({ days, hours, minutes, seconds });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [eventDate]);

  return (
    <section id="details" className="relative px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl mb-3" style={{ fontFamily: 'cursive', color: '#E6C981' }}>Our Special Day</h2>
          <p className="text-[rgba(255,255,255,0.85)]">With great pleasure, we invite you to share the joy as we begin our new life together.</p>
        </div>

        {/* Detail Cards */}
        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          <div className="rounded-2xl border border-[rgba(212,175,55,0.45)] bg-[rgba(0,0,0,0.3)] p-6">
            <div className="flex items-start gap-3 mb-4">
              <Calendar className="text-[rgba(230,201,129,1)]" size={22} />
              <div>
                <h3 className="text-xl text-[rgba(255,255,255,0.95)]">Akad/Pemberkatan</h3>
                <p className="text-[rgba(255,255,255,0.8)]">Sunday, 24 August 2025</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[rgba(255,255,255,0.8)]">
              <Clock size={18} className="text-[rgba(230,201,129,1)]" />
              <span>10:00 AM - 11:00 AM</span>
            </div>
            <div className="flex items-start gap-2 text-[rgba(255,255,255,0.8)] mt-2">
              <MapPin size={18} className="text-[rgba(230,201,129,1)] mt-0.5" />
              <span>Grand Aurora Ballroom, Jakarta</span>
            </div>
          </div>

          <div className="rounded-2xl border border-[rgba(212,175,55,0.45)] bg-[rgba(0,0,0,0.3)] p-6">
            <div className="flex items-start gap-3 mb-4">
              <Calendar className="text-[rgba(230,201,129,1)]" size={22} />
              <div>
                <h3 className="text-xl text-[rgba(255,255,255,0.95)]">Resepsi</h3>
                <p className="text-[rgba(255,255,255,0.8)]">Sunday, 24 August 2025</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[rgba(255,255,255,0.8)]">
              <Clock size={18} className="text-[rgba(230,201,129,1)]" />
              <span>12:00 PM - 3:00 PM</span>
            </div>
            <div className="flex items-start gap-2 text-[rgba(255,255,255,0.8)] mt-2">
              <MapPin size={18} className="text-[rgba(230,201,129,1)] mt-0.5" />
              <span>Grand Aurora Ballroom, Jakarta</span>
            </div>
          </div>
        </div>

        {/* Countdown */}
        <div className="text-center mb-4">
          <p className="mb-4 text-[rgba(255,255,255,0.85)]">Countdown to our big moment</p>
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <TimeCard label="Days" value={timeLeft.days} />
            <TimeCard label="Hours" value={timeLeft.hours} />
            <TimeCard label="Minutes" value={timeLeft.minutes} />
            <TimeCard label="Seconds" value={timeLeft.seconds} />
          </div>
        </div>
      </div>
    </section>
  );
}
