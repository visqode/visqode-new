import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import { getCaseStudyBySlug, caseStudies } from '@/data/caseStudies';
import { useParallax } from '@/hooks/useParallax';

const CaseStudyPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = getCaseStudyBySlug(slug || '');
  const { ref: heroRef, y: heroY } = useParallax({ offset: 60 });

  if (!study) {
    return <Navigate to="/portfolio" replace />;
  }

  // Get next and previous case studies
  const currentIndex = caseStudies.findIndex((s) => s.slug === slug);
  const nextStudy = caseStudies[(currentIndex + 1) % caseStudies.length];
  const prevStudy = caseStudies[(currentIndex - 1 + caseStudies.length) % caseStudies.length];

  return (
    <div className="min-h-screen bg-surface-dark text-text-inverse">
      <Navbar />

      {/* Hero Section */}
      <section ref={heroRef} className="pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-medium tracking-widest text-text-inverse/50">{study.category}</span>
              <span className="text-text-inverse/30">•</span>
              <span className="text-sm text-text-inverse/50">{study.year}</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-[0.95] tracking-tight mb-6">
              {study.title}
            </h1>
            <p className="text-xl text-text-inverse/70">{study.client}</p>
          </motion.div>
        </div>

        {/* Hero Image with Parallax */}
        <motion.div
          style={{ y: heroY }}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="container mt-12"
        >
          <div className="aspect-[16/9] bg-surface-light/10 overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-text-inverse/5 to-text-inverse/15 flex items-center justify-center">
              <span className="text-8xl font-light text-text-inverse/10">{study.id}</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Overview */}
      <section className="py-16 md:py-24 border-t border-text-inverse/10">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="text-sm font-medium tracking-widest text-text-inverse/50 mb-6">OVERVIEW</h2>
              <p className="text-2xl md:text-3xl font-light leading-relaxed">
                {study.overview}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="text-sm font-medium tracking-widest text-text-inverse/50 mb-6">SERVICES</h2>
              <ul className="space-y-3">
                {study.services.map((service) => (
                  <li key={service} className="text-lg text-text-inverse/80">
                    {service}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Challenge & Solution */}
      <section className="py-16 md:py-24 border-t border-text-inverse/10">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="text-sm font-medium tracking-widest text-text-inverse/50 mb-6">THE CHALLENGE</h2>
              <p className="text-lg text-text-inverse/70 leading-relaxed">
                {study.challenge}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="text-sm font-medium tracking-widest text-text-inverse/50 mb-6">THE SOLUTION</h2>
              <p className="text-lg text-text-inverse/70 leading-relaxed">
                {study.solution}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16 md:py-24 border-t border-text-inverse/10">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm font-medium tracking-widest text-text-inverse/50 mb-12"
          >
            THE RESULTS
          </motion.h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {study.results.map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="text-center md:text-left"
              >
                <p className="text-lg md:text-xl font-light">{result}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      {study.testimonial && (
        <section className="py-16 md:py-24 border-t border-text-inverse/10">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl mx-auto text-center"
            >
              <p className="text-3xl md:text-4xl font-light leading-relaxed italic mb-8">
                "{study.testimonial.quote}"
              </p>
              <p className="text-lg font-medium">{study.testimonial.author}</p>
              <p className="text-text-inverse/50">{study.testimonial.role}</p>
            </motion.div>
          </div>
        </section>
      )}

      {/* Navigation */}
      <section className="py-16 md:py-24 border-t border-text-inverse/10">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            <Link
              to={`/case-study/${prevStudy.slug}`}
              className="group p-8 border border-text-inverse/10 hover:border-text-inverse/30 transition-colors duration-300"
            >
              <span className="text-sm text-text-inverse/50 block mb-2">← Previous</span>
              <span className="text-xl font-medium group-hover:opacity-70 transition-opacity duration-300">
                {prevStudy.title}
              </span>
            </Link>
            <Link
              to={`/case-study/${nextStudy.slug}`}
              className="group p-8 border border-text-inverse/10 hover:border-text-inverse/30 transition-colors duration-300 text-right"
            >
              <span className="text-sm text-text-inverse/50 block mb-2">Next →</span>
              <span className="text-xl font-medium group-hover:opacity-70 transition-opacity duration-300">
                {nextStudy.title}
              </span>
            </Link>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </div>
  );
};

export default CaseStudyPage;
