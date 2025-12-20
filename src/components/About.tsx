import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faVideo, faPaintBrush, faBullhorn, faChartLine } from '@fortawesome/free-solid-svg-icons';

const categories = [
  {
    id: 'video',
    icon: faVideo,
    label: 'VIDEO',
    title: 'Video Editing',
    description: 'Professional video production and editing that transforms raw footage into compelling visual stories. From social media content to commercial productions, we bring your vision to life.',
  },
  {
    id: 'design',
    icon: faPaintBrush,
    label: 'DESIGN',
    title: 'Creative Design',
    description: 'Stunning visual designs from UI/UX to print materials that communicate your brand essence. We craft aesthetically powerful designs that leave lasting impressions.',
  },
  {
    id: 'brand',
    icon: faBullhorn,
    label: 'BRANDING',
    title: 'Brand Building',
    description: "Strategic brand development that positions you for success. We build cohesive brand identities that resonate with your audience and establish trust.",
  },
  {
    id: 'growth',
    icon: faChartLine,
    label: 'GROWTH',
    title: 'Results',
    description: 'Data-driven creative strategies that deliver measurable results. We combine creativity with analytics to ensure your investment drives real business growth.',
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-surface-dark text-text-inverse">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-light leading-tight tracking-tight">
              About our
              <br />
              approach to work
            </h2>
          </div>
          <Link
            to="/about"
            className="inline-flex items-center gap-3 px-6 py-3 border border-text-inverse/30 rounded-full text-sm font-normal hover:bg-text-inverse hover:text-surface-dark transition-all duration-300"
          >
            Learn More About Us
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </motion.div>

        {/* Category Labels Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-8 pb-6 border-b border-text-inverse/10"
        >
          {categories.map((cat) => (
            <div key={cat.id} className="flex items-center gap-2">
              <span className="w-6 h-6 rounded border border-text-inverse/30 flex items-center justify-center">
                <FontAwesomeIcon icon={cat.icon} className="w-3 h-3 text-text-inverse/70" />
              </span>
              <span className="text-xs font-medium tracking-wider text-text-inverse/70">{cat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.15 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="text-lg font-medium mb-4 text-text-inverse">{cat.title}</h3>
              <p className="text-sm font-light leading-relaxed text-text-inverse/60">{cat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
