import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';

const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-surface-dark text-text-inverse">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="heading-lg">LET'S CONNECT</h2>
          <p className="text-text-inverse/60 mt-4">visqode@gmail.com</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl mx-auto space-y-6"
        >
          <div>
            <label className="label-sm block mb-2">NAME</label>
            <input
              type="text"
              className="w-full bg-transparent border-b border-text-inverse/30 py-3 focus:outline-none focus:border-text-inverse transition-colors duration-300 placeholder:text-text-inverse/30"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="label-sm block mb-2">EMAIL</label>
            <input
              type="email"
              className="w-full bg-transparent border-b border-text-inverse/30 py-3 focus:outline-none focus:border-text-inverse transition-colors duration-300 placeholder:text-text-inverse/30"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="label-sm block mb-2">PROJECT DESCRIPTION</label>
            <textarea
              rows={4}
              className="w-full bg-transparent border-b border-text-inverse/30 py-3 focus:outline-none focus:border-text-inverse transition-colors duration-300 resize-none placeholder:text-text-inverse/30"
              placeholder="Tell us about your project..."
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full flex items-center justify-center gap-3 py-4 bg-text-inverse text-surface-dark rounded-full font-medium transition-all duration-300 mt-8"
          >
            <span>GET IN TOUCH</span>
            <span className="w-8 h-8 rounded-full bg-surface-dark flex items-center justify-center">
              <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4 text-text-inverse" />
            </span>
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
