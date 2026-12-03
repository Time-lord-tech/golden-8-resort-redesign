import { motion } from 'framer-motion';
import { TreePine, Waves, UtensilsCrossed } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-16 md:py-32 px-4 sm:px-6 bg-[--color-cream] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/assets/a4c91579-d589-489d-9968-1606a80913c1.jpg"
              alt="Family villa"
              loading="lazy"
              className="rounded-3xl object-cover h-64 w-full"
            />
            <img
              src="/assets/137b10b5-e357-4d34-99e5-f41b1e482a3c.jpg"
              alt="Teepee cottage"
              loading="lazy"
              className="rounded-3xl object-cover h-64 w-full mt-12"
            />
            <img
              src="/assets/ade0ac1b-116d-4a14-93e6-ad14d5662c12.jpg"
              alt="Beach scene"
              loading="lazy"
              className="rounded-3xl object-cover h-48 w-full"
            />
            <img
              src="/assets/dc211f6b-69a3-4fca-9fb7-703fb73faa53.jpg"
              alt="Resort grounds"
              loading="lazy"
              className="rounded-3xl object-cover h-48 w-full mt-6"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6 md:mb-8 text-[--color-ocean-deep]">
            A family refuge on the coast of Aurora.
          </h2>
          <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-5">
            Golden 8 Beach Resort was built with one purpose: to give families, groups of friends, and travelers a genuine escape from city life. Nestled in the quiet barangay of Ditinagyan, surrounded by coconut palms and the calm waters of Casiguran Bay, we offer the kind of rest that city hotels cannot replicate.
          </p>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-10">
            From humble beginnings as a family-owned beach property, we have grown into a full-service resort offering native teepee cottages, air-conditioned family villas, floating cottages, and authentic Filipino hospitality designed to make you feel right at home.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 border-t border-[#0A2540]/12 pt-6">
            {[
              { icon: <TreePine size={20} />, label: 'Native architecture' },
              { icon: <Waves size={20} />, label: 'Direct beach access' },
              { icon: <UtensilsCrossed size={20} />, label: 'Fresh local cuisine' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 text-[--color-ocean-deep]">
                <span className="text-yellow-700 shrink-0">{item.icon}</span>
                <span className="text-sm font-semibold">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
