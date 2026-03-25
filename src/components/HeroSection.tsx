"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function Particle({ delay, size, x, y, duration }: { delay: number; size: number; x: string; y: string; duration: number }) {
  return (
    <motion.div
      className="particle bg-primary/20"
      style={{ width: size, height: size, left: x, top: y }}
      animate={{
        y: [0, -30, 0],
        opacity: [0, 0.6, 0],
        scale: [0.5, 1, 0.5],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

const particles = [
  { delay: 0, size: 6, x: "10%", y: "20%", duration: 4 },
  { delay: 0.5, size: 4, x: "20%", y: "60%", duration: 5 },
  { delay: 1, size: 8, x: "30%", y: "40%", duration: 3.5 },
  { delay: 1.5, size: 5, x: "50%", y: "30%", duration: 4.5 },
  { delay: 0.3, size: 7, x: "65%", y: "70%", duration: 3.8 },
  { delay: 0.8, size: 3, x: "75%", y: "25%", duration: 5.2 },
  { delay: 1.2, size: 6, x: "85%", y: "50%", duration: 4.2 },
  { delay: 0.6, size: 4, x: "40%", y: "80%", duration: 4.8 },
  { delay: 1.8, size: 5, x: "55%", y: "15%", duration: 3.6 },
  { delay: 0.2, size: 7, x: "90%", y: "40%", duration: 4.4 },
];

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(168,85,247,0.1),transparent_50%)]" />

      {/* Particles */}
      {mounted && particles.map((p, i) => <Particle key={i} {...p} />)}

      {/* Floating Orbs */}
      <motion.div
        className="absolute w-72 h-72 rounded-full bg-primary/5 blur-3xl"
        animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{ top: "10%", left: "10%" }}
      />
      <motion.div
        className="absolute w-96 h-96 rounded-full bg-purple-500/5 blur-3xl"
        animate={{ x: [0, -40, 0], y: [0, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{ bottom: "10%", right: "5%" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-20">
        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent/30 mb-8"
        >
          <span className="text-accent text-sm">⭐ 5.0 Rating</span>
          <span className="text-white/30">|</span>
          <span className="text-text-secondary text-sm">7+ Reviews</span>
          <span className="text-white/30">|</span>
          <span className="text-text-secondary text-sm">📍 Kovilpatti</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 font-[family-name:var(--font-outfit)]"
        >
          Crack{" "}
          <span className="gradient-text">TNPSC</span>
          {" & "}
          <br className="hidden sm:block" />
          Government Exams
          <br />
          with{" "}
          <span className="gradient-text-gold">Expert Coaching</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-10"
        >
          Proven results • Friendly teaching • Study hall access
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href="tel:+91XXXXXXXXXX"
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-primary to-purple-500 text-white rounded-xl text-lg font-semibold btn-glow flex items-center justify-center gap-2"
          >
            📞 Call Now
          </a>
          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-whatsapp/10 text-whatsapp border-2 border-whatsapp/40 rounded-xl text-lg font-semibold hover:bg-whatsapp/20 transition-all duration-300 flex items-center justify-center gap-2"
          >
            💬 WhatsApp Now
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-8 md:gap-16"
        >
          {[
            { value: "500+", label: "Students Trained" },
            { value: "5.0", label: "Google Rating" },
            { value: "6+", label: "Courses Offered" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text font-[family-name:var(--font-outfit)]">
                {stat.value}
              </div>
              <div className="text-sm text-text-secondary mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5">
          <motion.div
            className="w-1.5 h-1.5 bg-white/60 rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
