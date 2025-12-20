import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import heroImage from '@/assets/hero-abstract.png';
import asteriskIcon from '@/assets/icon-asterisk.png';
import plusIcon from '@/assets/icon-plus.png';

const serviceTags = [
  'SaaS',
  'eCommerce',
  'Cloud Computing',
  'AI Solutions',
  'Blockchain Technology',
  'Mobile Apps',
  'Data Analytics',
  'Cybersecurity Services',
  'Remote Work Tools',
];

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  } as const;

  return (
    <section className="relative min-h-screen pt-20 md:pt-24 overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="pt-8 md:pt-16 lg:pt-24"
          >
            <motion.div variants={itemVariants}>
              <h1 className="heading-xl mb-4">
                Lustra
                <br />
                Studio
              </h1>
              <div className="flex items-center gap-3 mb-8">
                <img src={asteriskIcon} alt="" className="w-10 h-10 md:w-12 md:h-12" />
                <img src={plusIcon} alt="" className="w-8 h-8 md:w-10 md:h-10" />
              </div>
            </motion.div>

            <motion.p variants={itemVariants} className="label-sm mb-6">
              Provided by Lustra
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-2 mb-12">
              {serviceTags.map((tag) => (
                <span key={tag} className="tag-pill">
                  <FontAwesomeIcon icon={faStar} className="w-3 h-3" />
                  {tag}
                </span>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-4">
              <span className="body-sm">More About Us</span>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:h-[80vh] flex items-start justify-center"
          >
            <img
              src={heroImage}
              alt="Abstract organic shape"
              className="w-full h-auto max-h-[70vh] object-contain"
            />
          </motion.div>
        </div>
      </div>

      {/* Bottom Statement */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="container mt-12 md:mt-20 pb-16 md:pb-24"
      >
        <p className="heading-lg max-w-4xl">
          Building something that is bigger than ourselves and to create tools and products that will have a global impact, for good.
        </p>
        <div className="flex items-center gap-3 mt-6">
          <span className="body-sm">Milano, IT</span>
          <span className="w-6 h-6 rounded-full bg-foreground"></span>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
