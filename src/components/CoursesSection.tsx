"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";

const courses = [
  {
    title: "TNPSC Group 4",
    description: "Complete preparation for TNPSC Group 4 — CCSE IV (VAO, Junior Assistant, Typist) with focused syllabus coverage.",
    badge: "Most Popular",
    color: "from-blue-500 to-indigo-600",
  },
  {
    title: "TNPSC Group 2",
    description: "In-depth coaching for Group 2 & 2A exams covering all subjects with test series and mock interviews.",
    badge: "Trending",
    color: "from-purple-500 to-pink-600",
  },
  {
    title: "SSC CGL",
    description: "Expert coaching for SSC Combined Graduate Level exam with comprehensive study materials and practice tests.",
    badge: "",
    color: "from-emerald-500 to-teal-600",
  },
  {
    title: "Banking (IBPS/SBI)",
    description: "Crack banking exams — IBPS PO, Clerk, SBI PO, and SBI Clerk with specialized faculty guidance.",
    badge: "",
    color: "from-amber-500 to-orange-600",
  },
  {
    title: "UPSC Foundation",
    description: "Build a strong foundation for UPSC Civil Services with our comprehensive prelims and mains preparation.",
    badge: "New",
    color: "from-rose-500 to-red-600",
  },
  {
    title: "RRB / LIC Exams",
    description: "Prepare for Railway Recruitment Board and LIC AAO/ADO exams with targeted coaching and mock tests.",
    badge: "",
    color: "from-cyan-500 to-blue-600",
  },
];

function TiltCard({ course, index }: { course: typeof courses[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
  };

  const handleMouseLeave = () => {
    setTransform("perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)");
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transition: "transform 0.15s ease-out" }}
      className="glass rounded-2xl overflow-hidden group"
    >
      {/* Top Gradient Bar */}
      <div className={`h-1.5 bg-gradient-to-r ${course.color}`} />

      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-bold text-white font-[family-name:var(--font-outfit)]">
            {course.title}
          </h3>
          {course.badge && (
            <span className={`px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r ${course.color} text-white`}>
              {course.badge}
            </span>
          )}
        </div>

        <p className="text-text-secondary text-sm leading-relaxed mb-6">
          {course.description}
        </p>

        <a
          href="https://wa.me/91XXXXXXXXXX"
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r ${course.color} text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all duration-300 group-hover:scale-105`}
        >
          Enquire Now →
        </a>
      </div>
    </motion.div>
  );
}

export default function CoursesSection() {
  return (
    <section id="courses" className="section-padding relative overflow-hidden">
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
            Our Courses
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 font-[family-name:var(--font-outfit)]">
            Courses We{" "}
            <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-text-secondary mt-4 max-w-xl mx-auto">
            Comprehensive coaching programs designed to help you crack government exams with confidence.
          </p>
        </motion.div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, i) => (
            <TiltCard key={i} course={course} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
