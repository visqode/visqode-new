import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark, faChevronDown } from '@fortawesome/free-solid-svg-icons';

const services = [
  { label: 'Video Editing', path: '/video-editing' },
  { label: 'Creative Design', path: '/creative-design' },
  { label: 'Brand Building', path: '/brand-building' },
];

const Navbar = () => {
  const { scrollToTop, scrollToSection } = useSmoothScroll();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (id: string, path: string) => {
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
    
    // For section-based navigation
    if (path.startsWith('/#')) {
      const sectionId = path.replace('/#', '');
      if (isHomePage) {
        scrollToSection(sectionId);
      } else {
        navigate('/');
        // Wait for navigation then scroll
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    } else {
      // For page navigation
      navigate(path);
    }
  };

  const handleLogoClick = () => {
    setMobileMenuOpen(false);
    if (isHomePage) {
      scrollToTop();
    } else {
      navigate('/');
    }
  };

  const handleServiceClick = (path: string) => {
    setServicesDropdownOpen(false);
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
    navigate(path);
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
            <button
              onClick={() => handleNavClick('about', '/#about')}
              className="text-sm font-normal text-text-inverse/80 hover:text-text-inverse transition-colors duration-300"
            >
              About
            </button>
            
            <button
              onClick={() => handleNavClick('works', '/#works')}
              className="text-sm font-normal text-text-inverse/80 hover:text-text-inverse transition-colors duration-300"
            >
              Works
            </button>

            {/* Services Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                className="flex items-center gap-1.5 text-sm font-normal text-text-inverse/80 hover:text-text-inverse transition-colors duration-300"
              >
                Services
                <FontAwesomeIcon 
                  icon={faChevronDown} 
                  className={`w-3 h-3 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180' : ''}`} 
                />
              </button>
              
              <AnimatePresence>
                {servicesDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-48 bg-surface-dark border border-text-inverse/10 rounded-lg shadow-xl overflow-hidden z-50"
                  >
                    {services.map((service) => (
                      <button
                        key={service.path}
                        onClick={() => handleServiceClick(service.path)}
                        className="block w-full text-left px-4 py-3 text-sm text-text-inverse/80 hover:text-text-inverse hover:bg-text-inverse/5 transition-colors duration-200"
                      >
                        {service.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => handleNavClick('contact', '/#contact')}
              className="text-sm font-normal text-text-inverse/80 hover:text-text-inverse transition-colors duration-300"
            >
              Contact
            </button>
          </nav>

          {/* CTA Button */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleNavClick('contact', '/#contact')}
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
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0 }}
                onClick={() => handleNavClick('about', '/#about')}
                className="text-left text-lg font-normal text-text-inverse/80 hover:text-text-inverse transition-colors duration-300 py-2"
              >
                About
              </motion.button>

              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.05 }}
                onClick={() => handleNavClick('works', '/#works')}
                className="text-left text-lg font-normal text-text-inverse/80 hover:text-text-inverse transition-colors duration-300 py-2"
              >
                Works
              </motion.button>

              {/* Mobile Services Accordion */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="flex items-center justify-between w-full text-left text-lg font-normal text-text-inverse/80 hover:text-text-inverse transition-colors duration-300 py-2"
                >
                  Services
                  <FontAwesomeIcon 
                    icon={faChevronDown} 
                    className={`w-4 h-4 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`} 
                  />
                </button>
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-4 py-2 flex flex-col gap-2">
                        {services.map((service) => (
                          <button
                            key={service.path}
                            onClick={() => handleServiceClick(service.path)}
                            className="text-left text-base font-normal text-text-inverse/60 hover:text-text-inverse transition-colors duration-300 py-2"
                          >
                            {service.label}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.15 }}
                onClick={() => handleNavClick('contact', '/#contact')}
                className="text-left text-lg font-normal text-text-inverse/80 hover:text-text-inverse transition-colors duration-300 py-2"
              >
                Contact
              </motion.button>

              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                onClick={() => handleNavClick('contact', '/#contact')}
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
