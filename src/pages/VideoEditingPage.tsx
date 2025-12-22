import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// 优化的服务数据，移除所有引用痕迹
const services = [
  {
    title: "Commercial Video Production",
    description:
      "Professional corporate videos that showcase your brand story and manufacturing excellence.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978",
    projects: [
      {
        title: "Tech Product Launch",
        description:
          "High-energy commercial for a new smartphone featuring dynamic animations and graphics.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
      },
      {
        title: "Corporate Vision",
        description:
          "Brand story video for a Fortune 500 company with emotional storytelling.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978",
      },
      {
        title: "Fashion Campaign",
        description:
          "Cinematic ad for a summer clothing line with creative transitions.",
        image: "https://images.unsplash.com/photo-1520006403909-838d6b92c22e",
      },
    ],
  },
  {
    title: "Social Media Content",
    description:
      "Scroll-stopping videos optimized for engagement across all platforms.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71",
    projects: [
      {
        title: "Viral TikTok Series",
        description:
          "Engaging short-form content with trending formats and optimization.",
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71",
      },
      {
        title: "Instagram Reels Pack",
        description:
          "Aesthetic travel reels using consistent branding and visual hierarchy.",
        image: "https://images.unsplash.com/photo-1529236183275-4dcf2bc987e",
      },
      {
        title: "LinkedIn Thought Leadership",
        description:
          "Professional snippets with clear messaging and strategic design.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978",
      },
    ],
  },
  {
    title: "Motion Graphics",
    description:
      "Dynamic animations and kinetic typography that bring concepts to life.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
    projects: [
      {
        title: "Explainer Animation",
        description:
          "2D animation explaining complex features with clean visuals.",
        image: "https://images.unsplash.com/photo-1536240478700-b869070f9279",
      },
      {
        title: "Logo Reveal",
        description:
          "Dynamic 3D logo opening with kinetic energy and modern aesthetics.",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f",
      },
      {
        title: "UI Interaction Demo",
        description:
          "Showcasing app flow through clean transitions and animations.",
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3",
      },
    ],
  },
  {
    title: "Color Grading",
    description:
      "Transform footage with cinematic color palettes that enhance storytelling.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f",
    projects: [
      {
        title: "Cinematic Mood",
        description:
          "Professional color grading for short films with artistic tones.",
        image: "https://images.unsplash.com/photo-1536240478700-b869070f9279",
      },
      {
        title: "Vibrant Commercial",
        description:
          "Color enhancement for advertisements using strategic color psychology.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96",
      },
      {
        title: "Dark & Gritty",
        description:
          "Atmospheric grading with dramatic contrasts and moody tones.",
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
      },
    ],
  },
  {
    title: "Sound Design",
    description:
      "Immersive audio experiences that enhance storytelling through sound.",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96",
    projects: [
      {
        title: "Immersive Soundscape",
        description:
          "Layered audio with ambient effects and strategic enhancement.",
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
      },
      {
        title: "SFX Pack",
        description: "Custom sound effects that enhance user experience.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
      },
      {
        title: "Audio Cleanup",
        description:
          "Restoration of dialogue using advanced noise reduction tools.",
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3",
      },
    ],
  },
  {
    title: "Documentary Editing",
    description:
      "Compelling narrative editing that transforms footage into engaging stories.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
    projects: [
      {
        title: "True Crime Series",
        description:
          "Pacing and narrative editing with suspenseful storytelling.",
        image: "https://images.unsplash.com/photo-1536240478700-b869070f9279",
      },
      {
        title: "Artist Profile",
        description:
          "Intimate look with thoughtful pacing and visual storytelling.",
        image: "https://images.unsplash.com/photo-1520006403909-838d6b92c22e",
      },
      {
        title: "Event Recap",
        description:
          "Highlight reel with energetic pacing and vibrant visuals.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96",
      },
    ],
  },
];

const testimonials = [
  {
    id: 1,
    name: "Alex Morgan",
    role: "Marketing Director, TechFlow Inc.",
    content:
      "The video editing team transformed our product launch footage into a cinematic masterpiece. Engagement increased by 220% across our social channels. Their attention to detail in color grading and pacing was exceptional.",
    rating: 5,
    project: "Tech Product Launch",
  },
  {
    id: 2,
    name: "Sophia Chen",
    role: "Content Manager, Luxe Fashion",
    content:
      "Working with them on our summer campaign was incredible. They understood our brand aesthetic perfectly and delivered content that performed exceptionally well. Our TikTok views increased by 300%.",
    rating: 5,
    project: "Fashion Campaign",
  },
  {
    id: 3,
    name: "Marcus Johnson",
    role: "CEO, StartUp Innovations",
    content:
      "The explainer animation they created for our app was game-changing. Complex features were made simple and engaging. Customer onboarding time reduced by 40% after implementing their video.",
    rating: 5,
    project: "Explainer Animation",
  },
];

