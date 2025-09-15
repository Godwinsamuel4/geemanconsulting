import ServiceCard from "./ServiceCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useLocation } from "wouter";

// Import service images
import itServicesImage from "@assets/generated_images/IT_services_illustration_606a7e8e.png";
import travelServicesImage from "@assets/generated_images/Travel_tourism_services_1baa8694.png";
import consultingServicesImage from "@assets/generated_images/Business_consulting_services_1900f061.png";
import supportServicesImage from "@assets/generated_images/Customer_support_services_fa30d041.png";
import educationServicesImage from "@assets/generated_images/Education_training_services_6a1fd794.png";
import aiServicesImage from "@assets/generated_images/AI_services_illustration_cb8c859a.png";
import clothingServicesImage from "@assets/generated_images/Clothing_apparel_business_ea6972c7.png";
import dataVizServicesImage from "@assets/generated_images/Data_visualization_services_6a37be36.png";

const services = [
  {
    title: "Information Technology",
    description: "Comprehensive IT solutions including cloud computing, cybersecurity, and digital transformation services",
    image: itServicesImage,
    features: ["Cloud Computing", "Cybersecurity", "Digital Transformation", "IT Infrastructure"],
    href: "/services"
  },
  {
    title: "Travel & Tourism",
    description: "Complete travel and tourism services including vacation planning and destination management",
    image: travelServicesImage,
    features: ["Vacation Planning", "Corporate Travel", "Destination Management", "Booking Systems"],
    href: "/services"
  },
  {
    title: "Business Consulting",
    description: "Strategic business consulting services to optimize operations and achieve sustainable growth",
    image: consultingServicesImage,
    features: ["Strategic Planning", "Process Optimization", "Financial Advisory", "Market Analysis"],
    href: "/services"
  },
  {
    title: "Support Services",
    description: "Professional customer support and helpdesk services for exceptional client experience",
    image: supportServicesImage,
    features: ["24/7 Support", "Technical Helpdesk", "Live Chat", "Multilingual Support"],
    href: "/services"
  },
  {
    title: "Education & Training",
    description: "Comprehensive educational programs and professional training for skill development",
    image: educationServicesImage,
    features: ["Professional Courses", "Skill Development", "Certification Programs", "Corporate Training"],
    href: "/courses"
  },
  {
    title: "Artificial Intelligence",
    description: "Cutting-edge AI solutions including machine learning and automation systems",
    image: aiServicesImage,
    features: ["Machine Learning", "Process Automation", "AI Chatbots", "Predictive Analytics"],
    href: "/services"
  },
  {
    title: "Clothing & Apparel",
    description: "Fashion and apparel business solutions including design and supply chain management",
    image: clothingServicesImage,
    features: ["Fashion Design", "Supply Chain", "Retail Strategy", "Brand Development"],
    href: "/services"
  },
  {
    title: "Data Visualization",
    description: "Transform complex data into actionable insights with business intelligence solutions",
    image: dataVizServicesImage,
    features: ["Business Intelligence", "Interactive Charts", "Data Analytics", "Reporting Solutions"],
    href: "/services"
  }
];

export default function ServicesSection() {
  const [, navigate] = useLocation();

  const handleViewAllServices = () => {
    navigate("/services");
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-blue-50/20 to-amber-50/10 dark:from-muted/30 dark:to-muted/10" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            data-testid="services-title"
          >
            Our <span className="text-accent">Services</span>
          </h2>
          <p
            className="text-lg text-muted-foreground max-w-3xl mx-auto"
            data-testid="services-description"
          >
            We offer comprehensive solutions across multiple industries, combining expertise
            with innovation to deliver exceptional results for our clients.
          </p>
        </div>

        {/* Rotating Services Container */}
        <div className="relative mb-12">
          <div className="flex animate-spin-slow gap-6 w-max">
            {/* First set of services */}
            <div className="flex gap-6">
              {services.map((service, index) => (
                <div key={index} className="w-72 flex-shrink-0">
                  <ServiceCard
                    title={service.title}
                    description={service.description}
                    image={service.image}
                    features={service.features}
                    href={service.href}
                  />
                </div>
              ))}
            </div>
            {/* Duplicate set for seamless loop */}
            <div className="flex gap-6">
              {services.map((service, index) => (
                <div key={`duplicate-${index}`} className="w-72 flex-shrink-0">
                  <ServiceCard
                    title={service.title}
                    description={service.description}
                    image={service.image}
                    features={service.features}
                    href={service.href}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={handleViewAllServices}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-4 group"
            data-testid="button-view-all-services"
          >
            Explore All Services
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 60s linear infinite;
        }

        .animate-spin-slow:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}