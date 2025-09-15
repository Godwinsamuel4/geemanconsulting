
import Header from "@/components/Header";
import ServicesSection from "@/components/ServicesSection";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function Services() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Theme Toggle - Fixed Position */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="pt-20">
        {/* Page Header */}
        <section className="py-12 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-6">
              <Button
                variant="ghost"
                onClick={() => navigate("/")}
                className="text-primary-foreground hover:bg-primary-foreground/10"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-accent">Services</span>
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-3xl">
              Comprehensive solutions across multiple industries, combining expertise 
              with innovation to deliver exceptional results for our clients.
            </p>
          </div>
        </section>

        {/* Services Section - Static Display */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                All Our <span className="text-accent">Services</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Comprehensive solutions across multiple industries, combining expertise
                with innovation to deliver exceptional results for our clients.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[
                {
                  title: "Information Technology",
                  description: "Comprehensive IT solutions including cloud computing, cybersecurity, and digital transformation services",
                  image: "/api/placeholder/300/200",
                  features: ["Cloud Computing", "Cybersecurity", "Digital Transformation", "IT Infrastructure"],
                  href: "/services"
                },
                {
                  title: "Travel & Tourism",
                  description: "Complete travel and tourism services including vacation planning and destination management",
                  image: "/api/placeholder/300/200",
                  features: ["Vacation Planning", "Corporate Travel", "Destination Management", "Booking Systems"],
                  href: "/services"
                },
                {
                  title: "Business Consulting",
                  description: "Strategic business consulting services to optimize operations and achieve sustainable growth",
                  image: "/api/placeholder/300/200",
                  features: ["Strategic Planning", "Process Optimization", "Financial Advisory", "Market Analysis"],
                  href: "/services"
                },
                {
                  title: "Support Services",
                  description: "Professional customer support and helpdesk services for exceptional client experience",
                  image: "/api/placeholder/300/200",
                  features: ["24/7 Support", "Technical Helpdesk", "Live Chat", "Multilingual Support"],
                  href: "/services"
                },
                {
                  title: "Education & Training",
                  description: "Comprehensive educational programs and professional training for skill development",
                  image: "/api/placeholder/300/200",
                  features: ["Professional Courses", "Skill Development", "Certification Programs", "Corporate Training"],
                  href: "/courses"
                },
                {
                  title: "Artificial Intelligence",
                  description: "Cutting-edge AI solutions including machine learning and automation systems",
                  image: "/api/placeholder/300/200",
                  features: ["Machine Learning", "Process Automation", "AI Chatbots", "Predictive Analytics"],
                  href: "/services"
                },
                {
                  title: "Clothing & Apparel",
                  description: "Fashion and apparel business solutions including design and supply chain management",
                  image: "/api/placeholder/300/200",
                  features: ["Fashion Design", "Supply Chain", "Retail Strategy", "Brand Development"],
                  href: "/services"
                },
                {
                  title: "Data Visualization",
                  description: "Transform complex data into actionable insights with business intelligence solutions",
                  image: "/api/placeholder/300/200",
                  features: ["Business Intelligence", "Interactive Charts", "Data Analytics", "Reporting Solutions"],
                  href: "/services"
                }
              ].map((service, index) => (
                <div key={index} className="w-full">
                  <div className="group overflow-hidden hover-elevate transition-all duration-300 h-full hover:scale-105 transform bg-card rounded-lg border">
                    <div className="relative overflow-hidden">
                      <div className="w-full h-40 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                        <span className="text-muted-foreground text-sm">Service Image</span>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    
                    <div className="p-4 flex flex-col h-[calc(100%-10rem)]">
                      <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                        {service.title}
                      </h3>
                      
                      <p className="text-sm text-muted-foreground mb-3 flex-grow line-clamp-2">
                        {service.description.split('.')[0]}.
                      </p>

                      <div className="mb-3">
                        <ul className="space-y-1">
                          {service.features.slice(0, 2).map((feature, idx) => (
                            <li key={idx} className="text-xs text-muted-foreground flex items-center">
                              <span className="w-1 h-1 bg-accent rounded-full mr-2 flex-shrink-0"></span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button className="w-full border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group/btn">
                        Learn More
                        <svg className="ml-2 h-3 w-3 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-8">
              Why Choose Our Services?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">Expert Team</h3>
                <p className="text-muted-foreground">
                  Our experienced professionals bring deep industry knowledge and proven expertise.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Tailored Solutions</h3>
                <p className="text-muted-foreground">
                  We customize our approach to meet your specific business needs and goals.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Proven Results</h3>
                <p className="text-muted-foreground">
                  Track record of delivering successful outcomes and measurable business impact.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
