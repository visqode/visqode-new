import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import emailjs from '@emailjs/browser';
import { Send } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    description: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const templateParams = {
        name: formData.name,
        email: formData.email,
        description: formData.description,
        time: new Date().toLocaleString(),
      };

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setSubmitted(true);
      setFormData({ name: '', email: '', description: '' });
    } catch (error) {
      console.error('Error sending email:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-dark text-text-inverse selection:bg-text-inverse/20">
      <Navbar />
      <section className="min-h-screen flex items-center justify-center pt-24 pb-12 px-4">
        <div className="w-full max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-light mb-4">Let's Talk</h1>
            <p className="text-text-inverse/60 text-lg font-light">
              Tell us about your project. We'll build something great.
            </p>
          </motion.div>

          {!submitted ? (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <div className="relative group">
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Name"
                  className="w-full px-6 py-4 bg-surface-light/5 border border-text-inverse/10 rounded-full focus:outline-none focus:border-text-inverse/30 focus:bg-surface-light/10 text-text-inverse placeholder:text-text-inverse/30 transition-all duration-300"
                />
              </div>

              <div className="relative group">
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Email"
                  className="w-full px-6 py-4 bg-surface-light/5 border border-text-inverse/10 rounded-full focus:outline-none focus:border-text-inverse/30 focus:bg-surface-light/10 text-text-inverse placeholder:text-text-inverse/30 transition-all duration-300"
                />
              </div>

              <div className="relative group">
                <textarea
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  onFocus={() => setFocusedField('description')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Project details..."
                  className="w-full px-6 py-4 bg-surface-light/5 border border-text-inverse/10 rounded-3xl focus:outline-none focus:border-text-inverse/30 focus:bg-surface-light/10 text-text-inverse placeholder:text-text-inverse/30 transition-all duration-300 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-text-inverse text-surface-dark font-medium rounded-full hover:bg-white transition-colors duration-300 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </motion.form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-surface-light/5 border border-text-inverse/10 p-12 rounded-2xl text-center backdrop-blur-sm"
            >
              <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Send className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-light mb-4">Message Received</h3>
              <p className="text-text-inverse/60 leading-relaxed">
                Thanks for reaching out! We'll review your project and get back to you within 24
                hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-8 text-sm text-text-inverse/50 hover:text-text-inverse transition-colors"
              >
                Send another message
              </button>
            </motion.div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ContactPage;
