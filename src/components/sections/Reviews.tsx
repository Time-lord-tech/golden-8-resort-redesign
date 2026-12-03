import { motion } from 'framer-motion';
import { reviews } from '../../data/resortData';

export default function Reviews() {
  return (
    <section id="reviews" className="py-16 md:py-32 px-4 sm:px-6" style={{ backgroundColor: '#0A2540' }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16 max-w-2xl">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Guests who stayed, tell it best.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="border-t border-white/20 pt-6 flex flex-col justify-between gap-6"
            >
              <blockquote className="text-white/85 text-base leading-relaxed font-sans">
                &ldquo;{r.text}&rdquo;
              </blockquote>
              <figcaption className="font-semibold text-[#FBBF24] text-sm">
                {r.name}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
