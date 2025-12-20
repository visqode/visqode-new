import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import heroImage from '@/assets/hero-abstract.png';

const services = [
  {
    id: '01',
    title: 'Marketing',
    description: 'Full-funnel digital marketing services to reach your target audience without the overwhelm. We identify gaps in your current marketing strategy, then consult you on what you need and how we\'ll make it happen - all before the contract is signed.',
    image: heroImage,
  },
  {
    id: '02',
    title: 'Web Development',
    description: 'Custom web solutions built with modern technologies. From responsive landing pages to complex web applications, we deliver scalable and maintainable code.',
    image: heroImage,
  },
  {
    id: '03',
    title: 'Motion Graphics',
    description: 'Engaging motion design that captures attention and communicates your message effectively. From brand animations to explainer videos.',
    image: heroImage,
  },
];

const Services = () => {
  const [expandedId, setExpandedId] = useState<string | null>('01');

  return (
    <section id="services" className="py-24 md:py-32 bg-surface-dark text-text-inverse">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <h2 className="heading-lg mb-4">Services</h2>
          <p className="body-sm max-w-2xl text-text-inverse/70">
            We offer diverse solutions tailored to your needs, ensuring quality and efficiency from
            consulting through implementation in every project we handle.
          </p>
        </motion.div>

        <div className="space-y-4">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 * index, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-text-inverse/20"
            >
              <button
                onClick={() => setExpandedId(expandedId === service.id ? null : service.id)}
                className="w-full py-6 md:py-8 flex items-center justify-between group"
              >
                <div className="flex items-center gap-4 md:gap-8">
                  <span className="text-xs font-medium text-text-inverse/50">[{service.id}]</span>
                  <h3 className="heading-md group-hover:opacity-70 transition-opacity duration-300">
                    {service.title}
                  </h3>
                </div>
                <motion.span
                  animate={{ rotate: expandedId === service.id ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-8 h-8 flex items-center justify-center"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                  </svg>
                </motion.span>
              </button>

              <AnimatePresence>
                {expandedId === service.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2 gap-8 pb-8">
                      <p className="body-sm text-text-inverse/70 max-w-lg">
                        {service.description}
                      </p>
                      <div className="aspect-video rounded-lg overflow-hidden bg-surface-light">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
