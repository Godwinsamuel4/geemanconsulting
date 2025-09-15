import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useLocation } from "wouter";
import geemanLogoLight from "@assets/Geeman-logo light_1757955110284.png";
import geemanLogoDark from "@assets/Geeman logo dark_1757955110283.png";

// Define navigation items with proper routing
const navItems = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Courses", href: "/courses" },
  { name: "Blog", href: "/blog" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location, navigate] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Function to scroll to a specific section on the current page
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-sm border-b' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button onClick={() => navigate('/')} className="focus:outline-none">
              <img
                src={geemanLogoLight}
                alt="Geeman Consulting"
                className="h-16 w-auto dark:hidden cursor-pointer"
                data-testid="logo-light"
              />
              <img
                src={geemanLogoDark}
                alt="Geeman Consulting"
                className="h-16 w-auto hidden dark:block cursor-pointer"
                data-testid="logo-dark"
              />
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex items-center space-x-8">
              {navItems.map((item) => (
                <li key={item.name}>
                  {item.href.startsWith('/') ? (
                    <button
                      onClick={() => navigate(item.href)}
                      className="text-foreground hover:text-accent transition-colors duration-200 font-medium"
                      data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {item.name}
                    </button>
                  ) : (
                    <button
                      onClick={() => scrollToSection(item.href.slice(1))}
                      className="text-foreground hover:text-accent transition-colors duration-200 font-medium"
                      data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {item.name}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button
              onClick={() => navigate('/contact')}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              data-testid="button-get-started"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <nav className="px-4 py-4 border-t border-border/10">
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <button
                      onClick={() => {
                        if (item.href.startsWith('/')) {
                          navigate(item.href);
                        } else {
                          scrollToSection(item.href.slice(1));
                        }
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-foreground hover:text-accent hover:bg-accent/5 rounded-md transition-colors duration-200"
                      data-testid={`mobile-nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="px-4 py-2">
              <Button
                onClick={() => navigate('/contact')}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                data-testid="mobile-button-get-started"
              >
                Get Started
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}