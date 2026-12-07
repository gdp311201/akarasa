import { SiteHeader } from '@/components/marketing/SiteHeader';
import { Hero } from '@/components/marketing/Hero';
import { Belief } from '@/components/marketing/Belief';
import { Process } from '@/components/marketing/Process';
import { Testimonials } from '@/components/marketing/Testimonials';
import { Packages } from '@/components/marketing/Packages';
import { DesignCollection } from '@/components/marketing/DesignCollection';
import { FAQ } from '@/components/marketing/FAQ';
import { SiteFooter } from '@/components/marketing/SiteFooter';
import { FloatingWhatsApp } from '@/components/marketing/FloatingWhatsApp';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Belief />
        <Process />
        <DesignCollection />
        <Testimonials />
        <Packages />
        <FAQ />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </>
  );
}
