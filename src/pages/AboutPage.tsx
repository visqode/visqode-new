import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const teamMembers = [
  {
    id: 1,
    name: "A. Mahin",
    role: "Founder & CEO / Head of Product",
    image: "/mahin.jpg",
  },
  {
    id: 2,
    name: "Yousuf",
    role: "Senior UX/UI Designer",
    image: "/yousuf.jpg",
  },
  {
    id: 3,
    name: "MD. Anas",
    role: "No-Code Developer",
    image: "/anas.jpg",
  },
  {
    id: 4,
    name: "Rehman",
    role: "Brand Strategist",
    image: "/rehman.jpg",
  },
  {
    id: 5,
    name: "Adnan",
    role: "Graphic Designer",
    image: "",
  },
  {
    id: 6,
    name: "S. M. Pavel",
    role: "Business Strategist",
    image: "",
  },
];

const whatWeDo = [
  {
    title: "Video Editing",
    description:
      "Professional video editing and post-production that transforms raw footage into compelling visual stories.",
    link: "/video-editing",
  },
  {
    title: "Creative Design",
    description:
      "Stunning visual designs from UI/UX to print materials that communicate your brand essence.",
    link: "/creative-design",
  },
  {
    title: "Brand Building",
    description:
      "Strategic brand development and identity creation that positions you for success.",
    link: "/brand-building",
  },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-surface-dark text-text-inverse">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-[0.95] tracking-tight mb-8">
              We are Visqode
            </h1>
            <p className="text-xl md:text-2xl font-light text-text-inverse/70 max-w-3xl leading-relaxed">
              A creative studio dedicated to crafting exceptional visual
              experiences. We blend artistry with strategy to help brands tell
              their stories in the most compelling ways.
            </p>
          </motion.div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-20 md:py-28 border-t border-text-inverse/10">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
              What We Do
            </h2>
            <p className="text-text-inverse/60 max-w-xl">
              We specialize in three core areas that work together to elevate
              your brand.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {whatWeDo.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group"
              >
                <Link
                  to={item.link}
                  className="block p-8 border border-text-inverse/10 hover:border-text-inverse/30 transition-colors duration-300"
                >
                  <h3 className="text-xl font-medium mb-4">{item.title}</h3>
                  <p className="text-sm text-text-inverse/60 leading-relaxed mb-6">
                    {item.description}
                  </p>
                  <span className="text-sm text-text-inverse/50 group-hover:text-text-inverse transition-colors duration-300">
                    Learn more →
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-28 border-t border-text-inverse/10">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4">
              Our Team
            </h2>
            <p className="text-text-inverse/60 max-w-xl">
              A talented group of creatives, strategists, and technologists
              working together.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group"
              >
                <div
                  style={{ width: "70%" }}
                  className="aspect-[3/4] bg-surface-light/10 mb-4 overflow-hidden"
                >
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-text-inverse/5 to-text-inverse/10 flex items-center justify-center">
                      <span className="text-4xl font-light text-text-inverse/20">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-medium">{member.name}</h3>
                <p className="text-sm text-text-inverse/50">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
