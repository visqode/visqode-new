import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { caseStudies } from '@/data/caseStudies';
import { useParallax } from '@/hooks/useParallax';

const Portfolio = () => {
  const { ref, y } = useParallax({ offset: 30 });

  return (
    <section
      id="portfolio"
      className="py-24 md:py-32 bg-surface-light text-text-primary overflow-hidden"
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight">
              Case Studies
            </h2>
            <p className="text-text-secondary mt-4 max-w-xl">
              Explore our recent work and see how we've helped brands achieve their goals through
              creative excellence.
            </p>
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-3 px-6 py-3 border border-text-primary/30 rounded-full text-sm font-normal hover:bg-text-primary hover:text-text-inverse transition-all duration-300"
          >
            View All Projects
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        </motion.div>

        <motion.div ref={ref} style={{ y }} className="relative">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {caseStudies.slice(0, 6).map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link to={`/insights/${study.slug}`} className="group block">
                  {/* Image Container */}
                  <div className="aspect-[4/5] bg-surface-dark/5 mb-4 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-surface-dark/10 to-surface-dark/30 flex items-center justify-center">
                      <span className="text-6xl font-light text-surface-dark/20">{study.id}</span>
                    </div>
                    <motion.div className="absolute inset-0 bg-surface-dark/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="text-text-inverse text-sm font-medium tracking-wider">
                        VIEW PROJECT
                      </span>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-medium text-text-secondary tracking-wider">
                        {study.category}
                      </span>
                      <span className="text-xs text-text-secondary/50">•</span>
                      <span className="text-xs text-text-secondary/70">{study.year}</span>
                    </div>
                    <h3 className="text-xl font-medium group-hover:opacity-70 transition-opacity duration-300">
                      {study.title}
                    </h3>
                    <p className="text-sm text-text-secondary">{study.client}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
