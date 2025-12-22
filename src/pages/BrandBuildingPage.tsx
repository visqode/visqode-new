import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  {
    title: "Brand Strategy",
    projects: [
      {
        title: "Nexus Tech Strategy",
        image:
          "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description:
          "Comprehensive market positioning for a leading tech firm.",
      },
      {
        title: "EcoGrowth Roadmap",
        image:
          "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description:
          "Sustainability-focused brand strategy for a green energy startup.",
      },
      {
        title: "UrbanStyle Positioning",
        image:
          "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Rebranding strategy for a modern fashion retailer.",
      },
    ],
  },
  {
    title: "Visual Identity",
    projects: [
      {
        title: "Flow Logo System",
        image:
          "https://images.unsplash.com/photo-1620336655055-bd87c5d1d73f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Dynamic logo system for a data analytics company.",
      },
      {
        title: "Visqode Color Palette",
        image:
          "https://images.unsplash.com/photo-1579546929662-711aa81148cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description:
          "Calming and professional color scheme for a wellness brand.",
      },
      {
        title: "Apex Typography",
        image:
          "https://images.unsplash.com/photo-1626713170461-52e7febd21e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Custom typography design for a luxury automotive brand.",
      },
    ],
  },
  {
    title: "Brand Guidelines",
    projects: [
      {
        title: "Nova Brand Book",
        image:
          "https://images.unsplash.com/photo-1545235617-9465d2a55698?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description:
          "Detailed style guide ensuring consistency across all channels.",
      },
      {
        title: "Pixel Perfect Manual",
        image:
          "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Usage rules for digital and print assets.",
      },
      {
        title: "Core Values Guide",
        image:
          "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Internal documentation of brand voice and mission.",
      },
    ],
  },
  {
    title: "Logo Design",
    projects: [
      {
        title: "Vertex Icon",
        image:
          "https://images.unsplash.com/photo-1634942537034-2531766767d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Minimalist geometric logo for an architectural firm.",
      },
      {
        title: "Bloom Symbol",
        image:
          "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Organic and fresh logo for a florist network.",
      },
      {
        title: "Swift Mark",
        image:
          "https://images.unsplash.com/photo-1567446537711-4302c76e0b8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Fast and energetic logo for a logistics company.",
      },
    ],
  },
  {
    title: "Brand Messaging",
    projects: [
      {
        title: "ClearVoice Tone",
        image:
          "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Defining the verbal identity for a fintech app.",
      },
      {
        title: "StoryArc Narrative",
        image:
          "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Compelling brand story for a non-profit organization.",
      },
      {
        title: "Tagline Series",
        image:
          "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Memorable taglines for a beverage launch.",
      },
    ],
  },
  {
    title: "Market Positioning",
    projects: [
      {
        title: "Niche Finder",
        image:
          "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description:
          "Identifying the perfect market segment for a new coffee brand.",
      },
      {
        title: "Competitor Analysis",
        image:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "In-depth review of the competitive landscape.",
      },
      {
        title: "Value Prop Refinement",
        image:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description:
          "Clarifying the unique selling proposition for a SaaS tool.",
      },
    ],
  },
];

// Add Testimonials Data
const testimonials = [
  {
    id: 1,
    name: "Michael Thompson",
    role: "CEO, Nexus Technologies",
    content:
      "The brand strategy they developed transformed our market positioning completely. Within 6 months, we saw a 120% increase in brand recognition and secured three major partnerships that were previously out of reach.",
    rating: 5,
    project: "Nexus Tech Strategy",
  },
  {
    id: 2,
    name: "Olivia Martinez",
    role: "Founder, EcoGrowth Solutions",
    content:
      "Their approach to sustainability-focused branding was revolutionary for our green energy startup. The visual identity perfectly captured our mission, resulting in a 75% increase in investor interest and media coverage.",
    rating: 5,
    project: "EcoGrowth Roadmap",
  },
  {
    id: 3,
    name: "David Kim",
    role: "Marketing Director, UrbanStyle Collective",
    content:
      "The rebranding strategy they crafted elevated us from a local retailer to a recognized fashion brand. Our online sales grew by 300% in the first year, and we're now featured in major fashion publications.",
    rating: 5,
    project: "UrbanStyle Positioning",
  },
];

// Add FAQ Data
const faqs = [
  {
    question:
      "What's the typical timeline for a complete brand building project?",
    answer:
      "A comprehensive brand building project typically takes 8-12 weeks. This includes: Discovery & Research (2 weeks), Strategy Development (3 weeks), Visual Identity Creation (3 weeks), and Brand Guidelines Production (2 weeks). We work efficiently while ensuring thorough research and creative excellence.",
  },
  {
    question: "Do you work with startups as well as established companies?",
    answer:
      "Absolutely! We work with businesses at all stages. For startups, we focus on foundational brand building - establishing core identity, positioning, and market entry strategy. For established companies, we specialize in rebranding, brand evolution, and market repositioning to stay competitive.",
  },
  {
    question: "How do you ensure our brand will stand out in a crowded market?",
    answer:
      "We conduct thorough market analysis, competitive research, and audience segmentation to identify unique opportunities. Our strategy focuses on authentic differentiation rather than just being different. We build brands with meaningful purpose that resonate emotionally with target audiences.",
  },
  {
    question: "What deliverables are included in your brand building packages?",
    answer:
      "Our comprehensive packages include: Brand Strategy Document, Visual Identity System (logo, color palette, typography), Brand Guidelines, Messaging Framework, Marketing Templates, and Implementation Roadmap. We also provide training sessions for your team on brand application.",
  },
  {
    question: "How do you measure the success of a brand building project?",
    answer:
      "We track both quantitative and qualitative metrics including: Brand Awareness (surveys, recognition studies), Brand Perception (sentiment analysis), Market Share Growth, Customer Loyalty Metrics, and Business KPIs (sales, leads, conversions). We establish benchmarks and provide quarterly progress reports.",
  },
  {
    question: "What happens after the brand building project is complete?",
    answer:
      "We provide ongoing brand management support including: Quarterly Brand Health Checks, Adaptation for New Markets/Products, Team Training Refreshers, and Evolution Strategy Sessions. Many clients continue with our retainer services for long-term brand stewardship.",
  },
];

