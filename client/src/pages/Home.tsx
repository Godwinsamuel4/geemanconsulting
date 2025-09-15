import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import CoursesSection from "@/components/CoursesSection";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import PartnersSection from "@/components/PartnersSection";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import SEOHead from "@/components/SEOHead";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* SEO Head */}
      <SEOHead 
        title="Innovative Solutions for Your Business"
        description="Discover our cutting-edge services and courses designed to drive growth and success for your business."
        keywords="services, courses, business solutions, innovation, growth"
      />

      {/* Theme Toggle - Fixed Position */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <CoursesSection />
        <TestimonialsSection />
        <PartnersSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}