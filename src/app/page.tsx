import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import CoursesSection from "@/components/CoursesSection";
import ReviewsSection from "@/components/ReviewsSection";
import FacilitiesSection from "@/components/FacilitiesSection";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import StickyButtons from "@/components/StickyButtons";
import FloatingPopup from "@/components/FloatingPopup";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <WhyChooseUs />
      <CoursesSection />
      <ReviewsSection />
      <FacilitiesSection />
      <CTASection />
      <ContactSection />
      <Footer />
      <StickyButtons />
      <FloatingPopup />
    </main>
  );
}
