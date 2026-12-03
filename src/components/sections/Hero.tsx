import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100dvh] flex items-end overflow-hidden"
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <motion.div className="absolute inset-0 z-0" style={{ y }}>
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/assets/dacf8509-3080-43eb-b543-ed979a7c0391.jpg"
          className="w-full h-full object-cover scale-110"
        >
          <source src="/assets/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540] via-[#0A2540]/70 to-[#0A2540]/20" />
        <div className="absolute inset-0" style={{ backgroundColor: 'rgba(10,37,64,0.45)' }} />
      </motion.div>

      <div className="absolute inset-0 z-[1] bg-noise pointer-events-none opacity-50" />

      <motion.div
        style={{ opacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 pb-16 md:pb-32"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.98] tracking-tight mb-6 md:mb-8">
            Where the Shore Becomes Home.
          </h1>
          <p className="font-sans text-white/80 text-base sm:text-lg leading-relaxed max-w-lg mb-8 md:mb-10">
            Tucked along the coast of Ditinagyan, Casiguran, Aurora, Golden 8 Beach Resort invites you to slow down and rediscover island life.
          </p>
          <div>
            <a
              href="tel:09552916249"
              aria-label="Call 0955-291-6249 to reserve"
              className="inline-flex items-center gap-3 bg-[#FBBF24] text-[#0A2540] px-8 sm:px-10 py-3.5 sm:py-4 rounded-2xl font-bold text-sm sm:text-base hover:bg-[#fcd34d] hover:-translate-y-0.5 active:translate-y-0 transition-[transform,background-color] shadow-2xl shadow-yellow-500/20"
            >
              <span>Call to reserve</span>
              <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
