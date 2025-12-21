import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import heroImage from '@/assets/hero-abstract.webp';

const works = [
  {
    id: 'video-editing',
    title: 'Video Editing',
    description: 'Full-service video production and editing to bring your brand story to life. We handle everything from concept to final cut, creating compelling visual narratives that captivate your target audience.',
    image: heroImage,
    path: '/video-editing',
  },
  {
    id: 'creative-design',
    title: 'Creative Design',
    description: 'Stunning visual designs that communicate your brand essence. From digital interfaces to print materials, we craft aesthetically powerful designs that leave lasting impressions.',
    image: heroImage,
    path: '/creative-design',
  },
  {
    id: 'brand-building',
    title: 'Brand Building',
    description: 'Strategic brand development that positions you for success. We build cohesive brand identities that resonate with your audience, establishing trust and recognition.',
    image: heroImage,
    path: '/brand-building',
  },
];

const SelectedWorks = () => {
  const [activeWork, setActiveWork] = useState<string | null>('video-editing');
  const sectionRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const activeItem = works.find((w) => w.id === activeWork);

  const handleToggle = (id: string) => {
    setActiveWork(activeWork === id ? null : id);
  };

  return (
    <section ref={sectionRef} id="works" className="py-24 md:py-32 bg-surface-dark text-text-inverse overflow-hidden">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <h2 className="heading-lg mb-6">Selected Works</h2>
          <p className="body-sm max-w-2xl text-text-inverse/70">
            Whether you need stunning videos, creative designs, or a complete brand identity —
            Visqode is ready to help. Let's turn your vision into a world-class creative experience.
          </p>
        </motion.div>

        {/* Accordion List */}
        <div className="space-y-0">
          {works.map((work, index) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="border-t border-text-inverse/20 last:border-b"
            >
              {/* Accordion Header */}
              <button
                onClick={() => handleToggle(work.id)}
                className="w-full py-6 md:py-8 flex items-center justify-between group"
              >
                <div className="flex items-center gap-4 md:gap-6">
                  <span className="text-sm text-text-inverse/40 font-mono">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-medium text-text-inverse group-hover:text-text-inverse/80 transition-colors">
                    {work.title}
                  </h3>
                </div>
                <motion.div
                  animate={{ rotate: activeWork === work.id ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-text-inverse/30 flex items-center justify-center group-hover:border-text-inverse/50 transition-colors"
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                  </svg>
                </motion.div>
              </button>

              {/* Accordion Content */}
              <AnimatePresence>
                {activeWork === work.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 md:pb-12 grid md:grid-cols-2 gap-6 md:gap-12">
                      {/* Image */}
                      <motion.div
                        style={{ y: imageY }}
                        className="relative aspect-[4/3] overflow-hidden bg-surface-light"
                      >
                        <img
                          src={work.image}
                          alt={work.title}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>

                      {/* Description */}
                      <div className="flex flex-col justify-center">
                        <p className="text-text-inverse/70 text-base md:text-lg leading-relaxed mb-6">
                          {work.description}
                        </p>
                        <button
                          onClick={() => navigate(work.path)}
                          className="self-start inline-flex items-center gap-2 text-sm font-medium text-text-inverse hover:text-text-inverse/80 transition-colors group"
                        >
                          Learn More
                          <svg 
                            className="w-4 h-4 group-hover:translate-x-1 transition-transform" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </button>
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

export default SelectedWorks;
