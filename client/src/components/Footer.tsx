import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useLocation } from "wouter";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram,
  Youtube,
  Send
} from "lucide-react";
import geemanLogoLight from "@assets/Geeman-logo light_1757955110284.png";
import geemanLogoDark from "@assets/Geeman logo dark_1757955110283.png";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [location, navigate] = useLocation();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter subscription:", email);
    setEmail("");
  };

  const handleNavigation = (path: string, sectionId?: string) => {
    if (location === "/" && sectionId) {
      // If we're on home page and clicking section link, scroll to section
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Navigate to page
      navigate(path);
    }
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Youtube, href: "#", label: "YouTube" }
  ];

  const services = [
    "Information Technology",
    "Travel & Tourism", 
    "Business Consulting",
    "Support Services",
    "Education & Training",
    "Artificial Intelligence",
    "Clothing & Apparel",
    "Data Visualization"
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <button onClick={() => handleNavigation('/', 'home')} className="focus:outline-none">
                <img 
                  src={geemanLogoDark} 
                  alt="Geeman Consulting" 
                  className="h-16 w-auto mb-4 brightness-0 invert cursor-pointer"
                  data-testid="footer-logo"
                />
              </button>
              <p className="text-primary-foreground/80 mb-6" data-testid="footer-company-description">
                Empowering businesses and individuals with innovative solutions 
                that drive growth, efficiency, and long-term success.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-accent" />
                  <span data-testid="footer-email">info@geemanconsulting.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-accent" />
                  <span data-testid="footer-phone">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                  <span data-testid="footer-address">
                    123 Business District, Suite 456<br />
                    New York, NY 10001
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4" data-testid="footer-quick-links-title">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button 
                    onClick={() => handleNavigation('/', 'home')}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                    data-testid="footer-link-home"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleNavigation('/about', 'about')}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                    data-testid="footer-link-about"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleNavigation('/services', 'services')}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                    data-testid="footer-link-services"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleNavigation('/courses', 'courses')}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                    data-testid="footer-link-courses"
                  >
                    Courses
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleNavigation('/contact', 'contact')}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                    data-testid="footer-link-contact"
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigate('/admin')}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                    data-testid="footer-link-admin"
                  >
                    Admin
                  </button>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-semibold mb-4" data-testid="footer-services-title">Our Services</h3>
              <ul className="space-y-2 text-sm">
                {services.slice(0, 6).map((service, index) => (
                  <li key={index}>
                    <button 
                      onClick={() => console.log(`Navigate to ${service}`)}
                      className="text-primary-foreground/80 hover:text-accent transition-colors text-left"
                      data-testid={`footer-service-${service.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {service}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-lg font-semibold mb-4" data-testid="footer-newsletter-title">Stay Updated</h3>
              <p className="text-primary-foreground/80 text-sm mb-4">
                Subscribe to our newsletter for the latest updates and insights.
              </p>
              
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
                  data-testid="input-newsletter-email"
                />
                <Button 
                  type="submit" 
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                  data-testid="button-subscribe"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Subscribe
                </Button>
              </form>

              {/* Social Links */}
              <div className="mt-6">
                <p className="text-sm mb-3">Follow Us</p>
                <div className="flex gap-2">
                  {socialLinks.map((social, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      size="icon"
                      onClick={() => console.log(`Open ${social.label}`)}
                      className="text-primary-foreground/80 hover:text-accent hover:bg-primary-foreground/10"
                      data-testid={`footer-social-${social.label.toLowerCase()}`}
                    >
                      <social.icon className="h-4 w-4" />
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <div className="text-primary-foreground/60" data-testid="footer-copyright">
              © 2024 Geeman Consulting Limited. All rights reserved.
            </div>
            <div className="flex gap-6">
              <button 
                onClick={() => console.log("Navigate to privacy policy")}
                className="text-primary-foreground/60 hover:text-accent transition-colors"
                data-testid="footer-link-privacy"
              >
                Privacy Policy
              </button>
              <button 
                onClick={() => console.log("Navigate to terms")}
                className="text-primary-foreground/60 hover:text-accent transition-colors"
                data-testid="footer-link-terms"
              >
                Terms of Service
              </button>
              <button 
                onClick={() => console.log("Navigate to cookies")}
                className="text-primary-foreground/60 hover:text-accent transition-colors"
                data-testid="footer-link-cookies"
              >
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}