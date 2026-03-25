"use client";

import { motion } from "framer-motion";

const reasons = [
  {
    icon: "🤝",
    title: "Friendly & Easy Teaching",
    description: "Our expert faculty break down complex topics into simple, easy-to-understand concepts.",
  },
  {
    icon: "📖",
    title: "Dedicated Study Hall",
    description: "A peaceful, well-equipped study environment available for all enrolled students.",
  },
  {
    icon: "🖥️",
    title: "Offline + Online Classes",
    description: "Choose the mode that suits you — attend classes in person or from the comfort of your home.",
  },
  {
    icon: "🏆",
    title: "Proven Student Success",
    description: "Our students consistently clear TNPSC and other government exams with flying colors.",
  },
  {
    icon: "🌿",
    title: "Peaceful Study Environment",
    description: "A calm, distraction-free atmosphere designed to help you focus and succeed.",
  },
  {
    icon: "📝",
    title: "Comprehensive Study Material",
    description: "Well-researched notes and practice tests tailored for TNPSC and government exams.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.05),transparent_70%)]" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 font-[family-name:var(--font-outfit)]">
            Why Students{" "}
            <span className="gradient-text">Trust Us</span>
          </h2>
          <p className="text-text-secondary mt-4 max-w-xl mx-auto">
            We are committed to providing the best coaching experience for government exam aspirants.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass rounded-2xl p-6 card-hover cursor-default group"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {reason.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 font-[family-name:var(--font-outfit)]">
                {reason.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
