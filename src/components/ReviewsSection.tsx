"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";

const reviews = [
  {
    name: "Karthik S.",
    review: "Good environment for study. Friendly teaching. The faculty makes every concept very clear and easy to understand.",
    rating: 5,
    course: "TNPSC Group 4",
  },
  {
    name: "Priya M.",
    review: "Best coaching center for TNPSC. I cleared my Group 4 exam in the first attempt thanks to their guidance.",
    rating: 5,
    course: "TNPSC Group 4",
  },
  {
    name: "Rajesh K.",
    review: "Easy to understand teaching. The study materials provided are very comprehensive and exam-oriented.",
    rating: 5,
    course: "TNPSC Group 2",
  },
  {
    name: "Divya R.",
    review: "Nice study hall environment. I loved the peaceful atmosphere. Perfect place for serious exam preparation.",
    rating: 5,
    course: "SSC CGL",
  },
  {
    name: "Suresh V.",
    review: "Very supportive faculty. They go above and beyond to ensure every student understands the concepts clearly.",
    rating: 5,
    course: "Banking",
  },
  {
    name: "Meena L.",
    review: "The online classes are just as effective as offline ones. Great flexibility for working professionals like me.",
    rating: 5,
    course: "TNPSC Group 2",
  },
  {
    name: "Arun P.",
    review: "Excellent coaching center with dedicated teachers. The mock tests helped me improve my speed and accuracy.",
    rating: 5,
    course: "TNPSC Group 4",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < rating ? "text-accent" : "text-surface-lighter"}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextReview = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % reviews.length);
  }, []);

  const prevReview = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextReview, 5000);
    return () => clearInterval(timer);
  }, [nextReview]);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <section id="reviews" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(99,102,241,0.08),transparent_60%)]" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Student Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 font-[family-name:var(--font-outfit)]">
            What Our Students{" "}
            <span className="gradient-text">Say</span>
          </h2>
          <p className="text-text-secondary mt-4">
            Real feedback from students who trusted us with their exam preparation.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <div className="glass rounded-3xl p-8 md:p-12 min-h-[280px] flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="text-center"
              >
                <div className="text-5xl mb-4">❝</div>
                <p className="text-lg md:text-xl text-white/90 italic leading-relaxed mb-6 max-w-2xl mx-auto">
                  {reviews[current].review}
                </p>
                <StarRating rating={reviews[current].rating} />
                <div className="mt-4">
                  <p className="text-white font-semibold text-lg">
                    {reviews[current].name}
                  </p>
                  <p className="text-text-secondary text-sm">
                    {reviews[current].course} Student
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav Buttons */}
          <button
            onClick={prevReview}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 md:-translate-x-6 w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
            aria-label="Previous review"
          >
            ←
          </button>
          <button
            onClick={nextReview}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 md:translate-x-6 w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
            aria-label="Next review"
          >
            →
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > current ? 1 : -1);
                setCurrent(i);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === current
                  ? "bg-primary w-8"
                  : "bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>

        {/* Google Rating Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center mt-10"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 glass rounded-full">
            <span className="text-2xl">⭐</span>
            <div className="text-left">
              <p className="text-white font-semibold">5.0 Rating on Google</p>
              <p className="text-text-secondary text-xs">Based on 7+ reviews</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
