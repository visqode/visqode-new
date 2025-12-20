import { motion } from 'framer-motion';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

const Footer = () => {
  const { scrollToTop } = useSmoothScroll();

  const footerLinks = {
    main: ['Home', 'About', 'Services', 'Contact'],
    social: ['Instagram', 'Behance', 'Dribbble'],
  };

  return (
    <footer className="py-16 md:py-24 bg-surface-dark text-text-inverse border-t border-text-inverse/10">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="label-sm mb-4">GET IN TOUCH</p>
            <a
              href="mailto:HELLO@LUSTRA.STUDIO"
              className="text-2xl md:text-4xl font-light hover:opacity-70 transition-opacity duration-300"
            >
              HELLO@LUSTRA.STUDIO
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap gap-12 md:justify-end"
          >
            <div>
              <p className="label-sm mb-4">NAVIGATION</p>
              <ul className="space-y-2">
                {footerLinks.main.map((link) => (
                  <li key={link}>
                    <button
                      onClick={link === 'Home' ? scrollToTop : undefined}
                      className="body-sm text-text-inverse/70 hover:text-text-inverse transition-colors duration-300"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="label-sm mb-4">SOCIAL</p>
              <ul className="space-y-2">
                {footerLinks.social.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="body-sm text-text-inverse/70 hover:text-text-inverse transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-text-inverse/10"
        >
          <p className="text-xs text-text-inverse/40">
            ALL RIGHTS RESERVED 2025
          </p>
          <button
            onClick={scrollToTop}
            className="text-lg font-medium hover:opacity-70 transition-opacity duration-300"
          >
            Lustra
          </button>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
