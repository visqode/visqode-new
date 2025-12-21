import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import heroImage from '@/assets/hero-abstract.webp';
import asteriskIcon from '@/assets/icon-asterisk.png';
import plusIcon from '@/assets/icon-plus.png';

const serviceTags = [
  'Video Editing',
  'Motion Graphics',
  'Brand Identity',
  'UI/UX Design',
  'Creative Direction',
  'Visual Storytelling',
  'Content Creation',
  'Digital Art',
];

const Hero = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  } as const;

  return (
    <section ref={sectionRef} className="relative pt-20 md:pt-24 overflow-hidden bg-surface-dark">
      {/* Hero Card */}
      <div className="container py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-surface-light rounded-2xl overflow-hidden"
        >
          <div className="grid lg:grid-cols-2 min-h-[500px] md:min-h-[600px]">
            {/* Left Content */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              style={{ y: textY }}
              className="p-8 md:p-12 lg:p-16 flex flex-col justify-center relative z-10"
            >
              <motion.div variants={itemVariants}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-light leading-[0.95] tracking-tight text-text-primary mb-4">
                  Visqode
                  <br />
                  Studio
                </h1>
                <div className="flex items-center gap-3 mb-10">
                  <img src={asteriskIcon} alt="" className="w-10 h-10 md:w-12 md:h-12" />
                  <img src={plusIcon} alt="" className="w-8 h-8 md:w-10 md:h-10 opacity-70" />
                </div>
              </motion.div>

              <motion.p
                variants={itemVariants}
                className="text-xs font-normal uppercase tracking-widest text-text-secondary mb-6"
              >
                Creative Studio
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-wrap gap-2">
                {serviceTags.map((tag) => (
                  <span key={tag} className="tag-pill text-text-primary">
                    <FontAwesomeIcon icon={faStar} className="w-3 h-3" />
                    {tag}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Image with Parallax */}
            <motion.div
              style={{ y: imageY, scale: imageScale }}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[300px] lg:h-auto"
            >
              <img
                src={heroImage}
                alt="Abstract organic shape"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Statement - Dark Section */}
      <div className="bg-surface-dark">
        <motion.div
          style={{ opacity }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="container py-16 md:py-24"
        >
          <p className="text-3xl md:text-4xl lg:text-5xl font-light leading-tight tracking-tight text-text-inverse max-w-4xl italic">
            Crafting visual experiences that captivate, inspire, and drive meaningful connections
            between brands and their audiences.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-4 mt-10"
          >
            <span className="text-sm font-normal text-text-inverse/70">
              <a href="/about">More About Us</a>
            </span>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full bg-text-inverse text-surface-dark flex items-center justify-center"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
