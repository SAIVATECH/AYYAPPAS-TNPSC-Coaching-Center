"use client";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Why Us", href: "#why-us" },
  { name: "Courses", href: "#courses" },
  { name: "Reviews", href: "#reviews" },
  { name: "Facilities", href: "#facilities" },
  { name: "Contact", href: "#contact" },
];

const courses = [
  "TNPSC Group 4",
  "TNPSC Group 2",
  "SSC CGL",
  "Banking",
  "UPSC Foundation",
  "RRB / LIC",
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="absolute inset-0 bg-surface-light/50" />

      <div className="max-w-6xl mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                A
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-[family-name:var(--font-outfit)]">
                  AYYAPPAS
                </h3>
                <p className="text-[10px] text-text-secondary -mt-1 tracking-wider">
                  TNPSC COACHING CENTER
                </p>
              </div>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed mb-4">
              Top TNPSC & Government Exam Coaching Center in Kovilpatti, Tamil Nadu. 
              Join us for expert guidance and proven results.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              <a
                href="https://instagram.com/ayyappas_tnpsc"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-sm hover:bg-white/10 transition-colors"
                aria-label="Instagram"
              >
                📸
              </a>
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-sm hover:bg-white/10 transition-colors"
                aria-label="WhatsApp"
              >
                💬
              </a>
              <a
                href="tel:+91XXXXXXXXXX"
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-sm hover:bg-white/10 transition-colors"
                aria-label="Phone"
              >
                📞
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 font-[family-name:var(--font-outfit)]">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-text-secondary text-sm hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-white font-semibold mb-4 font-[family-name:var(--font-outfit)]">
              Our Courses
            </h4>
            <ul className="space-y-2.5">
              {courses.map((course) => (
                <li key={course}>
                  <a
                    href="#courses"
                    className="text-text-secondary text-sm hover:text-white transition-colors"
                  >
                    {course}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 font-[family-name:var(--font-outfit)]">
              Contact Info
            </h4>
            <ul className="space-y-3 text-text-secondary text-sm">
              <li className="flex items-start gap-2">
                <span>📍</span>
                <span>Kovilpatti, Tamil Nadu, India</span>
              </li>
              <li>
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="flex items-start gap-2 hover:text-white transition-colors"
                >
                  <span>📞</span>
                  <span>+91 XXXXXXXXXX</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/91XXXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 hover:text-white transition-colors"
                >
                  <span>💬</span>
                  <span>WhatsApp Us</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 mt-12 pt-8 text-center">
          <p className="text-text-secondary text-sm">
            © {new Date().getFullYear()} AYYAPPAS TNPSC Coaching Center. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
