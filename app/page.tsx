'use client';
import React, { useState } from 'react';

export default function Home() {
  const [selectedDate, setSelectedDate] = useState(14);
  const [isBooked, setIsBooked] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState('');

  const slots = ['09:00', '10:30', '14:00', '15:30', '17:00'];

  const handleBooking = (slot) => {
    setSelectedSlot(slot);
    setIsBooked(true);
    // On simule une petite attente pour le côté "pro"
    setTimeout(() => setIsBooked(false), 4000);
  };

  return (
    <main className="min-h-screen bg-kine-light font-sans text-slate-800 scroll-smooth">
      {/* Fenêtre de confirmation (Modal) qui apparaît au clic */}
      {isBooked && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-kine-dark/20 backdrop-blur-sm">
          <div className="bg-white p-8 rounded-3xl shadow-2xl text-center animate-bounce border-2 border-kine-rose">
            <span className="text-4xl">🌸</span>
            <h4 className="text-xl font-bold text-kine-dark mt-4">
              C'est noté !
            </h4>
            <p className="text-gray-600 mt-2">
              Le créneau de {selectedSlot} a été simulé avec succès.
            </p>
          </div>
        </div>
      )}

      {/* Header avec lien vers l'ID #agenda */}
      <nav className="p-8 flex justify-between items-center bg-white/40 backdrop-blur-lg sticky top-0 z-10 border-b border-kine-soft">
        <div className="flex flex-col">
          <h1 className="text-2xl font-serif font-bold text-kine-dark italic">
            Un Instant Pour Soi
          </h1>
          <span className="text-xs uppercase tracking-[0.2em] text-kine-rose">
            Kinésithérapie & Bien-être
          </span>
        </div>
        <a
          href="#agenda"
          className="bg-kine-rose text-white px-8 py-3 rounded-full shadow-lg hover:shadow-kine-rose/30 transition-all font-medium"
        >
          Prendre RDV
        </a>
      </nav>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-kine-dark mb-6">
          Retrouvez l'équilibre <br />
          <span className="text-kine-rose/70 font-light">corps et esprit.</span>
        </h2>
        <div className="flex justify-center gap-4 mt-8">
          <div className="h-1 w-12 bg-kine-rose/30 rounded-full"></div>
          <div className="h-1 w-4 bg-kine-rose/30 rounded-full"></div>
        </div>
      </section>

      {/* Vidéos - Simples carrés roses pour l'instant */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <h3 className="text-xl font-semibold mb-8 text-kine-dark">
          L'expertise en mouvement
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="group relative aspect-[9/16] max-h-[400px] bg-white rounded-3xl overflow-hidden shadow-md border-4 border-white"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-kine-rose/20 to-transparent"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-white/80 rounded-full flex items-center justify-center text-kine-rose shadow-lg group-hover:scale-110 transition-transform cursor-pointer">
                  ▶
                </div>
              </div>
              <p className="absolute bottom-4 left-4 text-sm font-medium text-kine-dark">
                Soin bien-être #{i}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* L'Agenda interactif avec un ID pour le lien */}
      <section id="agenda" className="max-w-5xl mx-auto px-6 pb-32">
        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl border border-kine-soft flex flex-col md:flex-row gap-12">
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-kine-dark mb-6">
              Choisir une date
            </h3>
            <div className="grid grid-cols-7 gap-2">
              {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day) => (
                <div
                  key={day}
                  className="text-center text-xs font-bold text-gray-400 mb-2"
                >
                  {day}
                </div>
              ))}
              {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDate(day)}
                  className={`aspect-square rounded-xl flex items-center justify-center text-sm transition-all
                    ${
                      selectedDate === day
                        ? 'bg-kine-rose text-white shadow-md scale-110'
                        : 'hover:bg-kine-soft text-gray-600'
                    }
                  `}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div className="md:w-72 bg-kine-light rounded-2xl p-6">
            <h4 className="font-semibold text-kine-dark mb-4 text-center">
              Le {selectedDate} Décembre
            </h4>
            <div className="space-y-3">
              {slots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => handleBooking(slot)}
                  className="w-full py-3 bg-white rounded-xl border border-kine-soft text-kine-rose font-medium hover:border-kine-rose hover:bg-white shadow-sm transition-all active:scale-95"
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
