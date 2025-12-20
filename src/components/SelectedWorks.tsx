import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import heroImage from '@/assets/hero-abstract.webp';

const works = [
  {
    id: 'video-editing',
    title: 'Video Editing',
    description: 'Full-service video production and editing to bring your brand story to life. We handle everything from concept to final cut, creating compelling visual narratives that captivate your target audience and drive engagement across all platforms.',
    image: heroImage,
  },
  {
    id: 'creative-design',
    title: 'Creative Design',
    description: 'Stunning visual designs that communicate your brand essence. From digital interfaces to print materials, we craft aesthetically powerful designs that leave lasting impressions and elevate your brand presence in the market.',
    image: heroImage,
  },
  {
    id: 'brand-building',
    title: 'Brand Building',
    description: 'Strategic brand development that positions you for success. We build cohesive brand identities that resonate with your audience, establishing trust and recognition through thoughtful strategy and creative execution.',
    image: heroImage,
  },
];

const SelectedWorks = () => {
  const [activeWork, setActiveWork] = useState(works[0].id);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const activeItem = works.find((w) => w.id === activeWork) || works[0];

  return (
    <section ref={sectionRef} id="works" className="py-24 md:py-32 bg-surface-dark text-text-inverse overflow-hidden">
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
            Whether you need stunning videos, creative designs, or a complete brand identity —
            Visqode is ready to help. Let's turn your vision into a world-class creative experience.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_auto] gap-8">
          {/* Main Image & Content Area with Parallax */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-square lg:aspect-[4/5] max-h-[600px] overflow-hidden bg-surface-light"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                style={{ y: imageY }}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-[-20%] w-[140%] h-[140%]"
              >
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            {/* Content Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/90 via-surface-dark/20 to-transparent" />
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-0 left-0 right-0 p-6 md:p-10"
              >
                <h3 className="text-xl md:text-2xl font-medium mb-4">{activeItem.title}</h3>
                <p className="text-sm text-text-inverse/70 leading-relaxed max-w-lg">
                  {activeItem.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Vertical Tabs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex lg:flex-col items-start gap-6 lg:gap-4"
          >
            {works.map((work) => (
              <button
                key={work.id}
                onClick={() => setActiveWork(work.id)}
                className={`group flex items-center gap-4 transition-all duration-300 ${
                  activeWork === work.id ? 'opacity-100' : 'opacity-40 hover:opacity-70'
                }`}
              >
                {/* Plus Icon */}
                <motion.div
                  animate={{ rotate: activeWork === work.id ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-10 h-10 rounded-full border border-text-inverse/30 flex items-center justify-center"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                  </svg>
                </motion.div>

                {/* Vertical Text */}
                <span className="text-sm font-medium tracking-wider lg:[writing-mode:vertical-lr] lg:rotate-180">
                  {work.title}
                </span>
              </button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SelectedWorks;
