"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const courses = [
  "TNPSC Group 4",
  "TNPSC Group 2",
  "SSC CGL",
  "Banking (IBPS/SBI)",
  "UPSC Foundation",
  "RRB / LIC Exams",
];

export default function EnquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    course: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Enquiry Form Data:", formData);
    alert("Thank you for your enquiry! We will contact you shortly.");
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", phone: "", course: "", message: "" });
    }, 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      id="enquiry"
      className="glass rounded-3xl p-8 md:p-10"
    >
      <h3 className="text-2xl font-bold text-white mb-2 font-[family-name:var(--font-outfit)]">
        📝 Get Free Counselling
      </h3>
      <p className="text-text-secondary text-sm mb-8">
        Fill out the form and we&apos;ll get back to you within 24 hours.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <div>
          <label htmlFor="enquiry-name" className="block text-sm text-text-secondary mb-2">
            Full Name
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter your full name"
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
          />
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="enquiry-phone" className="block text-sm text-text-secondary mb-2">
            Phone Number
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 XXXXX XXXXX"
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
          />
        </div>

        {/* Course */}
        <div>
          <label htmlFor="enquiry-course" className="block text-sm text-text-secondary mb-2">
            Course Interested In
          </label>
          <select
            id="enquiry-course"
            required
            value={formData.course}
            onChange={(e) => setFormData({ ...formData, course: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all appearance-none cursor-pointer"
          >
            <option value="" className="bg-surface">Select a course</option>
            {courses.map((course) => (
              <option key={course} value={course} className="bg-surface">
                {course}
              </option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="enquiry-message" className="block text-sm text-text-secondary mb-2">
            Message (Optional)
          </label>
          <textarea
            id="enquiry-message"
            rows={3}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Any specific queries..."
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all resize-none"
          />
        </div>

        {/* Submit */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full py-4 rounded-xl text-lg font-semibold transition-all duration-300 ${
            submitted
              ? "bg-green-500 text-white"
              : "bg-gradient-to-r from-primary to-purple-500 text-white btn-glow"
          }`}
          disabled={submitted}
        >
          {submitted ? "✅ Enquiry Submitted!" : "👉 Get Free Counselling"}
        </motion.button>
      </form>
    </motion.div>
  );
}
