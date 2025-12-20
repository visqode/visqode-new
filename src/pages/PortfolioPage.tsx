import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { caseStudies } from '@/data/caseStudies';

const categories = ['All', 'Video Editing', 'Creative Design', 'Brand Building'];

const PortfolioPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredStudies = activeCategory === 'All'
    ? caseStudies
    : caseStudies.filter((study) => study.category === activeCategory);

  return (
    <div className="min-h-screen bg-surface-dark text-text-inverse">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-[0.95] tracking-tight mb-8">
              Our Work
            </h1>
            <p className="text-xl md:text-2xl font-light text-text-inverse/70 max-w-3xl leading-relaxed">
              A curated collection of our best projects, showcasing our expertise in video editing, 
              creative design, and brand building.
            </p>
          </motion.div>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap gap-3 mt-12"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-normal transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-text-inverse text-surface-dark'
                    : 'border border-text-inverse/30 text-text-inverse hover:bg-text-inverse/10'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-24 border-t border-text-inverse/10">
        <div className="container">
          <motion.div
            layout
            className="grid md:grid-cols-2 gap-8 md:gap-12"
          >
            {filteredStudies.map((study, index) => (
              <motion.div
                key={study.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  to={`/case-study/${study.slug}`}
                  className="group block"
                >
                  {/* Image Container */}
                  <div className="aspect-[16/10] bg-surface-light/5 mb-6 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-text-inverse/5 to-text-inverse/20 flex items-center justify-center">
                      <span className="text-8xl font-light text-text-inverse/10">{study.id}</span>
                    </div>
                    <motion.div
                      className="absolute inset-0 bg-text-inverse/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    >
                      <span className="text-surface-dark text-sm font-medium tracking-wider">VIEW PROJECT →</span>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-medium text-text-inverse/50 tracking-wider">{study.category}</span>
                      <span className="text-text-inverse/30">•</span>
                      <span className="text-xs text-text-inverse/50">{study.year}</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-light group-hover:opacity-70 transition-opacity duration-300">
                      {study.title}
                    </h3>
                    <p className="text-text-inverse/60">{study.client}</p>
                    <p className="text-sm text-text-inverse/50 leading-relaxed line-clamp-2">
                      {study.overview}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PortfolioPage;
