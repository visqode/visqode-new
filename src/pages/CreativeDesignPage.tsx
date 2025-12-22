import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  {
    title: "UI/UX Design",
    projects: [
      {
        title: "SaaS Dashboard",
        description: "Intuitive analytics interface for enterprise users.",
        image:
          "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "E-commerce Mobile App",
        description: "Seamless shopping experience for iOS.",
        image:
          "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Healthcare Portal",
        description: "Patient-centric appointment system.",
        image:
          "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    title: "Brand Identity",
    projects: [
      {
        title: "Coffee Shop Rebrand",
        description: "Modern rustic identity for a local cafe.",
        image:
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Tech Startup Visuals",
        description: "Futuristic and clean brand assets.",
        image:
          "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Fashion Label Identity",
        description: "Luxurious and minimal branding.",
        image:
          "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    title: "Print Design",
    projects: [
      {
        title: "Annual Report",
        description: "Clean layout for corporate reporting.",
        image:
          "https://images.unsplash.com/photo-1545235617-9465d2a55698?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Event Posters",
        description: "Eye-catching posters for a music festival.",
        image:
          "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Business Cards",
        description: "Premium tactile business cards.",
        image:
          "https://images.unsplash.com/photo-1537726235470-8504e3beef77?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    title: "Illustration",
    projects: [
      {
        title: "Editorial Illustrations",
        description: "Conceptual art for a magazine article.",
        image:
          "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Product Icons",
        description: "Custom icon set for a web app.",
        image:
          "https://images.unsplash.com/photo-1634942537034-2531766767d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Character Design",
        description: "Mascot design for a kids brand.",
        image:
          "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    title: "Packaging Design",
    projects: [
      {
        title: "Skincare Line",
        description: "Minimalist bottles and boxes.",
        image:
          "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Craft Beer Labels",
        description: "Artistic labels for a microbrewery.",
        image:
          "https://images.unsplash.com/photo-1535958636474-b021ee887b13?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Snack Packaging",
        description: "Vibrant and fun snack bags.",
        image:
          "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    title: "Digital Art",
    projects: [
      {
        title: "NFT Collection",
        description: "Unique generative art series.",
        image:
          "https://images.unsplash.com/photo-1634942537034-2531766767d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Album Cover",
        description: "Surrealist cover art for a band.",
        image:
          "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Social Media Assets",
        description: "High-quality visuals for Instagram.",
        image:
          "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
];

const testimonials = [
  {
    id: 1,
    name: "Emma Rodriguez",
    role: "Creative Director, TechVision",
    content:
      "The UI/UX design team transformed our dashboard from confusing to intuitive. User engagement increased by 140% and our customer support tickets dropped by 65%. Their attention to user psychology and visual hierarchy was outstanding.",
    rating: 5,
    project: "SaaS Dashboard",
  },
  {
    id: 2,
    name: "James Wilson",
    role: "Brand Manager, Urban Brew Co.",
    content:
      "Our coffee shop rebranding exceeded all expectations. The modern rustic identity perfectly captured our essence while appealing to a wider audience. Sales increased by 45% in the first quarter post-launch.",
    rating: 5,
    project: "Coffee Shop Rebrand",
  },
  {
    id: 3,
    name: "Sarah Chen",
    role: "Product Lead, HealthCare Plus",
    content:
      "The healthcare portal design was a game-changer for our patients. The patient-centric appointment system reduced no-shows by 30% and improved patient satisfaction scores significantly. The design truly put users first.",
    rating: 5,
    project: "Healthcare Portal",
  },
];

// Add FAQ Data
const faqs = [
  {
    question: "What's your design process from concept to completion?",
    answer:
      "Our design process follows a structured yet flexible approach: Discovery & Research → Concept Development → Wireframing → Visual Design → Prototyping → User Testing → Final Delivery. We maintain close collaboration throughout each phase to ensure alignment with your vision.",
  },
  {
    question: "Do you design for both digital and print media?",
    answer:
      "Yes, we specialize in both digital and print design. Our team is proficient in creating responsive web/mobile interfaces as well as print-ready materials including business cards, brochures, packaging, and large format printing. We ensure consistency across all touchpoints.",
  },
  {
    question: "What design software and tools do you use?",
    answer:
      "We use industry-standard tools including Figma for UI/UX design, Adobe Creative Suite (Photoshop, Illustrator, InDesign) for graphic design, Blender for 3D modeling, and Procreate for digital illustration. We stay updated with the latest design technologies and trends.",
  },
  {
    question: "How do you ensure designs are accessible and inclusive?",
    answer:
      "Accessibility is core to our design philosophy. We follow WCAG guidelines, conduct contrast checks, ensure keyboard navigation, use semantic HTML, and test with screen readers. We also consider diverse user needs throughout our design process.",
  },
  {
    question: "What file formats do you deliver for design projects?",
    answer:
      "We deliver comprehensive packages including source files (Figma, AI, PSD), export assets (PNG, JPG, SVG, PDF), style guides, and documentation. For web projects, we provide responsive designs with specifications. For print, we deliver press-ready files with proper bleeds and color profiles.",
  },
  {
    question: "How many design revisions are included in your packages?",
    answer:
      "Our standard packages include 3 rounds of revisions to ensure complete satisfaction. We begin with detailed discovery sessions to minimize major changes later. Additional revisions are available, and we maintain transparent communication throughout the design process.",
  },
];

const CreativeDesignPage = () => {
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const toggleService = (title: string) => {
    setExpandedService(expandedService === title ? null : title);
  };

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-surface-dark text-text-inverse">
      <Navbar />

      {/* Enhanced Hero Section with Background Image */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 relative">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1558655146-364adaf1fcc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Creative Design Background"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-surface-dark"></div>
        </div>

        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm font-medium tracking-widest text-text-inverse/50 mb-6">
              SERVICE
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-[0.95] tracking-tight mb-8">
              Creative Design
            </h1>
            <p className="text-xl md:text-2xl font-light text-text-inverse/90 max-w-3xl leading-relaxed">
              Stunning visual designs that communicate your brand essence and
              leave lasting impressions on your audience.
            </p>

            {/* Design Impact Statistics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-12 pt-8 border-t border-text-inverse/20"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <div className="text-3xl md:text-4xl font-light mb-2">
                    94%
                  </div>
                  <div className="text-sm text-text-inverse/70">
                    First Impressions
                  </div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-light mb-2">
                    50%
                  </div>
                  <div className="text-sm text-text-inverse/70">
                    More Recognizable
                  </div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-light mb-2">
                    80%
                  </div>
                  <div className="text-sm text-text-inverse/70">User Trust</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-light mb-2">
                    75%
                  </div>
                  <div className="text-sm text-text-inverse/70">
                    Judgement Based on Aesthetics
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Services List */}
      <section className="py-20 md:py-28 bg-surface-dark">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
              What We Offer
            </h2>
            <p className="text-text-inverse/60 max-w-2xl mx-auto">
              Comprehensive design services that transform ideas into visually
              compelling experiences
            </p>
          </motion.div>

          <div className="space-y-0">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="border-b border-text-inverse/10"
              >
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => toggleService(service.title)}
                  className="py-6 flex items-center justify-between group cursor-pointer hover:pl-4 transition-all duration-300"
                >
                  <div className="flex items-center space-x-6">
                    <div className="w-12 h-12 rounded-lg overflow-hidden">
                      <img
                        src={service.projects[0].image}
                        alt={service.title}
                        className="w-full h-full object-cover opacity-70"
                      />
                    </div>
                    <span className="text-xl md:text-2xl font-light">
                      {service.title}
                    </span>
                  </div>
                  <span
                    className={`text-text-inverse/30 group-hover:text-text-inverse transition-transform duration-300 ${
                      expandedService === service.title ? "rotate-90" : ""
                    }`}
                  >
                    →
                  </span>
                </motion.div>

                <AnimatePresence>
                  {expandedService === service.title && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden bg-surface-light/5"
                    >
                      <div className="p-6 md:p-8 grid md:grid-cols-3 gap-6">
                        {service.projects.map((project, idx) => (
                          <div
                            key={idx}
                            onClick={() => setSelectedProject(project)}
                            className="bg-surface-dark border border-text-inverse/10 p-4 rounded-lg cursor-pointer hover:border-text-inverse/30 transition-colors group"
                          >
                            <div className="aspect-video mb-3 rounded overflow-hidden">
                              <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <h4 className="font-medium text-lg mb-1">
                              {project.title}
                            </h4>
                            <p className="text-sm text-text-inverse/60 line-clamp-2">
                              {project.description}
                            </p>
                            <button className="mt-2 text-xs text-text-inverse/50 hover:text-text-inverse transition-colors">
                              View Details →
                            </button>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-28 bg-surface-light/5">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
              Client Success Stories
            </h2>
            <p className="text-text-inverse/60 max-w-2xl mx-auto">
              Hear from brands that transformed their visual identity with our
              design expertise
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-surface-dark border border-text-inverse/10 rounded-xl p-6 md:p-8 hover:border-text-inverse/30 transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg mr-1">
                      ★
                    </span>
                  ))}
                </div>

                <p className="text-text-inverse/80 text-lg italic mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                <div className="pt-6 border-t border-text-inverse/10">
                  <h4 className="font-medium text-lg mb-1">
                    {testimonial.name}
                  </h4>
                  <p className="text-text-inverse/60 text-sm mb-2">
                    {testimonial.role}
                  </p>
                  <span className="inline-block px-3 py-1 bg-surface-light/10 rounded-full text-xs text-text-inverse/50">
                    {testimonial.project}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Testimonial Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-16 pt-12 border-t border-text-inverse/20"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-2xl md:text-3xl font-light mb-2 text-text-inverse">
                  96%
                </div>
                <div className="text-sm text-text-inverse/60">
                  Client Retention
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-light mb-2 text-text-inverse">
                  4.8/5
                </div>
                <div className="text-sm text-text-inverse/60">
                  Average Rating
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-light mb-2 text-text-inverse">
                  200+
                </div>
                <div className="text-sm text-text-inverse/60">
                  Design Projects
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-light mb-2 text-text-inverse">
                  48h
                </div>
                <div className="text-sm text-text-inverse/60">
                  Initial Response
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-28 bg-surface-dark">
        <div className="container max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-text-inverse/60 max-w-2xl mx-auto">
              Everything you need to know about our creative design services
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="border border-text-inverse/10 rounded-xl overflow-hidden hover:border-text-inverse/30 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-6 md:p-8 flex justify-between items-center group hover:bg-surface-light/5 transition-all duration-300"
                >
                  <h3 className="text-lg md:text-xl font-light pr-8">
                    {faq.question}
                  </h3>
                  <span
                    className={`text-2xl text-text-inverse/30 group-hover:text-text-inverse transition-transform duration-300 flex-shrink-0 ${
                      expandedFaq === index ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                <AnimatePresence>
                  {expandedFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 md:p-8 pt-0">
                        <div className="pt-4 border-t border-text-inverse/10">
                          <p className="text-text-inverse/70 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* FAQ CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-12 p-8 bg-surface-light/5 border border-text-inverse/10 rounded-xl text-center"
          >
            <h3 className="text-2xl font-light mb-4">Still have questions?</h3>
            <p className="text-text-inverse/60 mb-6 max-w-xl mx-auto">
              Our design team is here to help you understand how we can bring
              your creative vision to life
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 border border-text-inverse/30 rounded-full hover:bg-text-inverse hover:text-surface-dark transition-all duration-300 group"
            >
              Contact Our Design Team
              <span className="ml-2 group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Enhanced CTA with Client Logos */}
      <section className="py-20 md:py-28 bg-text-inverse text-surface-dark">
        <div className="container text-center">
          <h2 className="text-4xl md:text-6xl font-light mb-8">
            Ready to Design Your Future?
          </h2>
          <p className="text-xl text-surface-dark/70 mb-8 max-w-2xl mx-auto">
            Transform your vision into reality with award-winning design
            expertise
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-surface-dark text-text-inverse text-lg rounded-full hover:opacity-90 transition-opacity"
          >
            Start Your Design Project
          </Link>

          {/* Client Logos Section */}
          {/* <div className="mt-16 pt-12 border-t border-surface-dark/20">
            <p className="text-center text-surface-dark/60 mb-8">
              Trusted by creative leaders
            </p>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center">
              <div className="text-center text-surface-dark/40 text-xl font-light">
                Adobe
              </div>
              <div className="text-center text-surface-dark/40 text-xl font-light">
                Figma
              </div>
              <div className="text-center text-surface-dark/40 text-xl font-light">
                Apple
              </div>
              <div className="text-center text-surface-dark/40 text-xl font-light">
                Canva
              </div>
              <div className="text-center text-surface-dark/40 text-xl font-light">
                Behance
              </div>
              <div className="text-center text-surface-dark/40 text-xl font-light">
                Dribbble
              </div>
            </div>
          </div> */}
        </div>
      </section>

      <Footer />

      {/* Enhanced Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface-dark border border-text-inverse/10 rounded-xl p-8 max-w-2xl w-full text-text-inverse relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-text-inverse/50 hover:text-text-inverse"
              >
                ✕
              </button>
              <h3 className="text-3xl font-light mb-4">
                {selectedProject.title}
              </h3>
              <div className="aspect-video mb-6 rounded-lg overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-lg text-text-inverse/80 leading-relaxed mb-6">
                {selectedProject.description}
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-surface-light/5 rounded border border-text-inverse/10">
                  <h5 className="font-medium mb-2 text-sm">Design Elements</h5>
                  <ul className="text-sm text-text-inverse/60 space-y-1">
                    <li>• Visual Hierarchy</li>
                    <li>• Color Theory</li>
                    <li>• Typography</li>
                  </ul>
                </div>
                <div className="p-4 bg-surface-light/5 rounded border border-text-inverse/10">
                  <h5 className="font-medium mb-2 text-sm">Impact</h5>
                  <ul className="text-sm text-text-inverse/60 space-y-1">
                    <li>• User Engagement</li>
                    <li>• Brand Recognition</li>
                    <li>• Conversion Rate</li>
                  </ul>
                </div>
              </div>
              <div className="p-4 bg-surface-light/5 rounded border border-text-inverse/10">
                <p className="text-sm text-text-inverse/60">
                  Full design case study with wireframes, prototypes, and user
                  testing results available upon request. Contact us to see the
                  complete documentation for this project.
                </p>
              </div>
              <div className="flex space-x-4 mt-6">
                <Link
                  to="/contact"
                  className="px-6 py-3 bg-text-inverse text-surface-dark rounded-full hover:opacity-90 transition-opacity font-medium"
                >
                  Start Similar Project
                </Link>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-3 border border-text-inverse/30 rounded-full hover:bg-text-inverse/10 transition-colors"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CreativeDesignPage;
