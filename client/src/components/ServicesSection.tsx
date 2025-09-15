import ServiceCard from "./ServiceCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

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
    description: "Comprehensive IT solutions including cloud computing, cybersecurity, and digital transformation services to modernize your business infrastructure.",
    image: itServicesImage,
    features: ["Cloud Computing Solutions", "Cybersecurity Services", "Digital Transformation", "IT Infrastructure Management"],
    href: "/services/it"
  },
  {
    title: "Travel & Tourism",
    description: "Complete travel and tourism services including vacation planning, corporate travel, and destination management solutions.",
    image: travelServicesImage,
    features: ["Vacation Planning", "Corporate Travel Solutions", "Destination Management", "Travel Booking Systems"],
    href: "/services/travel"
  },
  {
    title: "Business Consulting",
    description: "Strategic business consulting services to help organizations optimize operations, improve efficiency, and achieve sustainable growth.",
    image: consultingServicesImage,
    features: ["Strategic Planning", "Process Optimization", "Financial Advisory", "Market Analysis"],
    href: "/services/consulting"
  },
  {
    title: "Support Services",
    description: "Professional customer support and helpdesk services to ensure your clients receive exceptional service around the clock.",
    image: supportServicesImage,
    features: ["24/7 Customer Support", "Technical Helpdesk", "Live Chat Solutions", "Multilingual Support"],
    href: "/services/support"
  },
  {
    title: "Education & Training",
    description: "Comprehensive educational programs and professional training courses designed to develop skills and enhance career growth.",
    image: educationServicesImage,
    features: ["Professional Courses", "Skill Development", "Certification Programs", "Corporate Training"],
    href: "/services/education"
  },
  {
    title: "Artificial Intelligence",
    description: "Cutting-edge AI solutions including machine learning, automation, and intelligent systems to transform your business operations.",
    image: aiServicesImage,
    features: ["Machine Learning Solutions", "Process Automation", "AI Chatbots", "Predictive Analytics"],
    href: "/services/ai"
  },
  {
    title: "Clothing & Apparel",
    description: "Fashion and apparel business solutions including design consultation, supply chain management, and retail strategy.",
    image: clothingServicesImage,
    features: ["Fashion Design Consultation", "Supply Chain Management", "Retail Strategy", "Brand Development"],
    href: "/services/clothing"
  },
  {
    title: "Data Visualization",
    description: "Transform complex data into actionable insights with professional data visualization and business intelligence solutions.",
    image: dataVizServicesImage,
    features: ["Business Intelligence Dashboards", "Interactive Charts", "Data Analytics", "Reporting Solutions"],
    href: "/services/data-viz"
  }
];

export default function ServicesSection() {
  const handleViewAllServices = () => {
    console.log("Navigate to all services page");
  };

  return (
    <section id="services" className="py-20 bg-muted/30">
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

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              image={service.image}
              features={service.features}
              href={service.href}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            size="lg"
            onClick={handleViewAllServices}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-4 group"
            data-testid="button-view-all-services"
          >
            View All Services
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}