import { motion } from 'framer-motion';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

const Navbar = () => {
  const { scrollToTop, scrollToSection } = useSmoothScroll();

  const navLinks = [
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Works', id: 'works' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50"
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        <button
          onClick={scrollToTop}
          className="text-lg md:text-xl font-medium tracking-tight hover:opacity-60 transition-opacity duration-300"
        >
          Lustra
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="nav-link"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => scrollToSection('contact')}
          className="btn-primary text-xs md:text-sm"
        >
          Book a Demo
        </button>
      </div>
    </motion.header>
  );
};

export default Navbar;
