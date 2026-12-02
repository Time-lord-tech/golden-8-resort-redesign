import { useEffect, useRef, useState } from 'react';
import { Phone } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { amenities } from '../../data/resortData';

export default function StickyScroll() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const triggerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (isMobile) return;
    if (!triggerRef.current || !containerRef.current) return;

    const textSlides = gsap.utils.toArray('.amenity-text-slide') as HTMLElement[];
    const imageSlides = gsap.utils.toArray('.amenity-image-slide') as HTMLElement[];
    const progressDots = gsap.utils.toArray('.amenity-dot') as HTMLElement[];
    const numSlides = amenities.length;

    // Initial state: first slide active, others hidden
    gsap.set(textSlides.slice(1), { opacity: 0, yPercent: 40, pointerEvents: 'none' });
    gsap.set(imageSlides.slice(1), { opacity: 0, scale: 1.04 });

    gsap.set(textSlides[0], { opacity: 1, yPercent: 0, pointerEvents: 'auto' });
    gsap.set(imageSlides[0], { opacity: 1, scale: 1 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        snap: {
          snapTo: 1 / (numSlides - 1),
          duration: { min: 0.15, max: 0.35 },
          delay: 0.05,
          ease: 'power1.inOut',
        },
      },
    });

    // Animate transition between each slide pair
    for (let i = 0; i < numSlides - 1; i++) {
      const stepDuration = 1;
      const overlapStart = i + 0.1;

      // Slide i exits
      tl.to(textSlides[i], {
        opacity: 0,
        yPercent: -40,
        pointerEvents: 'none',
        duration: stepDuration,
        ease: 'power1.inOut'
      }, i)
      .to(imageSlides[i], {
        opacity: 0,
        scale: 0.96,
        duration: stepDuration,
        ease: 'power1.inOut'
      }, i)
      .to(progressDots[i], {
        width: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        duration: stepDuration,
        ease: 'power1.inOut'
      }, i)

      // Slide i+1 enters
      .to(textSlides[i + 1], {
        opacity: 1,
        yPercent: 0,
        pointerEvents: 'auto',
        duration: stepDuration,
        ease: 'power1.inOut'
      }, overlapStart)
      .to(imageSlides[i + 1], {
        opacity: 1,
        scale: 1,
        duration: stepDuration,
        ease: 'power1.inOut'
      }, overlapStart)
      .to(progressDots[i + 1], {
        width: 32,
        backgroundColor: '#D4A843', // gold brand color
        duration: stepDuration,
        ease: 'power1.inOut'
      }, overlapStart);
    }
  }, { scope: triggerRef, dependencies: [isMobile] });

  // Mobile: Card-based layout
  if (isMobile) {
    return (
      <section id="amenities" className="py-16 px-4 bg-[#0A2540] relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-1/4 -left-1/4 w-[300px] h-[300px] bg-yellow-400/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 -right-1/4 w-[300px] h-[300px] bg-yellow-400/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-xl mx-auto">
          <span className="inline-flex items-center gap-2 text-yellow-400 text-[10px] uppercase tracking-[0.3em] font-bold mb-4">
            <span className="w-8 h-px bg-yellow-400" />
            Features & Amenities
          </span>
          <h2 className="font-serif text-3xl font-bold text-white leading-tight mb-8">
            Every reason to stay a little longer.
          </h2>

          <div className="flex flex-col gap-8">
            {amenities.map((item, i) => (
              <div
                key={i}
                className="bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-md"
              >
                <div className="h-56 relative overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-5 right-5">
                    <span className="block text-yellow-400 text-[9px] uppercase tracking-[0.3em] font-bold mb-1">
                      {item.subtitle}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-white leading-tight">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-white/60 text-sm leading-relaxed mb-6">
                    {item.desc}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-yellow-400/20 text-yellow-400 text-xs font-semibold bg-yellow-400/5">
                      <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                      {item.tag}
                    </div>
                    <a
                      href="tel:09552916249"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-400 text-[#0A2540] text-xs font-bold hover:bg-yellow-500 transition-all"
                    >
                      <Phone size={12} /> Call to Reserve
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Desktop: GSAP-Scrubbed Sticky Slide Layout
  return (
    <div ref={triggerRef} id="amenities" className="relative bg-[#0A2540]" style={{ height: `${amenities.length * 100}vh` }}>
      <div ref={containerRef} className="sticky top-0 h-screen w-full flex overflow-hidden">
        
        {/* Left Side: Staged Text Slide Panel */}
        <div className="w-1/2 h-full flex flex-col justify-center px-20 relative z-10">
          
          {/* Header sits static at top left */}
          <div className="absolute top-20 left-20">
            <span className="section-label text-yellow-400 flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] font-bold">
              <span className="section-label-line bg-yellow-400 w-8 h-px" />
              Features & Amenities
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mt-4 leading-tight max-w-xl">
              Every reason to stay a little longer.
            </h2>
          </div>

          {/* Absolute stacked content blocks */}
          <div className="relative w-full h-[320px]">
            {amenities.map((item, i) => (
              <div
                key={i}
                className="amenity-text-slide absolute inset-0 flex flex-col justify-center"
              >
                <span className="service-subtitle text-yellow-400 text-[10px] uppercase tracking-[0.3em] font-bold block mb-4">
                  {item.subtitle}
                </span>
                <h3 className="service-title text-white font-serif text-3xl md:text-4xl font-bold mb-6 leading-tight">
                  {item.title}
                </h3>
                <p className="service-desc text-white/60 text-base md:text-lg leading-relaxed mb-8 max-w-md">
                  {item.desc}
                </p>

                <div className="flex items-center gap-6">
                  {/* Detail Tag */}
                  <div className="service-price-tag inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-400/30 text-yellow-400 text-sm font-semibold bg-yellow-400/5">
                    <span className="service-price-dot w-2 h-2 rounded-full bg-yellow-400" />
                    {item.tag}
                  </div>

                  {/* Reserve Button */}
                  <a
                    href="tel:09552916249"
                    className="service-learn-more-btn flex items-center gap-2 px-6 py-2.5 bg-yellow-400 hover:bg-yellow-500 text-[#0A2540] font-bold rounded-full text-sm shadow-lg shadow-yellow-400/10 cursor-pointer transition-all hover:scale-105 active:scale-95"
                  >
                    Call to Reserve <Phone size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Static progress dots at bottom */}
          <div className="absolute bottom-20 left-20 flex gap-2">
            {amenities.map((_, i) => (
              <div
                key={i}
                className="amenity-dot h-1 rounded-full bg-white/20"
                style={{
                  width: i === 0 ? 32 : 8,
                  backgroundColor: i === 0 ? '#D4A843' : 'rgba(255, 255, 255, 0.2)',
                }}
              />
            ))}
          </div>
        </div>

        {/* Right Side: Staged Image Slide Panel */}
        <div className="w-1/2 h-full relative overflow-hidden bg-slate-950">
          {amenities.map((item, i) => (
            <div
              key={i}
              className="amenity-image-slide absolute inset-0 w-full h-full"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="services-image-gradient absolute inset-0 bg-gradient-to-r from-[#0A2540] via-[#0A2540]/30 to-transparent z-1" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
