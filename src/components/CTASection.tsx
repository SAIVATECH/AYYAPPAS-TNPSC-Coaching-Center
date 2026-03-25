"use client";

import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-cta opacity-90" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1),transparent_70%)]" />
      
      {/* Floating Orbs */}
      <motion.div
        className="absolute w-64 h-64 rounded-full bg-white/5 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        style={{ top: "10%", left: "5%" }}
      />
      <motion.div
        className="absolute w-48 h-48 rounded-full bg-white/5 blur-3xl"
        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        style={{ bottom: "10%", right: "10%" }}
      />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Urgency Badge */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 rounded-full mb-8 border border-white/20"
          >
            <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
            <span className="text-white text-sm font-semibold">🚨 Limited Seats Available</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 font-[family-name:var(--font-outfit)]">
            Don&apos;t Wait — Start Your
            <br />
            Government Exam Prep{" "}
            <span className="text-accent-light">Today!</span>
          </h2>

          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
            Join hundreds of successful students who trusted AYYAPPAS TNPSC Coaching Center. 
            Enroll now and take the first step towards your dream government job.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-whatsapp text-white rounded-xl text-lg font-semibold hover:bg-whatsapp/90 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-green-500/20"
            >
              💬 WhatsApp Now
            </a>
            <a
              href="tel:+91XXXXXXXXXX"
              className="w-full sm:w-auto px-8 py-4 bg-white text-primary-dark rounded-xl text-lg font-semibold hover:bg-white/90 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
            >
              📞 Call Now
            </a>
            <a
              href="#enquiry"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white border-2 border-white/30 rounded-xl text-lg font-semibold hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2"
            >
              📝 Enquiry Form
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