const BrandBuildingPage = () => {
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<{
    title: string;
    image: string;
    description: string;
  } | null>(null);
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
            src="https://images.unsplash.com/photo-1545235617-9465d2a55698?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Brand Building Background"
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
              Brand Building
            </h1>
            <p className="text-xl md:text-2xl font-light text-text-inverse/90 max-w-3xl leading-relaxed">
              Strategic brand development that positions you for success and
              creates lasting connections with your audience. A strong brand
              builds trust, commands premium value, and fuels growth.
            </p>

            {/* Stats Section - Brand Impact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-12 pt-8 border-t border-text-inverse/20"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <div className="text-3xl md:text-4xl font-light mb-2">
                    60%
                  </div>
                  <div className="text-sm text-text-inverse/70">
                    More Referrals
                  </div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-light mb-2">4x</div>
                  <div className="text-sm text-text-inverse/70">
                    Faster Growth
                  </div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-light mb-2">
                    77%
                  </div>
                  <div className="text-sm text-text-inverse/70">
                    Business Generated Online
                  </div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-light mb-2">
                    High
                  </div>
                  <div className="text-sm text-text-inverse/70">
                    Firm Valuation
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Services List with Images */}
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
              We develop cohesive brand identities from strategy to execution. A
              unified visual and verbal identity builds recognition and trust
              with your audience.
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
              Brand Success Stories
            </h2>
            <p className="text-text-inverse/60 max-w-2xl mx-auto">
              Hear from companies that transformed their identity and market
              position with our strategic brand building expertise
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
                  95%
                </div>
                <div className="text-sm text-text-inverse/60">
                  Brand Recall Rate
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-light mb-2 text-text-inverse">
                  4.9/5
                </div>
                <div className="text-sm text-text-inverse/60">
                  Client Satisfaction
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-light mb-2 text-text-inverse">
                  180+
                </div>
                <div className="text-sm text-text-inverse/60">Brands Built</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-light mb-2 text-text-inverse">
                  2.3x
                </div>
                <div className="text-sm text-text-inverse/60">Average ROI</div>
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
              Everything you need to know about our strategic brand building
              services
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
              Our brand strategy team is here to help you understand how we can
              build a powerful brand identity that drives business growth
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 border border-text-inverse/30 rounded-full hover:bg-text-inverse hover:text-surface-dark transition-all duration-300 group"
            >
              Contact Our Brand Team
              <span className="ml-2 group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Strong CTA with Client Logos */}
      <section className="py-20 md:py-28 bg-text-inverse text-surface-dark">
        <div className="container text-center">
          <h2 className="text-4xl md:text-6xl font-light mb-8">
            Ready to Build Your Brand?
          </h2>
          <p className="text-xl text-surface-dark/70 mb-8 max-w-2xl mx-auto">
            Join brands who have transformed their identity and market presence
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-surface-dark text-text-inverse text-lg rounded-full hover:opacity-90 transition-opacity"
          >
            Start Your Brand Project
          </Link>

          {/* Client Logos Section */}
          {/* <div className="mt-16 pt-12 border-t border-surface-dark/20">
            <p className="text-center text-surface-dark/60 mb-8">
              Trusted by leading companies
            </p>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center">
              <div className="text-center text-surface-dark/40 text-xl font-light">
                Apple
              </div>
              <div className="text-center text-surface-dark/40 text-xl font-light">
                Nike
              </div>
              <div className="text-center text-surface-dark/40 text-xl font-light">
                Airbnb
              </div>
              <div className="text-center text-surface-dark/40 text-xl font-light">
                Tesla
              </div>
              <div className="text-center text-surface-dark/40 text-xl font-light">
                Spotify
              </div>
              <div className="text-center text-surface-dark/40 text-xl font-light">
                Starbucks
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
                  <h5 className="font-medium mb-2 text-sm">Key Elements</h5>
                  <ul className="text-sm text-text-inverse/60 space-y-1">
                    <li>• Strategic Positioning</li>
                    <li>• Visual Identity</li>
                    <li>• Market Analysis</li>
                  </ul>
                </div>
                <div className="p-4 bg-surface-light/5 rounded border border-text-inverse/10">
                  <h5 className="font-medium mb-2 text-sm">Outcomes</h5>
                  <ul className="text-sm text-text-inverse/60 space-y-1">
                    <li>• Brand Recognition</li>
                    <li>• Audience Engagement</li>
                    <li>• Market Leadership</li>
                  </ul>
                </div>
              </div>
              <div className="p-4 bg-surface-light/5 rounded border border-text-inverse/10">
                <p className="text-sm text-text-inverse/60">
                  Full case study with detailed brand strategy, implementation
                  process, and results available upon request. Contact us to see
                  the complete documentation for this project.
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

export default BrandBuildingPage;
