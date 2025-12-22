import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Tailormade = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-48 overflow-hidden"
    >
      {/* Background with parallax gradient overlay */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 bg-gradient-to-b from-surface-dark via-surface-dark/95 to-surface-dark"
      />

      {/* Parallax decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [100, -100]) }}
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-text-inverse/10 blur-3xl"
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 50]) }}
          className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-text-inverse/5 blur-2xl"
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [80, -80]) }}
          className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full bg-text-inverse/5 blur-xl"
        />
      </div>

      <motion.div
        style={{ y: textY, opacity, scale }}
        className="container relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-light tracking-tighter text-text-inverse mb-8">
            VISQODE
          </h2>
          <p className="body-sm text-text-inverse/60 mb-12">
            2019/2025 — DESIGN & DEVELOPMENT
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-text-inverse text-surface-dark rounded-full font-medium transition-all duration-300 hover:shadow-lg hover:shadow-text-inverse/20"
          >
            <span>VIEW PROJECT</span>
            <span className="w-8 h-8 rounded-full bg-surface-dark flex items-center justify-center">
              <svg
                className="w-4 h-4 text-text-inverse"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </span>
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Tailormade;
