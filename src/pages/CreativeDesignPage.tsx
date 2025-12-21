import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const services = [
  {
    title: 'UI/UX Design',
    projects: [
      {
        title: 'SaaS Dashboard',
        description: 'Intutive analytics interface for enterprise users.',
      },
      { title: 'E-commerce Mobile App', description: 'Seamless shopping experience for iOS.' },
      { title: 'Healthcare Portal', description: 'Patient-centric appointment system.' },
    ],
  },
  {
    title: 'Brand Identity',
    projects: [
      { title: 'Coffee Shop Rebrand', description: 'Modern rustic identity for a local cafe.' },
      { title: 'Tech Startup Visuals', description: 'Futuristic and clean brand assets.' },
      { title: 'Fashion Label Identity', description: 'Luxurious and minimal branding.' },
    ],
  },
  {
    title: 'Print Design',
    projects: [
      { title: 'Annual Report', description: 'Clean layout for corporate reporting.' },
      { title: 'Event Posters', description: 'Eye-catching posters for a music festival.' },
      { title: 'Business Cards', description: 'Premium tactile business cards.' },
    ],
  },
  {
    title: 'Illustration',
    projects: [
      { title: 'Editorial Illustrations', description: 'Conceptual art for a magazine article.' },
      { title: 'Product Icons', description: 'Custom icon set for a web app.' },
      { title: 'Character Design', description: 'Mascot design for a kids brand.' },
    ],
  },
  {
    title: 'Packaging Design',
    projects: [
      { title: 'Skincare Line', description: 'Minimalist bottles and boxes.' },
      { title: 'Craft Beer Labels', description: 'Artistic labels for a microbrewery.' },
      { title: 'Snack Packaging', description: 'Vibrant and fun snack bags.' },
    ],
  },
  {
    title: 'Digital Art',
    projects: [
      { title: 'NFT Collection', description: 'Unique generative art series.' },
      { title: 'Album Cover', description: 'Surrealist cover art for a band.' },
      { title: 'Social Media Assets', description: 'High-quality visuals for Instagram.' },
    ],
  },
];

const CreativeDesignPage = () => {
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const toggleService = (title: string) => {
    setExpandedService(expandedService === title ? null : title);
  };

  return (
    <div className="min-h-screen bg-surface-dark text-text-inverse">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm font-medium tracking-widest text-text-inverse/50 mb-6">SERVICE</p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-[0.95] tracking-tight mb-8">
              Creative Design
            </h1>
            <p className="text-xl md:text-2xl font-light text-text-inverse/70 max-w-3xl leading-relaxed">
              Stunning visual designs that communicate your brand essence and leave lasting
              impressions on your audience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 md:py-28 border-t border-text-inverse/10">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-light tracking-tight">What We Offer</h2>
          </motion.div>

          <div className="space-y-0">
            {services.map((service, index) => (
              <div key={service.title} className="border-b border-text-inverse/10">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => toggleService(service.title)}
                  className="py-6 flex items-center justify-between group cursor-pointer hover:pl-4 transition-all duration-300"
                >
                  <span className="text-xl md:text-2xl font-light">{service.title}</span>
                  <span
                    className={`text-text-inverse/30 group-hover:text-text-inverse transition-transform duration-300 ${
                      expandedService === service.title ? 'rotate-90' : ''
                    }`}
                  >
                    →
                  </span>
                </motion.div>

                <AnimatePresence>
                  {expandedService === service.title && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden bg-surface-light/5"
                    >
                      <div className="p-6 md:p-8 grid md:grid-cols-3 gap-6">
                        {service.projects.map((project, idx) => (
                          <div
                            key={idx}
                            onClick={() => setSelectedProject(project)}
                            className="bg-surface-dark border border-text-inverse/10 p-4 rounded-lg cursor-pointer hover:border-text-inverse/30 transition-colors"
                          >
                            <div className="aspect-video bg-surface-light/10 mb-3 rounded overflow-hidden flex items-center justify-center text-text-inverse/20 text-xs">
                              Preview Image
                            </div>
                            <h4 className="font-medium text-lg mb-1">{project.title}</h4>
                            <p className="text-sm text-text-inverse/60 line-clamp-2">
                              Click for details
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strong CTA */}
      <section className="py-20 md:py-28 bg-text-inverse text-surface-dark">
        <div className="container text-center">
          <h2 className="text-4xl md:text-6xl font-light mb-8">Ready to Design Your Future?</h2>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-surface-dark text-text-inverse text-lg rounded-full hover:opacity-90 transition-opacity"
          >
            Start Your Design Project
          </Link>
        </div>
      </section>

      <Footer />

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface-dark border border-text-inverse/10 rounded-xl p-8 max-w-2xl w-full text-text-inverse relative"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-text-inverse/50 hover:text-text-inverse"
              >
                ✕
              </button>
              <h3 className="text-3xl font-light mb-4">{selectedProject.title}</h3>
              <div className="aspect-video bg-surface-light/10 mb-6 rounded-lg flex items-center justify-center text-text-inverse/20">
                Detailed Preview Component
              </div>
              <p className="text-lg text-text-inverse/80 leading-relaxed mb-6">
                {selectedProject.description}
              </p>
              <div className="p-4 bg-surface-light/5 rounded border border-text-inverse/10">
                <p className="text-sm text-text-inverse/60 italic">
                  Note: A detailed case study and full preview is available. Contact us to see the
                  full documentation for this project.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CreativeDesignPage;
