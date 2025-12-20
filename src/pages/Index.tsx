import { useEffect } from 'react';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import SelectedWorks from '@/components/SelectedWorks';
import Services from '@/components/Services';
import Tailormade from '@/components/Tailormade';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  useSmoothScroll();

  useEffect(() => {
    document.title = 'Lustra Studio — Digital Agency';
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <SelectedWorks />
      <Services />
      <Tailormade />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
