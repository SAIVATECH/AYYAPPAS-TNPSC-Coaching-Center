 "use client";

import { motion } from "framer-motion";
import EnquiryForm from "./EnquiryForm";

const contactInfo = [
  {
    icon: "📍",
    title: "Address",
    value: "Kovilpatti, Tamil Nadu, India",
    link: null,
  },
  {
    icon: "📞",
    title: "Phone",
    value: "+91 XXXXXXXXXX",
    link: "tel:+91XXXXXXXXXX",
  },
  {
    icon: "💬",
    title: "WhatsApp",
    value: "Chat with us",
    link: "https://wa.me/91XXXXXXXXXX",
  },
  {
    icon: "📸",
    title: "Instagram",
    value: "@ayyappas_tnpsc",
    link: "https://instagram.com/ayyappas_tnpsc",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(99,102,241,0.05),transparent_50%)]" />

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
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 font-[family-name:var(--font-outfit)]">
            Contact{" "}
            <span className="gradient-text">Us</span>
          </h2>
          <p className="text-text-secondary mt-4 max-w-xl mx-auto">
            Visit us or get in touch — we&apos;re here to help you start your exam preparation journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Contact Info + Map */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  {info.link ? (
                    <a
                      href={info.link}
                      target={info.link.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="glass rounded-xl p-4 flex items-center gap-4 hover:bg-white/10 transition-all duration-300 group block"
                    >
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-text-secondary text-xs">{info.title}</p>
                        <p className="text-white font-medium text-sm">{info.value}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="glass rounded-xl p-4 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center text-xl">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-text-secondary text-xs">{info.title}</p>
                        <p className="text-white font-medium text-sm">{info.value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Google Maps Embed */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="glass rounded-2xl overflow-hidden"
            >
              <iframe
                title="AYYAPPAS TNPSC Coaching Center - Kovilpatti Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31579.87562!2d77.86!3d9.17!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06becf8d5e4c1d%3A0x4065b70f7c7e6c0!2sKovilpatti%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>

          {/* Right: Enquiry Form */}
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
