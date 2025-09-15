
import Header from "@/components/Header";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useLocation } from "wouter";

export default function Contact() {
  const [, navigate] = useLocation();

  const offices = [
    {
      city: "New York",
      address: "123 Business District, Suite 456, New York, NY 10001",
      phone: "+1 (555) 123-4567",
      email: "ny@geemanconsulting.com"
    },
    {
      city: "Los Angeles", 
      address: "789 Innovation Blvd, Floor 12, Los Angeles, CA 90210",
      phone: "+1 (555) 987-6543",
      email: "la@geemanconsulting.com"
    },
    {
      city: "London",
      address: "45 Business Square, London EC1A 1BB, United Kingdom", 
      phone: "+44 20 7123 4567",
      email: "london@geemanconsulting.com"
    }
  ];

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
              Contact <span className="text-accent">Us</span>
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-3xl">
              Ready to start your journey with us? Contact our team today to discuss 
              how we can help transform your business and achieve your goals.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <ContactSection />

        {/* Multiple Offices */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">
              Our Global Offices
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {offices.map((office, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-4">
                      {office.city}
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{office.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-accent" />
                        <span className="text-muted-foreground">{office.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-accent" />
                        <span className="text-muted-foreground">{office.email}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Business Hours & FAQ */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Business Hours */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Clock className="h-6 w-6 text-accent" />
                    <h3 className="text-2xl font-semibold text-foreground">Business Hours</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monday - Friday</span>
                      <span className="font-medium">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Saturday</span>
                      <span className="font-medium">10:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sunday</span>
                      <span className="font-medium">Closed</span>
                    </div>
                    <div className="border-t pt-3 mt-4">
                      <p className="text-sm text-muted-foreground">
                        Emergency support available 24/7 for premium clients.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* FAQ */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-6">
                    Frequently Asked Questions
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-foreground mb-2">
                        What industries do you serve?
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        We serve clients across IT, travel, education, retail, healthcare, 
                        and many other industries with tailored solutions.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-2">
                        How quickly can you start a project?
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        Depending on project scope, we can typically start within 1-2 weeks 
                        of initial consultation and agreement.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-2">
                        Do you offer ongoing support?
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        Yes, we provide comprehensive ongoing support and maintenance 
                        packages for all our solutions.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
