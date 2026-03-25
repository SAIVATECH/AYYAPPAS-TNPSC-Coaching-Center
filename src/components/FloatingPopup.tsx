"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function FloatingPopup() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!dismissed) setShow(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, [dismissed]);

  const handleDismiss = () => {
    setShow(false);
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          className="fixed bottom-24 left-6 z-50 w-80 max-w-[calc(100vw-3rem)]"
        >
          <div className="glass-strong rounded-2xl p-6 shadow-2xl shadow-black/30 relative">
            {/* Close Button */}
            <button
              onClick={handleDismiss}
              className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-all text-sm"
              aria-label="Close popup"
            >
              ✕
            </button>

            {/* Urgency Badge */}
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
              <span className="text-red-400 text-xs font-semibold">Limited Seats!</span>
            </div>

            <h4 className="text-white font-bold text-lg mb-1 font-[family-name:var(--font-outfit)]">
              🎓 Start Your TNPSC Prep!
            </h4>
            <p className="text-text-secondary text-sm mb-4">
              Get free counselling and join the best coaching center in Kovilpatti.
            </p>

            <div className="flex gap-2">
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 bg-whatsapp text-white rounded-lg text-sm font-semibold text-center hover:bg-whatsapp/90 transition-colors"
              >
                💬 WhatsApp
              </a>
              <a
                href="#enquiry"
                onClick={handleDismiss}
                className="flex-1 py-2.5 bg-gradient-to-r from-primary to-purple-500 text-white rounded-lg text-sm font-semibold text-center btn-glow"
              >
                📝 Enquire
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
