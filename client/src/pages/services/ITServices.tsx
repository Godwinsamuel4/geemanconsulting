import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Cloud, 
  Shield, 
  Smartphone, 
  Globe, 
  Database, 
  Settings,
  CheckCircle,
  Star,
  Users,
  Phone
} from "lucide-react";
import { useLocation } from "wouter";
import itServicesImage from "@assets/generated_images/IT_services_illustration_606a7e8e.png";

const services = [
  {
    icon: Cloud,
    title: "Cloud Computing Solutions",
    description: "Migrate to the cloud with confidence. Our experts help you choose the right cloud platform and implement scalable solutions.",
    features: ["AWS, Azure, Google Cloud", "Migration Planning", "Cost Optimization", "24/7 Support"]
  },
  {
    icon: Shield,
    title: "Cybersecurity Services",
    description: "Protect your business from cyber threats with our comprehensive security solutions and monitoring.",
    features: ["Threat Assessment", "Security Monitoring", "Incident Response", "Employee Training"]
  },
  {
    icon: Smartphone,
    title: "Digital Transformation",
    description: "Transform your business operations with modern technology and streamlined digital processes.",
    features: ["Process Automation", "Digital Workflows", "System Integration", "Change Management"]
  },
  {
    icon: Database,
    title: "Data Management",
    description: "Organize, secure, and leverage your data with our comprehensive data management solutions.",
    features: ["Data Architecture", "Database Optimization", "Analytics Setup", "Backup Solutions"]
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Build modern, responsive websites and web applications that drive business growth.",
    features: ["Custom Development", "E-commerce Solutions", "Mobile Responsive", "SEO Optimization"]
  },
  {
    icon: Settings,
    title: "IT Infrastructure",
    description: "Design and maintain robust IT infrastructure that supports your business operations.",
    features: ["Network Setup", "Server Management", "Hardware Procurement", "Maintenance Plans"]
  }
];

const testimonials = [
  {
    name: "John Smith",
    company: "TechStart Inc.",
    rating: 5,
    text: "Geeman Consulting transformed our IT infrastructure completely. The cloud migration was seamless and our costs dropped by 40%."
  },
  {
    name: "Sarah Johnson",
    company: "Global Retail Corp",
    rating: 5,
    text: "Their cybersecurity implementation saved us from a major breach. Professional, knowledgeable, and always available when needed."
  },
  {
    name: "Michael Chen",
    company: "Manufacturing Plus",
    rating: 5,
    text: "The digital transformation project exceeded our expectations. Our productivity increased significantly with the new automated processes."
  }
];

export default function ITServices() {
  const [, navigate] = useLocation();

  const handleContactUs = () => {
    navigate("/contact");
  };

  const handleGetQuote = () => {
    navigate("/contact");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Theme Toggle */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-8">
            <Button
              variant="ghost"
              onClick={() => navigate("/services")}
              data-testid="button-back-to-services"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Services
            </Button>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4" data-testid="service-category">Information Technology</Badge>
              <h1 
                className="text-4xl md:text-5xl font-bold text-foreground mb-6"
                data-testid="service-title"
              >
                IT Services & <span className="text-accent">Solutions</span>
              </h1>
              <p 
                className="text-xl text-muted-foreground mb-8 leading-relaxed"
                data-testid="service-description"
              >
                Comprehensive IT solutions including cloud computing, cybersecurity, and digital 
                transformation services to modernize your business infrastructure and drive growth.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  onClick={handleGetQuote}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                  data-testid="button-get-quote"
                >
                  Get Free Quote
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  onClick={handleContactUs}
                  data-testid="button-contact-us"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Contact Us
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src={itServicesImage} 
                alt="IT Services and Solutions"
                className="w-full h-auto rounded-lg shadow-lg"
                data-testid="service-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our IT <span className="text-accent">Services</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We offer a comprehensive range of IT services designed to meet your business needs 
              and help you stay ahead in today's digital landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover-elevate h-full">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 bg-accent/10 rounded-lg">
                      <service.icon className="h-6 w-6 text-accent" />
                    </div>
                    <CardTitle 
                      className="text-xl"
                      data-testid={`service-${service.title.toLowerCase().replace(/\s+/g, '-')}-title`}
                    >
                      {service.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p 
                    className="text-muted-foreground mb-4"
                    data-testid={`service-${service.title.toLowerCase().replace(/\s+/g, '-')}-description`}
                  >
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li 
                        key={featureIndex}
                        className="flex items-center gap-2 text-sm"
                        data-testid={`service-feature-${featureIndex}`}
                      >
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose Our IT <span className="text-accent">Services?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="p-4 bg-accent/10 rounded-full w-fit mx-auto mb-4">
                <Star className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Expert Team</h3>
              <p className="text-muted-foreground">
                Certified professionals with years of experience in enterprise IT solutions.
              </p>
            </div>
            
            <div className="text-center">
              <div className="p-4 bg-primary/10 rounded-full w-fit mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Security First</h3>
              <p className="text-muted-foreground">
                Every solution is designed with security and compliance as top priorities.
              </p>
            </div>
            
            <div className="text-center">
              <div className="p-4 bg-green-500/10 rounded-full w-fit mx-auto mb-4">
                <Users className="h-8 w-8 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">24/7 Support</h3>
              <p className="text-muted-foreground">
                Round-the-clock support to ensure your systems are always running smoothly.
              </p>
            </div>
            
            <div className="text-center">
              <div className="p-4 bg-blue-500/10 rounded-full w-fit mx-auto mb-4">
                <Settings className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Scalable Solutions</h3>
              <p className="text-muted-foreground">
                Solutions that grow with your business and adapt to changing needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Our <span className="text-accent">Clients Say</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p 
                    className="text-muted-foreground mb-4 italic"
                    data-testid={`testimonial-${index}-text`}
                  >
                    "{testimonial.text}"
                  </p>
                  <div>
                    <p 
                      className="font-semibold text-foreground"
                      data-testid={`testimonial-${index}-name`}
                    >
                      {testimonial.name}
                    </p>
                    <p 
                      className="text-sm text-muted-foreground"
                      data-testid={`testimonial-${index}-company`}
                    >
                      {testimonial.company}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Transform Your IT <span className="text-accent">Infrastructure?</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Let's discuss how our IT services can help modernize your business, improve efficiency, 
            and drive growth. Contact us today for a free consultation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={handleGetQuote}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-4"
              data-testid="button-cta-get-quote"
            >
              Get Free Consultation
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => navigate("/services")}
              className="font-semibold px-8 py-4"
              data-testid="button-cta-view-services"
            >
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}