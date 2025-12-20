import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faLaptop, faUsers, faChartLine } from '@fortawesome/free-solid-svg-icons';

const categories = [
  {
    id: 'services',
    icon: faCheck,
    label: 'SERVICES',
    title: 'Marketing',
    description: 'Comprehensive digital marketing solutions designed to connect with your ideal audience effortlessly. We pinpoint weaknesses in your existing marketing approach and advise you on necessary improvements and our methods to implement them—before you even sign the contract.',
  },
  {
    id: 'technology',
    icon: faLaptop,
    label: 'TECHNOLOGY',
    title: 'Reports',
    description: 'Obtain tailored reports for every team member, leverage real-time adjustments in digital strategy driven by machine learning, and excel in your field with the strength of Nova – our exclusive technology platform.',
  },
  {
    id: 'difference',
    icon: faUsers,
    label: 'DIFFERENCE',
    title: 'Team',
    description: "We're more than just a marketing agency; we act as a part of your team, blending effortlessly with your other business functions to significantly enhance your profits without adding to your workload.",
  },
  {
    id: 'analytics',
    icon: faChartLine,
    label: 'ANALYTICS',
    title: 'Growth',
    description: 'Comprehensive digital marketing solutions designed to connect with your ideal audience effortlessly. We pinpoint weaknesses in your existing marketing approach and advise on necessary improvements and our methods before you even sign the contract.',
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
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light leading-tight tracking-tight">
            About our
            <br />
            approach to work
          </h2>
        </motion.div>

        {/* Category Labels Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-8 pb-6 border-b border-text-inverse/10"
        >
          {categories.map((cat, index) => (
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
