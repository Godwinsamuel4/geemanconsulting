import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  TrendingUp, 
  Target, 
  PieChart, 
  Users, 
  Lightbulb, 
  DollarSign,
  CheckCircle,
  Star,
  Phone,
  BarChart3,
  Shield,
  Zap
} from "lucide-react";
import { useLocation } from "wouter";
import consultingImage from "@assets/generated_images/Business_consulting_services_1900f061.png";

const services = [
  {
    icon: Target,
    title: "Strategic Planning",
    description: "Develop comprehensive business strategies that align with your vision and drive sustainable growth.",
    features: ["Market Analysis", "Goal Setting", "Roadmap Creation", "Performance Metrics"]
  },
  {
    icon: TrendingUp,
    title: "Process Optimization",
    description: "Streamline your operations to improve efficiency, reduce costs, and enhance productivity.",
    features: ["Workflow Analysis", "Automation Solutions", "Quality Improvement", "Cost Reduction"]
  },
  {
    icon: DollarSign,
    title: "Financial Advisory",
    description: "Expert financial guidance to help you make informed decisions and optimize your financial performance.",
    features: ["Budget Planning", "Investment Strategy", "Risk Assessment", "Cash Flow Management"]
  },
  {
    icon: PieChart,
    title: "Market Analysis",
    description: "Deep insights into your market, competitors, and opportunities for growth and expansion.",
    features: ["Competitor Research", "Market Trends", "Customer Insights", "Opportunity Identification"]
  },
  {
    icon: Users,
    title: "Change Management",
    description: "Navigate organizational changes smoothly with our proven change management methodologies.",
    features: ["Change Strategy", "Stakeholder Engagement", "Training Programs", "Communication Plans"]
  },
  {
    icon: Lightbulb,
    title: "Innovation Consulting",
    description: "Foster innovation within your organization and develop new products, services, and business models.",
    features: ["Innovation Frameworks", "Idea Development", "R&D Strategy", "Digital Innovation"]
  }
];

const testimonials = [
  {
    name: "Emily Rodriguez",
    company: "GrowthTech Solutions",
    rating: 5,
    text: "Their strategic planning transformed our company direction. We achieved 150% growth in just 18 months following their recommendations."
  },
  {
    name: "David Wilson",
    company: "Manufacturing Excellence",
    rating: 5,
    text: "The process optimization project saved us $2M annually while improving our product quality. Exceptional consulting expertise."
  },
  {
    name: "Lisa Chen",
    company: "Retail Innovation Corp",
    rating: 5,
    text: "Their market analysis helped us identify untapped opportunities that led to successful expansion into three new markets."
  }
];

const methodologies = [
  {
    icon: BarChart3,
    title: "Data-Driven Approach",
    description: "All recommendations backed by comprehensive data analysis and market research."
  },
  {
    icon: Users,
    title: "Collaborative Process",
    description: "We work closely with your team to ensure solutions are practical and implementable."
  },
  {
    icon: Target,
    title: "Results-Focused",
    description: "Every strategy is designed with clear objectives and measurable outcomes."
  },
  {
    icon: Zap,
    title: "Agile Implementation",
    description: "Flexible approaches that adapt to changing business needs and market conditions."
  }
];

export default function BusinessConsulting() {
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
              <Badge className="mb-4" data-testid="service-category">Business Consulting</Badge>
              <h1 
                className="text-4xl md:text-5xl font-bold text-foreground mb-6"
                data-testid="service-title"
              >
                Strategic Business <span className="text-accent">Consulting</span>
              </h1>
              <p 
                className="text-xl text-muted-foreground mb-8 leading-relaxed"
                data-testid="service-description"
              >
                Strategic business consulting services to help organizations optimize operations, 
                improve efficiency, and achieve sustainable growth through data-driven insights and proven methodologies.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  onClick={handleGetQuote}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                  data-testid="button-get-consultation"
                >
                  Get Free Consultation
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
                src={consultingImage} 
                alt="Business Consulting Services"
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
              Our Consulting <span className="text-accent">Services</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Comprehensive business consulting services designed to address your unique challenges 
              and unlock new opportunities for growth and success.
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

      {/* Our Methodology */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our <span className="text-accent">Methodology</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our proven approach ensures that every consulting engagement delivers practical, 
              measurable results that drive lasting business improvement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {methodologies.map((method, index) => (
              <Card key={index} className="text-center hover-elevate h-full">
                <CardContent className="p-6">
                  <div className="p-4 bg-accent/10 rounded-full w-fit mx-auto mb-4">
                    <method.icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 
                    className="text-xl font-semibold mb-3"
                    data-testid={`methodology-${method.title.toLowerCase().replace(/\s+/g, '-')}-title`}
                  >
                    {method.title}
                  </h3>
                  <p 
                    className="text-muted-foreground text-sm"
                    data-testid={`methodology-${method.title.toLowerCase().replace(/\s+/g, '-')}-description`}
                  >
                    {method.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Client <span className="text-accent">Success Stories</span>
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

      {/* Industry Expertise */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Industry <span className="text-accent">Expertise</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We bring deep industry knowledge and specialized expertise across various sectors.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {[
              "Technology", 
              "Healthcare", 
              "Manufacturing", 
              "Retail", 
              "Financial Services", 
              "Education"
            ].map((industry, index) => (
              <Card key={index} className="hover-elevate">
                <CardContent className="p-4">
                  <p 
                    className="font-medium text-foreground"
                    data-testid={`industry-${industry.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {industry}
                  </p>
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
            Ready to Transform Your <span className="text-accent">Business?</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Let's discuss how our strategic consulting services can help you overcome challenges, 
            optimize operations, and achieve sustainable growth. Schedule a free consultation today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={handleGetQuote}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-4"
              data-testid="button-cta-get-consultation"
            >
              Schedule Free Consultation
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