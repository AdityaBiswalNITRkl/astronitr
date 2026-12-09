import './landing.css';
import HeroSection from '@/components/HeroSection';
import MarqueeStrip from '@/components/home/MarqueeStrip';
import AboutEditorial from '@/components/home/AboutEditorial';
import WhatWeDo from '@/components/home/WhatWeDo';
import SkyShowcase from '@/components/home/SkyShowcase';
import CtaBand from '@/components/home/CtaBand';
import EventsPreview from '@/components/home/EventsPreview';
import BlogsPreview from '@/components/home/BlogsPreview';
import NewsSection from '@/components/home/NewsSection';
import ContactSection from '@/components/home/ContactSection';

export default function Home() {
  return (
    <main className="relative">
      <HeroSection />
      <MarqueeStrip />
      <AboutEditorial />
      <WhatWeDo />
      <section id="events" className="relative z-10">
        <EventsPreview />
      </section>
      <section id="gallery" className="relative z-10">
        <SkyShowcase />
      </section>
      <section id="blog" className="relative z-10">
        <BlogsPreview />
      </section>
      <NewsSection />
      <CtaBand />
      <section id="contact" className="relative z-10">
        <ContactSection />
      </section>
    </main>
  );
}
