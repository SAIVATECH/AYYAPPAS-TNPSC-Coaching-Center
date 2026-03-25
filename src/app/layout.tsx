import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "AYYAPPAS TNPSC Coaching Center | Best Government Exam Coaching in Kovilpatti",
  description: "Crack TNPSC & Government Exams with expert coaching at AYYAPPAS TNPSC Coaching Center, Kovilpatti. Friendly teaching, dedicated study hall, offline & online classes. Enroll now!",
  keywords: "TNPSC coaching in Kovilpatti, Best TNPSC coaching center, Government exam coaching Tamil Nadu, TNPSC Group 4, TNPSC Group 2, SSC CGL coaching, Banking exam coaching, UPSC coaching Kovilpatti",
  openGraph: {
    title: "AYYAPPAS TNPSC Coaching Center | Best Government Exam Coaching in Kovilpatti",
    description: "Crack TNPSC & Government Exams with expert coaching. Proven results, friendly teaching, study hall access.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
