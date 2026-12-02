import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import Stats from './components/sections/Stats';
import About from './components/sections/About';
import StickyScroll from './components/sections/StickyScroll';
import Marquee from './components/sections/Marquee';
import Rooms from './components/sections/Rooms';
import Reviews from './components/sections/Reviews';
import StickyGridScroll from './components/sections/StickyGridScroll';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenis.on('scroll', ScrollTrigger.update);

    const updateScroll = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateScroll);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateScroll);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen selection:bg-yellow-400 selection:text-white">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <StickyScroll />
      <Marquee />
      <Rooms />
      <Reviews />
      <StickyGridScroll />
      <Contact />
      <Footer />
    </div>
  );
}
