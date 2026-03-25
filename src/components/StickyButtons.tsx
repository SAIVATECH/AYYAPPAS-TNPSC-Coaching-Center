"use client";

import { motion } from "framer-motion";

export default function StickyButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* Call Button */}
      <motion.a
        href="tel:+91XXXXXXXXXX"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 rounded-full bg-call flex items-center justify-center text-white text-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-shadow"
        aria-label="Call us"
      >
        📞
      </motion.a>

      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/91XXXXXXXXXX"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.8, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 rounded-full bg-whatsapp flex items-center justify-center text-white text-xl animate-pulse-glow"
        aria-label="WhatsApp us"
      >
        💬
      </motion.a>
    </div>
  );
}
