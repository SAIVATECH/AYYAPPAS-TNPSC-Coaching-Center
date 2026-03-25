"use client";

import { motion } from "framer-motion";

const facilities = [
  {
    icon: "📖",
    title: "Study Hall Available",
    description: "Dedicated, quiet study hall open for enrolled students throughout the day.",
  },
  {
    icon: "🖥️",
    title: "Online + Offline Classes",
    description: "Flexible learning modes — attend classes physically or join from home.",
  },
  {
    icon: "♿",
    title: "Wheelchair Accessible",
    description: "Our center is fully wheelchair accessible with ramps and wide doorways.",
  },
  {
    icon: "🚻",
    title: "Gender-Neutral Restrooms",
    description: "Inclusive facilities with gender-neutral restroom options available.",
  },
  {
    icon: "🛡️",
    title: "Safe & Friendly Environment",
    description: "A secure, welcoming atmosphere where every student feels comfortable.",
  },
  {
    icon: "📶",
    title: "Free Wi-Fi",
    description: "High-speed internet access available for online research and learning.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

export default function FacilitiesSection() {
  return (
    <section id="facilities" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 gradient-bg" />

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
            Our Facilities
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 font-[family-name:var(--font-outfit)]">
            World-Class{" "}
            <span className="gradient-text">Facilities</span>
          </h2>
          <p className="text-text-secondary mt-4 max-w-xl mx-auto">
            Everything you need for a comfortable and productive learning experience.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {facilities.map((facility, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="glass rounded-2xl p-6 text-center group cursor-default"
            >
              <motion.div
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center text-3xl mx-auto mb-4"
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                transition={{ duration: 0.4 }}
              >
                {facility.icon}
              </motion.div>
              <h3 className="text-lg font-semibold text-white mb-2 font-[family-name:var(--font-outfit)]">
                {facility.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {facility.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