// Add FAQ Data
const faqs = [
  {
    question: "What's your typical turnaround time for video editing projects?",
    answer:
      "Turnaround times vary based on project complexity. For standard social media clips (under 1 minute), we deliver within 2-3 business days. For full commercial productions (2-3 minutes), expect 5-7 business days. We provide detailed timelines during project consultation.",
  },
  {
    question: "Do you work with raw footage or edited content?",
    answer:
      "We can work with both! We prefer raw footage for maximum creative control, but we're happy to refine existing edits. Our team handles various formats including ProRes, H.264, RAW, and LOG footage. We'll discuss your source material during our initial consultation.",
  },
  {
    question: "What software and tools do you use for video editing?",
    answer:
      "We use industry-standard software including Adobe Premiere Pro for editing, After Effects for motion graphics, DaVinci Resolve for color grading, and Pro Tools for sound design. Our team stays current with the latest plugins and AI-assisted tools to enhance workflow efficiency.",
  },
  {
    question: "Can you optimize videos for different social media platforms?",
    answer:
      "Absolutely! We specialize in platform-specific optimization. We'll deliver videos tailored for each platform's requirements including aspect ratios (9:16, 1:1, 16:9), file formats, compression settings, and attention span considerations for TikTok, Instagram, YouTube, LinkedIn, and more.",
  },
  {
    question: "What's included in your video editing service package?",
    answer:
      "Our comprehensive service includes: professional editing, color correction, sound design, motion graphics, revisions, format optimization, and strategic recommendations. We offer tiered packages from basic editing to full production with custom options available.",
  },
  {
    question: "How many revision rounds do you include?",
    answer:
      "We include 2-3 revision rounds in our standard packages to ensure complete satisfaction. Additional revisions are available if needed. We maintain clear communication throughout the process to align with your vision from the start.",
  },
];

