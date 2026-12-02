import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Phone } from 'lucide-react';
import { galleryItems } from '../../data/resortData';

export default function StickyGridScroll() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const gridItems = galleryItems.slice(0, 12);

  const blockRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);

  useGSAP(() => {
    if (isMobile) return;
    if (!blockRef.current || !wrapperRef.current || !contentRef.current || !titleRef.current || !gridRef.current) return;

    const items = gsap.utils.toArray('.gallery__item') as HTMLElement[];
    if (items.length === 0) return;

    // Group items by column (3 columns)
    const numColumns = 3;
    const columns: HTMLElement[][] = Array.from({ length: numColumns }, () => []);
    items.forEach((item, index) => {
      columns[index % numColumns].push(item);
    });

    // Initial setups
    gsap.set([descRef.current, btnRef.current], { opacity: 0, pointerEvents: 'none' });

    // Calculate vertical center offset for title
    const dyTitle = (contentRef.current.offsetHeight - titleRef.current.offsetHeight) / 2;
    const titleOffsetY = (dyTitle / contentRef.current.offsetHeight) * 100;
    gsap.set(titleRef.current, { yPercent: titleOffsetY });

    // --- Timelines ---

    // 1. Grid Reveal Timeline
    const gridRevealTimeline = () => {
      const tl = gsap.timeline();
      const wh = window.innerHeight;
      const dy = wh - (wh - gridRef.current!.offsetHeight) / 2;

      columns.forEach((column, colIndex) => {
        const fromTop = colIndex % 2 === 0;
        tl.from(
          column,
          {
            y: dy * (fromTop ? -1 : 1),
            stagger: {
              each: 0.06,
              from: fromTop ? 'end' : 'start',
            },
            ease: 'power1.inOut',
          },
          'grid-reveal'
        );
      });
      return tl;
    };

    // 2. Grid Zoom Timeline
    const gridZoomTimeline = () => {
      const tl = gsap.timeline({ defaults: { duration: 1, ease: 'power3.inOut' } });
      tl.to(gridRef.current, { scale: 2.05 });
      tl.to(columns[0], { xPercent: -40 }, '<');
      tl.to(columns[2], { xPercent: 40 }, '<');
      tl.to(
        columns[1],
        {
          yPercent: (index) => (index < Math.floor(columns[1].length / 2) ? -1 : 1) * 40,
          duration: 0.5,
          ease: 'power1.inOut',
        },
        '-=0.5'
      );
      return tl;
    };

    // 3. Toggle Content
    const toggleContent = (isVisible: boolean) => {
      if (!titleRef.current || !descRef.current || !btnRef.current) return;
      gsap.timeline({ defaults: { overwrite: true } })
        .to(titleRef.current, {
          yPercent: isVisible ? 0 : titleOffsetY,
          duration: 0.7,
          ease: 'power2.inOut',
        })
        .to(
          [descRef.current, btnRef.current],
          {
            opacity: isVisible ? 1 : 0,
            duration: 0.4,
            ease: `power1.${isVisible ? 'inOut' : 'out'}`,
            pointerEvents: isVisible ? 'all' : 'none',
          },
          isVisible ? '-=90%' : '<'
        );
    };

    // Master Scroll-Driven Timeline
    const masterTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: blockRef.current,
        start: 'top 25%',
        end: 'bottom bottom',
        scrub: true,
      },
    });

    masterTimeline
      .add(gridRevealTimeline())
      .add(gridZoomTimeline(), '-=0.6')
      .add(() => toggleContent(masterTimeline.scrollTrigger?.direction === 1), '-=0.32');

    // Title entrance opacity
    gsap.from(titleRef.current, {
      opacity: 0,
      duration: 0.7,
      ease: 'power1.out',
      scrollTrigger: {
        trigger: blockRef.current,
        start: 'top 57%',
        toggleActions: 'play none none reset',
      },
    });

  }, { scope: blockRef, dependencies: [isMobile] });

  // Mobile fallback layout
  if (isMobile) {
    return (
      <section id="gallery" className="py-16 px-4 bg-[#0A2540] relative overflow-hidden">
        {/* Subtle glowing elements */}
        <div className="absolute top-1/4 -right-1/4 w-[250px] h-[250px] bg-yellow-400/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-1/4 -left-1/4 w-[250px] h-[250px] bg-yellow-400/5 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-xl mx-auto text-center mb-10">
          <span className="inline-flex items-center gap-2 text-yellow-400 text-[10px] uppercase tracking-[0.3em] font-bold mb-4">
            <span className="w-8 h-px bg-yellow-400" />
            Guest Moments
            <span className="w-8 h-px bg-yellow-400" />
          </span>
          <h2 className="font-serif text-3xl font-bold text-white leading-tight mb-4">
            Memories made at Golden 8.
          </h2>
          <p className="text-white/60 text-sm leading-relaxed">
            Take a peek at the smiles, celebrations, and gorgeous Aurora sunsets captured by our guests.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 max-w-2xl mx-auto">
          {gridItems.map((item, i) => (
            <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-white/5 group relative shadow-lg">
              <img
                src={item.photo.url}
                alt={item.photo.text}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#0A2540]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 text-center">
                <p className="text-white text-xs font-semibold leading-relaxed">
                  {item.photo.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="tel:09552916249"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-yellow-400 text-[#0A2540] font-bold text-sm hover:bg-yellow-500 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-yellow-400/10"
          >
            <Phone size={14} /> Call to Reserve Your Stay
          </a>
        </div>
      </section>
    );
  }

  // Desktop GSAP Sticky Grid Zoom Scroll layout
  return (
    <section ref={blockRef} id="gallery" className="block--main bg-[#0A2540]">
      <div ref={wrapperRef} className="block__wrapper">
        <div ref={contentRef} className="content">
          <h2 ref={titleRef} className="content__title text-white font-serif font-bold text-center">
            Memories Made at Golden 8.
          </h2>
          <p ref={descRef} className="content__description text-white/60 font-sans text-center mt-6">
            Take a peek at the smiles, celebrations, and gorgeous Aurora sunsets captured by our guests during their stay in Casiguran.
          </p>
          <a ref={btnRef} className="content__button inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-yellow-400 hover:bg-yellow-500 text-[#0A2540] font-bold transition-all shadow-xl shadow-yellow-400/20" href="tel:09552916249">
            <Phone size={16} /> Call to Reserve: 0955 291 6249
          </a>
        </div>
        <div className="gallery">
          <ul ref={gridRef} className="gallery__grid">
            {gridItems.map((item, i) => (
              <li key={i} className="gallery__item">
                <img className="gallery__image" src={item.photo.url} alt={item.photo.text} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
