import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, ArrowRight, CheckCircle2, PhoneCall, X } from 'lucide-react';
import { rooms, type Room } from '../../data/resortData';

export default function Rooms() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openRoomDialog = (room: Room) => {
    setSelectedRoom(room);
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  };

  const closeRoomDialog = () => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setSelectedRoom(null);
  };

  return (
    <section id="rooms" className="py-16 md:py-32 px-4 sm:px-6 bg-[--color-cream]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 md:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[--color-ocean-deep] max-w-xl">
            Find your perfect stay.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {rooms.map((room, i) => (
            <motion.article
              key={room.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white rounded-[2rem] overflow-hidden group border border-[#0A2540]/10"
              style={{ boxShadow: '0 6px 24px -8px rgba(10,37,64,0.1)' }}
            >
              <div className="h-52 sm:h-64 overflow-hidden relative">
                <img
                  src={room.img}
                  alt={`${room.title} at Golden 8 Beach Resort`}
                  width={900}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[--color-ocean-deep]">
                      {room.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 text-slate-600 text-sm font-medium">
                      <Users size={14} />
                      <span>{room.pax}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-serif text-xl font-bold text-[--color-ocean-deep] tabular-nums">
                      {room.price}
                    </span>
                    <span className="text-sm text-slate-600"> / night</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-7 border-y border-[#0A2540]/10 py-4">
                  {room.features.map((f) => (
                    <div key={f} className="text-sm text-slate-700">
                      {f}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => openRoomDialog(room)}
                    className="min-h-[44px] text-sm font-semibold text-[#0A2540]/80 hover:text-[#0A2540] transition-colors cursor-pointer"
                  >
                    View room details
                  </button>
                  <a
                    href="tel:09552916249"
                    aria-label={`Call 0955-291-6249 to reserve ${room.title}`}
                    className="min-h-[48px] px-6 inline-flex items-center justify-center gap-2 bg-[#FBBF24] text-[#0A2540] rounded-2xl font-bold text-sm hover:bg-[#fcd34d] transition-colors"
                  >
                    <span>Call to reserve</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        closedby="any"
        data-lenis-prevent
        aria-labelledby="g8-room-dialog-title"
        className="g8-room-dialog"
        onCancel={closeRoomDialog}
        onClose={() => setSelectedRoom(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeRoomDialog();
        }}
      >
        {selectedRoom && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-4">
              <div>
                <h3
                  id="g8-room-dialog-title"
                  className="font-serif text-2xl sm:text-3xl font-bold text-white"
                >
                  {selectedRoom.title}
                </h3>
                <p className="text-sm text-[#FBBF24] font-medium mt-1 tabular-nums">
                  {selectedRoom.pax} · {selectedRoom.price} / night
                </p>
              </div>
              <button
                type="button"
                onClick={closeRoomDialog}
                aria-label="Close room details"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/25 text-white hover:bg-white hover:text-[#0A2540] transition-colors cursor-pointer shrink-0"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-5 rounded-2xl overflow-hidden aspect-[16/10]">
              <img
                src={selectedRoom.img}
                alt={selectedRoom.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-5">
              <h4 className="text-sm text-[#FBBF24] font-semibold mb-3">
                Included features and amenities
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-base text-white/90">
                {selectedRoom.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-[#FBBF24] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
              <a
                href="#contact"
                onClick={closeRoomDialog}
                className="min-h-[44px] text-sm font-semibold text-white/80 hover:text-white inline-flex items-center transition-colors"
              >
                Send inquiry instead
              </a>
              <a
                href="tel:09552916249"
                className="min-h-[46px] px-6 rounded-xl bg-[#FBBF24] text-[#0A2540] text-sm font-bold inline-flex items-center gap-2 hover:bg-[#fcd34d] transition-colors"
              >
                <PhoneCall size={16} /> Call 0955-291-6249
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