const VideoEditingPage = () => {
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

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 relative">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Video Editing Background"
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
              Video Editing
            </h1>
            <p className="text-xl md:text-2xl font-light text-text-inverse/90 max-w-3xl leading-relaxed">
              We transform raw footage into compelling visual narratives that
              captivate audiences and drive engagement across all platforms.
            </p>

            {/* Stats Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-12 pt-8 border-t border-text-inverse/20"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <div className="text-3xl md:text-4xl font-light mb-2">
                    850+
                  </div>
                  <div className="text-sm text-text-inverse/70">
                    Projects Completed
                  </div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-light mb-2">
                    40×
                  </div>
                  <div className="text-sm text-text-inverse/70">
                    Share Increase
                  </div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-light mb-2">
                    32%
                  </div>
                  <div className="text-sm text-text-inverse/70">
                    Engagement Growth
                  </div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-light mb-2">
                    100%
                  </div>
                  <div className="text-sm text-text-inverse/70">
                    Client Satisfaction
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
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
              Our Services
            </h2>
            <p className="text-text-inverse/60 max-w-2xl mx-auto">
              Professional video editing services with proven results and
              industry expertise
            </p>
          </motion.div>

          <div className="space-y-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="border border-text-inverse/10 rounded-xl overflow-hidden hover:border-text-inverse/30 transition-all duration-300"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  onClick={() => toggleService(service.title)}
                  className="p-6 md:p-8 flex items-center justify-between group cursor-pointer hover:bg-surface-light/5 transition-all duration-300"
                >
                  <div className="flex items-center space-x-6">
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-light mb-2">
                        {service.title}
                      </h3>
                      <p className="text-text-inverse/60 text-sm max-w-xl">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-2xl text-text-inverse/30 group-hover:text-text-inverse transition-transform duration-300 ${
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
                      className="overflow-hidden bg-surface-dark"
                    >
                      <div className="p-6 md:p-8 border-t border-text-inverse/10">
                        <h4 className="text-lg font-medium mb-6">
                          Project Examples
                        </h4>
                        <div className="grid md:grid-cols-3 gap-6">
                          {service.projects.map((project, idx) => (
                            <div
                              key={idx}
                              onClick={() =>
                                setSelectedProject({
                                  ...project,
                                  service: service.title,
                                })
                              }
                              className="bg-surface-light/5 border border-text-inverse/10 rounded-lg overflow-hidden cursor-pointer hover:border-text-inverse/30 transition-all duration-300 group"
                            >
                              <div className="aspect-video overflow-hidden">
                                <img
                                  src={project.image}
                                  alt={project.title}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                              </div>
                              <div className="p-4">
                                <h4 className="font-medium text-lg mb-2">
                                  {project.title}
                                </h4>
                                <p className="text-sm text-text-inverse/60 line-clamp-2">
                                  {project.description}
                                </p>
                                <button className="mt-3 text-sm text-text-inverse/50 hover:text-text-inverse transition-colors">
                                  View Details →
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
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
              Hear from brands that transformed their visual content with our
              video editing expertise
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
                  98%
                </div>
                <div className="text-sm text-text-inverse/60">
                  Client Retention
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-light mb-2 text-text-inverse">
                  4.9/5
                </div>
                <div className="text-sm text-text-inverse/60">
                  Average Rating
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-light mb-2 text-text-inverse">
                  150+
                </div>
                <div className="text-sm text-text-inverse/60">
                  Happy Clients
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-light mb-2 text-text-inverse">
                  24/7
                </div>
                <div className="text-sm text-text-inverse/60">
                  Support Available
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
              Everything you need to know about our video editing services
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
              Our team is here to help you understand how we can transform your
              video content
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 border border-text-inverse/30 rounded-full hover:bg-text-inverse hover:text-surface-dark transition-all duration-300 group"
            >
              Contact Our Team
              <span className="ml-2 group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-text-inverse text-surface-dark">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-light mb-6">
              Start Your Project
            </h2>
            <p className="text-xl text-surface-dark/70 mb-8 max-w-2xl mx-auto">
              Transform your raw footage into engaging visual content that
              drives results
            </p>
            <Link
              to="/contact"
              className="inline-block px-8 py-4 bg-surface-dark text-text-inverse text-lg rounded-full hover:opacity-90 transition-opacity font-medium"
            >
              Contact Us Today
            </Link>
          </div>

          {/* Client Logos */}
          {/* <div className="mt-16 pt-12 border-t border-surface-dark/20">
            <p className="text-center text-surface-dark/60 mb-8">
              Trusted by Industry Leaders
            </p>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center">
              <div className="text-center text-surface-dark/40 text-xl font-light">
                Spotify
              </div>
              <div className="text-center text-surface-dark/40 text-xl font-light">
                Square
              </div>
              <div className="text-center text-surface-dark/40 text-xl font-light">
                TikTok
              </div>
              <div className="text-center text-surface-dark/40 text-xl font-light">
                Vimeo
              </div>
              <div className="text-center text-surface-dark/40 text-xl font-light">
                Airtable
              </div>
              <div className="text-center text-surface-dark/40 text-xl font-light">
                Canva
              </div>
            </div>
          </div> */}
        </div>
      </section>

      <Footer />

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface-dark border border-text-inverse/10 rounded-xl p-8 max-w-4xl w-full text-text-inverse relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-text-inverse/50 hover:text-text-inverse text-2xl"
              >
                ✕
              </button>

              <div className="mb-6">
                <span className="text-sm font-medium text-text-inverse/50 mb-2 block">
                  {selectedProject.service}
                </span>
                <h3 className="text-3xl font-light mb-4">
                  {selectedProject.title}
                </h3>
              </div>

              <div className="aspect-video rounded-lg overflow-hidden mb-6">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-medium mb-3">Project Details</h4>
                  <p className="text-text-inverse/80 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-surface-light/5 rounded border border-text-inverse/10">
                    <h5 className="font-medium mb-2">Key Features</h5>
                    <ul className="text-sm text-text-inverse/60 space-y-1">
                      <li>• Professional color grading</li>
                      <li>• Strategic storytelling</li>
                      <li>• Platform optimization</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-surface-light/5 rounded border border-text-inverse/10">
                    <h5 className="font-medium mb-2">Results</h5>
                    <ul className="text-sm text-text-inverse/60 space-y-1">
                      <li>• Increased engagement</li>
                      <li>• Brand consistency</li>
                      <li>• Measurable ROI</li>
                    </ul>
                  </div>
                </div>

                <div className="p-4 bg-surface-light/5 rounded border border-text-inverse/10">
                  <p className="text-sm text-text-inverse/60">
                    Full case study with detailed metrics and production
                    breakdown available upon request. Contact us to see complete
                    documentation and discuss your project requirements.
                  </p>
                </div>

                <div className="flex space-x-4">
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
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VideoEditingPage;
