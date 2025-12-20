import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faMicrochip, faUsers, faChartLine } from '@fortawesome/free-solid-svg-icons';

const tabs = [
  { id: 'services', label: 'SERVICES', icon: faCheck },
  { id: 'technology', label: 'TECHNOLOGY', icon: faMicrochip },
  { id: 'difference', label: 'DIFFERENCE', icon: faUsers },
  { id: 'analytics', label: 'ANALYTICS', icon: faChartLine },
];

const tabContent = {
  services: {
    title: 'Marketing',
    description: 'Comprehensive digital marketing solutions designed to connect with your ideal audience effortlessly. We pinpoint weaknesses in your existing marketing approach and advise you on necessary improvements and our methods to implement them—before you even sign the contract.',
  },
  technology: {
    title: 'Reports',
    description: 'Obtain tailored reports for every team member, leverage real-time adjustments in digital strategy driven by machine learning, and excel in your field with the strength of Nova – our exclusive technology platform.',
  },
  difference: {
    title: 'Team',
    description: "We're more than just a marketing agency; we act as a part of your team, blending effortlessly with your other business functions to significantly enhance your profits without adding to your workload.",
  },
  analytics: {
    title: 'Growth',
    description: 'Comprehensive digital marketing solutions designed to connect with your ideal audience effortlessly. We pinpoint weaknesses in your existing marketing approach and advise on necessary improvements and our methods before you even sign the contract.',
  },
};

const About = () => {
  const [activeTab, setActiveTab] = useState('services');

  return (
    <section id="about" className="py-24 md:py-32 bg-surface-dark text-text-inverse">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="heading-lg mb-16">
            About our
            <br />
            approach to work
          </h2>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap gap-4 md:gap-8 mb-12"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 pb-2 border-b-2 transition-all duration-300 ${
                activeTab === tab.id
                  ? 'border-text-inverse opacity-100'
                  : 'border-transparent opacity-50 hover:opacity-80'
              }`}
            >
              <span className="w-6 h-6 rounded flex items-center justify-center border border-current">
                <FontAwesomeIcon icon={tab.icon} className="w-3 h-3" />
              </span>
              <span className="text-xs md:text-sm font-medium tracking-wider">{tab.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <div className="grid md:grid-cols-4 gap-8">
          <AnimatePresence mode="wait">
            {Object.entries(tabContent).map(([key, content]) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 * Object.keys(tabContent).indexOf(key), ease: [0.22, 1, 0.36, 1] }}
                className={`${activeTab === key ? 'opacity-100' : 'opacity-40'} transition-opacity duration-300`}
              >
                <h3 className="heading-md mb-4">{content.title}</h3>
                <p className="body-sm text-text-inverse/70">{content.description}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default About;
