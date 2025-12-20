import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';

const Navbar = () => {
  const { scrollToTop, scrollToSection } = useSmoothScroll();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  const navLinks = [
    { label: 'About', id: 'about', path: '/about' },
    { label: 'Works', id: 'works', path: '/#works' },
    { label: 'Services', id: 'services', path: '/#services' },
    { label: 'Contact', id: 'contact', path: '/#contact' },
  ];

  const handleNavClick = (link: typeof navLinks[0]) => {
    setMobileMenuOpen(false);
    
    if (link.label === 'About') {
      if (isHomePage) {
        scrollToSection('about');
      } else {
        navigate('/about');
      }
    } else {
      if (isHomePage) {
        scrollToSection(link.id);
      } else {
        navigate(`/${link.path}`);
      }
    }
  };

  const handleLogoClick = () => {
    if (isHomePage) {
      scrollToTop();
    } else {
      navigate('/');
    }
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 bg-surface-dark"
      >
        <div className="container flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={handleLogoClick}
            className="text-lg font-medium tracking-tight text-text-inverse hover:opacity-70 transition-opacity duration-300"
          >
            Visqode
          </button>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link)}
                className="text-sm font-normal text-text-inverse/80 hover:text-text-inverse transition-colors duration-300"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleNavClick({ label: 'Contact', id: 'contact', path: '/#contact' })}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 border border-text-inverse/30 text-text-inverse text-sm font-normal rounded-full transition-all duration-300 hover:bg-text-inverse hover:text-surface-dark"
            >
              Get in Touch
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center text-text-inverse"
            >
              <FontAwesomeIcon icon={mobileMenuOpen ? faXmark : faBars} className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 z-40 bg-surface-dark border-t border-text-inverse/10 md:hidden"
          >
            <nav className="container py-6 flex flex-col gap-4">
              {navLinks.map((link, index) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  onClick={() => handleNavClick(link)}
                  className="text-left text-lg font-normal text-text-inverse/80 hover:text-text-inverse transition-colors duration-300 py-2"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: navLinks.length * 0.05 }}
                onClick={() => handleNavClick({ label: 'Contact', id: 'contact', path: '/#contact' })}
                className="mt-4 w-full py-3 border border-text-inverse/30 text-text-inverse text-sm font-normal rounded-full transition-all duration-300 hover:bg-text-inverse hover:text-surface-dark"
              >
                Get in Touch
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
