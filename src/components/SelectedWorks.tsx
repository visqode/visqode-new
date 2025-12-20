import { motion } from 'framer-motion';
import heroImage from '@/assets/hero-abstract.png';

const works = [
  { id: 1, category: 'Marketing', image: heroImage },
  { id: 2, category: 'Design', image: heroImage },
  { id: 3, category: 'Engineering', image: heroImage },
];

const SelectedWorks = () => {
  return (
    <section id="works" className="py-24 md:py-32 bg-surface-dark text-text-inverse">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <h2 className="heading-lg mb-6">Selected Works</h2>
          <p className="body-sm max-w-2xl text-text-inverse/70">
            Whether you're building a SaaS platform, launching a mobile app, or validating a new MVP —
            Orbix Studio is ready to help. Let's turn your product vision into a world-class user experience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {works.map((work, index) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1 * index, ease: [0.22, 1, 0.36, 1] }}
              className="group relative aspect-[4/5] overflow-hidden bg-surface-light rounded-lg"
            >
              <img
                src={work.image}
                alt={work.category}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-text-inverse/80 text-sm font-medium">{work.category}</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="absolute top-4 right-4 w-10 h-10 rounded-full border border-text-inverse/30 flex items-center justify-center text-text-inverse/60 hover:text-text-inverse hover:border-text-inverse transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                </svg>
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Vertical Category Labels */}
        <div className="hidden lg:flex justify-end gap-8 mt-8">
          {['Marketing', 'Design', 'Engineering'].map((label, index) => (
            <motion.span
              key={label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="text-xs font-medium tracking-widest text-text-inverse/50 [writing-mode:vertical-lr]"
            >
              {label}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectedWorks;
