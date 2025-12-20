import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';

const services = [
  'Commercial Video Production',
  'Social Media Content',
  'Motion Graphics',
  'Color Grading',
  'Sound Design',
  'Documentary Editing',
];

const VideoEditingPage = () => {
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
              Video Editing
            </h1>
            <p className="text-xl md:text-2xl font-light text-text-inverse/70 max-w-3xl leading-relaxed">
              We transform raw footage into compelling visual narratives that captivate audiences 
              and drive engagement across all platforms.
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
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-light tracking-tight">What We Offer</h2>
          </motion.div>

          <div className="space-y-0">
            {services.map((service, index) => (
              <motion.div
                key={service}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="py-6 border-b border-text-inverse/10 flex items-center justify-between group cursor-pointer hover:pl-4 transition-all duration-300"
              >
                <span className="text-xl md:text-2xl font-light">{service}</span>
                <span className="text-text-inverse/30 group-hover:text-text-inverse transition-colors duration-300">→</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </div>
  );
};

export default VideoEditingPage;
